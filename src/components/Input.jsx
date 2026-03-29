import React from "react"

const Input = ({ className = "", ...props }) => {
  return (
    <input
      {...props}
      className={`min-h-11 w-full rounded-2xl border border-slate bg-transparent px-4 text-snow placeholder:text-haze focus:border-neon focus:outline-none transition ${className}`}
    />
  )
}

export default Input
