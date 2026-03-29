import { Client } from "@heroiclabs/nakama-js"
import { getNakamaToken, getSession, setNakamaToken } from "../../store/session.js"

const host = import.meta.env.VITE_NAKAMA_HOST || "127.0.0.1"
const port = import.meta.env.VITE_NAKAMA_PORT || "7350"
const useSSL = import.meta.env.VITE_NAKAMA_SSL === "true"

const client = new Client("defaultkey", host, port, useSSL)
const socket = client.createSocket(useSSL, false)

let session = null
let connected = false
const handlers = new Map()
const statusHandlers = {
  connect: new Set(),
  disconnect: new Set(),
}
const matchmakerHandlers = new Set()
let activeMatchId = null
let matchmakerTicket = null
const cachedStates = new Map()

const decodeTokenExpiry = (token) => {
  try {
    const payload = token.split(".")[1]
    const decoded = JSON.parse(atob(payload))
    return decoded.exp ? decoded.exp * 1000 : 0
  } catch {
    return 0
  }
}

const tokenExpired = (token) => {
  if (!token) return true
  const exp = decodeTokenExpiry(token)
  if (!exp) return false
  return Date.now() > exp - 5000
}

const notifyStatus = (type) => {
  statusHandlers[type].forEach((handler) => handler())
}

socket.onmatchdata = (message) => {
  if (message.op_code === 2 || message.op_code === 5 || message.op_code === 6) {
    cachedStates.set(message.op_code, message)
  }
  const list = handlers.get(message.op_code)
  if (!list) return
  list.forEach((handler) => handler(message))
}

socket.onconnect = () => {
  connected = true
  notifyStatus("connect")
}

socket.ondisconnect = () => {
  connected = false
  notifyStatus("disconnect")
}

socket.onclose = () => {
  connected = false
  notifyStatus("disconnect")
}

// ✅ forward the full matched object so callers have access to token
socket.onmatchmakermatched = (matched) => {
  matchmakerHandlers.forEach((handler) => handler(matched))
}

const authenticate = async () => {
  const user = getSession()
  if (!user) return null

  const token = getNakamaToken()
  if (token && !tokenExpired(token)) {
    if (typeof client.sessionRestore === "function") {
      session = client.sessionRestore(token)
    } else {
      session = { token }
    }
  }

  if (!session || tokenExpired(session.token)) {
    try {
      session = await client.authenticateDevice(user.userId, true, user.name)
    } catch (error) {
      if (error?.status === 409) {
        try {
          // Username taken — try fetching existing account for this device
          session = await client.authenticateDevice(user.userId, false, undefined)
        } catch (fallbackError) {
          // Device not in DB (fresh DB) — create with a unique username
          const unique = user.name + "_" + user.userId.slice(0, 6)
          session = await client.authenticateDevice(user.userId, true, unique)
        }
      } else {
        throw error
      }
    }
  }

  if (session?.token) setNakamaToken(session.token)
  return session
}

let connectPromise = null

const connect = async () => {
  if (connected) return true
  if (connectPromise) return connectPromise

  if (!session) await authenticate()
  if (!session) return false

  connectPromise = socket.connect(session, true)
    .then(() => { connected = true; notifyStatus("connect"); connectPromise = null; return true })
    .catch(() => { connectPromise = null; return false })

  return connectPromise
}

const disconnect = () => {
  if (connected) socket.disconnect()
  connected = false
}

const send = (opCode, payload) => {
  const matchId = activeMatchId
  if (!matchId) {
    console.warn("send() called but no activeMatchId is set")
    return
  }
  const data = payload ?? {}
  socket.sendMatchState(matchId, opCode, JSON.stringify(data))
}

const addToMatchmaker = async (name) => {
  const ticket = await socket.addMatchmaker("*", 2, 2, { name })
  matchmakerTicket = ticket
  return ticket
}

const removeFromMatchmaker = async () => {
  if (!matchmakerTicket) return
  const ticketId = typeof matchmakerTicket === "string" ? matchmakerTicket : matchmakerTicket.ticket
  if (ticketId) {
    await socket.removeMatchmaker(ticketId).catch(() => { })
  }
  matchmakerTicket = null
}

const onMatchmakerMatched = (handler) => {
  matchmakerHandlers.add(handler)
  return () => matchmakerHandlers.delete(handler)
}

// ✅ accept token as second argument — required for matchmade joins
const joinMatch = async (matchId, token) => {
  cachedStates.clear()
  const joined = await socket.joinMatch(matchId, token)
  // SDK may use match_id or matchId depending on version
  const resolvedId = joined?.match_id || joined?.matchId || matchId
  if (resolvedId) activeMatchId = resolvedId
  return joined
}

const subscribe = (opCode, handler) => {
  const list = handlers.get(opCode) || new Set()
  list.add(handler)
  handlers.set(opCode, list)

  if (cachedStates.has(opCode)) {
    handler(cachedStates.get(opCode))
  }

  return () => {
    list.delete(handler)
  }
}

const onStatus = (type, handler) => {
  const list = statusHandlers[type]
  if (!list) return () => { }
  list.add(handler)
  return () => list.delete(handler)
}

const setMatchId = (matchId) => {
  cachedStates.clear()
  activeMatchId = matchId
}

const getUserId = () => {
  if (session?.user_id) return session.user_id
  if (session?.token) {
    try {
      const decoded = JSON.parse(atob(session.token.split(".")[1]))
      return decoded.uid || null
    } catch { return null }
  }
  return null
}

export default {
  client,
  authenticate,
  connect,
  disconnect,
  send,
  subscribe,
  onStatus,
  addToMatchmaker,
  removeFromMatchmaker,
  onMatchmakerMatched,
  joinMatch,
  setMatchId,
  isConnected: () => connected,
  getUserId,
}