import React from "react"

const GameShell = ({ status, players = [], children }) => {
  return (
    <div className="w-full max-w-md rounded-3xl border border-slate bg-slate/40 p-6 shadow-xl backdrop-blur">
      <div className="mb-6 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-haze">
        <span>Status: {status}</span>
        <span>{players.length ? players.join(" vs ") : "Waiting"}</span>
      </div>
      <div className="flex flex-col items-center gap-4">{children}</div>
    </div>
  )
}

export default GameShell
