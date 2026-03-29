import React from "react"
import Button from "../components/Button.jsx"

const Landing = ({ onPlay, onScoreboard }) => {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
      <div className="absolute -left-20 top-10 h-56 w-56 rounded-full bg-neon/10 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-neon/20 blur-3xl" />
      <div className="absolute top-6 right-6">
        <Button variant="ghost" onClick={onScoreboard}>
          Scoreboard
        </Button>
      </div>
      <div className="relative z-10 flex max-w-lg flex-col items-center text-center">
        <div className="mb-6 h-20 w-20 rounded-3xl border border-neon/40 bg-slate/70 shadow-lg shadow-neon/20 animate-glow" />
        <h1 className="text-4xl font-semibold tracking-tight text-snow sm:text-5xl">
          Glance Match
        </h1>
        <p className="mt-4 text-base text-haze sm:text-lg">
          A neon dueling arena for quick wins, smart feints, and instant rematches.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button onClick={onPlay} className="px-8">
            Play
          </Button>
          <Button variant="ghost" onClick={onScoreboard}>
            View Stats
          </Button>
        </div>
        <div className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-haze">
          <span className="h-px w-10 bg-haze/40" />
          <span className="animate-float">Tap to start</span>
          <span className="h-px w-10 bg-haze/40" />
        </div>
      </div>
    </div>
  )
}

export default Landing
