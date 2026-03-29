import React from "react"
import Button from "../components/Button.jsx"
import { getSession } from "../store/session.js"

const readScore = (userId) => {
  const value = localStorage.getItem(`gm_${userId}_score`)
  if (!value) return { wins: 0, losses: 0, points: 0 }
  try {
    return JSON.parse(value)
  } catch {
    return { wins: 0, losses: 0, points: 0 }
  }
}

const Scoreboard = ({ onBack }) => {
  const session = getSession()
  const score = session ? readScore(session.userId) : { wins: 0, losses: 0, points: 0 }
  const total = score.wins + score.losses
  const winRate = total ? Math.round((score.wins / total) * 100) : 0

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md rounded-3xl border border-slate bg-slate/40 p-6 shadow-xl backdrop-blur">
        <h2 className="text-2xl font-semibold text-snow">Scoreboard</h2>
        <p className="mt-2 text-sm text-haze">
          {session ? `Player: ${session.name}` : "No active session"}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate bg-ink/60 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-haze">Total Points</div>
            <div className="mt-2 text-2xl font-semibold text-neon">{score.points}</div>
          </div>
          <div className="rounded-2xl border border-slate bg-ink/60 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-haze">Win Rate</div>
            <div className="mt-2 text-2xl font-semibold text-neon">{winRate}%</div>
          </div>
          <div className="rounded-2xl border border-slate bg-ink/60 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-haze">Wins</div>
            <div className="mt-2 text-2xl font-semibold text-snow">{score.wins}</div>
          </div>
          <div className="rounded-2xl border border-slate bg-ink/60 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-haze">Losses</div>
            <div className="mt-2 text-2xl font-semibold text-snow">{score.losses}</div>
          </div>
        </div>
        <Button onClick={onBack} className="mt-8 w-full" variant="ghost">
          Back
        </Button>
      </div>
    </div>
  )
}

export default Scoreboard
