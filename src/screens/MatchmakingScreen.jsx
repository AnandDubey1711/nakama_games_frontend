import React, { useEffect, useRef, useState } from "react"
import Matchmaking from "./Matchmaking.jsx"
import nakamaClient from "../game/online/nakamaClient.js"

const MatchmakingScreen = ({ onCancel, onReady }) => {
  const [matchFound, setMatchFound] = useState(false)
  const activeRef = useRef(true)          // survives async gaps unlike closure `active`
  const ticketRef = useRef(null)          // track whether ticket was actually set

  useEffect(() => {
    activeRef.current = true

    const start = async () => {
      await nakamaClient.authenticate()
      await nakamaClient.connect()
      if (!activeRef.current) return      // StrictMode cleanup already fired

      const ticket = await nakamaClient.addToMatchmaker("player")
      ticketRef.current = ticket
    }

    start().catch(console.error)

    const unsub = nakamaClient.onMatchmakerMatched(async (matched) => {
      if (!activeRef.current) return

      // Bug 1 fix: Nakama SDK uses match_id (snake_case)
      const matchId = matched?.match_id ?? matched?.matchId
      const token   = matched?.token

      if (!matchId) {
        console.warn("onMatchmakerMatched fired with no matchId", matched)
        return
      }

      setMatchFound(true)

      try {
        await nakamaClient.joinMatch(matchId, token)
        if (!activeRef.current) return    // guard again after async join
        onReady(matchId)                  // Bug 4 fix: parent unmounts this component
      } catch (err) {
        console.error("joinMatch failed", err)
        setMatchFound(false)
      }
    })

    return () => {
      activeRef.current = false
      unsub()
      // Bug 3 fix: only remove if a ticket was actually registered
      if (ticketRef.current) {
        nakamaClient.removeFromMatchmaker().catch(() => {})
        ticketRef.current = null
      }
    }
  }, [])

  return (
    <Matchmaking
      matchFound={matchFound}
      onCancel={() => {
        if (ticketRef.current) {
          nakamaClient.removeFromMatchmaker().catch(() => {})
          ticketRef.current = null
        }
        onCancel()
      }}
      onStart={onReady}
    />
  )
}

export default MatchmakingScreen