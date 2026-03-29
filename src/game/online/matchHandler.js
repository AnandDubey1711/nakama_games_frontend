import { OP } from "../../constants/opCodes.js"

const parsePayload = (message) => {
  if (!message.data) return {}
  let raw = message.data
  // Nakama JS SDK decodes match data from base64 into a Uint8Array
  if (raw instanceof Uint8Array) {
    raw = new TextDecoder().decode(raw)
  }
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw)
    } catch {
      return {}
    }
  }
  return raw
}

export const createMatchHandler = ({
  setBoard,
  setPlayers,
  setStatus,
  setResult,
  setMatchId,
  setCurrentTurn,
  myId
}) => {
  return (message) => {
    const payload = parsePayload(message)
    if (payload.matchId && setMatchId) setMatchId(payload.matchId)

    if (message.op_code === OP.STATE) {
      if (payload.board && setBoard) setBoard(payload.board)
      if (payload.players && setPlayers) setPlayers(payload.players)
      if (payload.status && setStatus) setStatus(payload.status)
      if (payload.currentTurn && setCurrentTurn) setCurrentTurn(payload.currentTurn)
    }

    if ((message.op_code === OP.MATCH_START)) {
      if (payload.board && setBoard) setBoard(payload.board)
      if (payload.players && setPlayers) setPlayers(payload.players)
      if (payload.currentTurn && setCurrentTurn) setCurrentTurn(payload.currentTurn)
      if (setStatus) setStatus("live")
    }

    if (message.op_code === OP.MATCH_END) {
      if (setResult) {
        // Guarantee reality is a string to prevent React rendering crashes
        let label = "Match ended"
        console.log("Payload here is", payload, myId);
        if (payload?.result?.loserId === null) {
          label = "Draw!"
        } else if (payload?.result?.loserId === myId) {
          label = "You lost!"
        } else {
          label = "You won!"
        }
        setResult(label)
      }
      if (setStatus) setStatus("ended")
    }

    if (message.op_code === OP.ERROR) {
      console.warn("Match error from server:", payload)
    }
  }
}
