import nakamaClient from "./nakamaClient.js"

const parsePayload = (payload) => {
  if (!payload) return {}
  try {
    if (typeof payload === "string") {
      return JSON.parse(payload)
    }
    return payload
  } catch {
    return {}
  }
}

export const createRoom = async () => {
  const session = await nakamaClient.authenticate()
  if (!session) return null
  const result = await nakamaClient.client.rpc(session, "createRoom", {})
  const data = parsePayload(result.payload)
  return data.roomCode || data.roomId || null
}

export const joinRoom = async (roomCode) => {
  const session = await nakamaClient.authenticate()
  if (!session) return null
  const result = await nakamaClient.client.rpc(session, "joinRoom", { roomCode })
  const data = parsePayload(result.payload)
  return data.roomCode || roomCode || null
}

export const getRoomInfo = async (roomCode) => {
  const session = await nakamaClient.authenticate()
  if (!session) return null
  try {
    const result = await nakamaClient.client.rpc(session, "joinRoom", { roomCode })
    return parsePayload(result.payload)
  } catch {
    return null
  }
}

export const startMatch = async (roomCode) => {
  const session = await nakamaClient.authenticate()
  if (!session) return null
  const result = await nakamaClient.client.rpc(session, "startMatch", { roomCode })
  const data = parsePayload(result.payload)
  if (data.matchId) {
    try {
      await nakamaClient.connect()
      await nakamaClient.joinMatch(data.matchId)
    } catch (e) {
      console.error("Socket error during join:", e)
    }
  }
  return data
}

export const getPlayerScore = async () => {
  const session = await nakamaClient.authenticate()
  if (!session) return null
  const result = await nakamaClient.client.rpc(session, "getPlayerScore", {})
  return parsePayload(result.payload)
}
