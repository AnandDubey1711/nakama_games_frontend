import React from "react"

const AnimatedAvatar = ({ label, className = "" }) => {
  return (
    <div
      className={`flex h-16 w-16 items-center justify-center rounded-full border border-neon/40 bg-slate/70 text-lg font-semibold text-neon shadow-lg ${className}`}
    >
      {label}
    </div>
  )
}

export default AnimatedAvatar
