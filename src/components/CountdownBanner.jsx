import React from "react"

const CountdownBanner = ({ remaining }) => {
  return (
    <div className="w-full rounded-2xl border border-neon/40 bg-ink/70 px-4 py-3 text-center text-sm text-neon">
      Reconnecting... {remaining}s remaining
    </div>
  )
}

export default CountdownBanner
