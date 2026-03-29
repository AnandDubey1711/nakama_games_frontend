import React, { useEffect, useState } from "react"
import AnimatedAvatar from "../components/AnimatedAvatar.jsx"
import Button from "../components/Button.jsx"

const Matchmaking = ({ matchFound, onCancel, onStart }) => {
  const [phase, setPhase] = useState("searching")

  useEffect(() => {
    if (!matchFound) return
    setPhase("found")
    const timer = setTimeout(() => {
      setPhase("starting")
      if (onStart) onStart()
    }, 2000)
    return () => clearTimeout(timer)
  }, [matchFound, onStart])

  const leftClass =
    phase === "starting" ? "translate-x-0" : phase === "found" ? "-translate-x-3" : "-translate-x-8"
  const rightClass =
    phase === "starting" ? "translate-x-0" : phase === "found" ? "translate-x-3" : "translate-x-8"

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 px-6">
      <div className="w-full max-w-md rounded-3xl border border-slate bg-slate/40 p-6 text-center shadow-xl">
        <h3 className="text-lg font-semibold text-snow">Matchmaking</h3>
        <p className="mt-2 text-sm text-haze">
          {phase === "searching" && "Searching for a worthy rival."}
          {phase === "found" && "Opponent found. Locking in."}
          {phase === "starting" && "Syncing arena."}
        </p>
        <div className="mt-8 flex items-center justify-center gap-6">
          <AnimatedAvatar label="A" className={`transition duration-700 ease-out ${leftClass}`} />
          <div className="h-px w-16 bg-neon/40" />
          <AnimatedAvatar label="B" className={`transition duration-700 ease-out ${rightClass}`} />
        </div>
        {phase === "searching" ? (
          <Button variant="ghost" onClick={onCancel} className="mt-8 w-full">
            Cancel Search
          </Button>
        ) : null}
      </div>
    </div>
  )
}

export default Matchmaking
