import React, { useEffect, useReducer, useRef, useState } from "react"
import GameShell from "../GameShell.jsx"
import { applyMove, validateMove } from "./gameLogic.js"
import { saveLocalMatch } from "./localStore.js"
import Button from "../../components/Button.jsx"
import Input from "../../components/Input.jsx"
import useSession from "../../hooks/useSession.js"

const initialState = {
  board: Array(9).fill(null),
  current: "X",
  status: "ongoing",
  winner: null,
  moves: 0,
}

const reducer = (state, action) => {
  if (action.type === "MOVE") {
    const check = validateMove(state, action.index)
    if (!check.valid) return state
    return applyMove(state, action.index)
  }
  if (action.type === "RESET") {
    return initialState
  }
  return state
}

const LocalGame = ({ onComplete }) => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [guestName, setGuestName] = useState("")
  const [ready, setReady] = useState(false)
  const { user } = useSession()
  const completedRef = useRef(false)

  useEffect(() => {
    if (state.status === "ongoing" || completedRef.current) return
    completedRef.current = true
    const result = state.status === "draw" ? "draw" : state.winner === "X" ? "win" : "loss"
    saveLocalMatch({
      result,
      winner: state.winner,
      moves: state.moves,
      finishedAt: new Date().toISOString(),
      players: [user?.name || "Player 1", guestName || "Player 2"],
    })
    onComplete({ result, winner: state.winner })
  }, [state, guestName, onComplete, user])

  const handleStart = (event) => {
    event.preventDefault()
    if (!guestName.trim()) return
    setReady(true)
  }

  if (!ready) {
    return (
      <div className="w-full max-w-md rounded-3xl border border-slate bg-slate/40 p-6 shadow-xl backdrop-blur">
        <h2 className="text-xl font-semibold text-snow">Local Match</h2>
        <p className="mt-2 text-sm text-haze">Invite a second player on this device.</p>
        <form onSubmit={handleStart} className="mt-6 space-y-4">
          <Input
            value={guestName}
            onChange={(event) => setGuestName(event.target.value)}
            placeholder="Guest name"
          />
          <Button type="submit" className="w-full">
            Start Match
          </Button>
        </form>
      </div>
    )
  }

  return (
    <GameShell
      status={state.status}
      players={[user?.name || "Player 1", guestName || "Player 2"]}
    >
      <div className="grid grid-cols-3 gap-3">
        {state.board.map((cell, index) => (
          <button
            key={index}
            type="button"
            onClick={() => dispatch({ type: "MOVE", index })}
            className="flex h-20 w-20 items-center justify-center rounded-2xl border border-slate bg-slate/60 text-2xl font-semibold text-neon transition hover:border-neon"
          >
            {cell || ""}
          </button>
        ))}
      </div>
      <div className="mt-4 text-sm text-haze">Turn: {state.current}</div>
      {state.status !== "ongoing" ? (
        <Button
          variant="ghost"
          onClick={() => {
            completedRef.current = false
            dispatch({ type: "RESET" })
          }}
        >
          Rematch
        </Button>
      ) : null}
    </GameShell>
  )
}

export default LocalGame
