import React from "react"
import Button from "../components/Button.jsx"

const ResultScreen = ({ result, onScoreboard, onHome }) => {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md rounded-3xl border border-slate bg-slate/40 p-6 text-center shadow-xl backdrop-blur">
        <h2 className="text-2xl font-semibold text-snow">Match Result</h2>
        <p className="mt-3 text-lg text-neon">{result || "Completed"}</p>
        <div className="mt-8 space-y-3">
          <Button onClick={onScoreboard} className="w-full">
            View Scoreboard
          </Button>
          <Button onClick={onHome} className="w-full" variant="ghost">
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ResultScreen
