import React from "react"

const variants = {
  primary: "bg-neon text-ink hover:brightness-110",
  ghost: "bg-transparent text-snow border border-slate hover:border-neon",
  dark: "bg-slate text-snow hover:bg-slate/80",
}

const Button = ({
  children,
  className = "",
  variant = "primary",
  type = "button",
  onClick,
  disabled,
}) => {
  const style = variants[variant] || variants.primary
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`min-h-11 min-w-11 rounded-full px-6 py-3 text-sm font-semibold transition duration-200 ease-out ${style} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
