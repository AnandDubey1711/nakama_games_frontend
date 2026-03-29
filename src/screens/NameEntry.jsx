import React, { useState } from "react"
import Button from "../components/Button.jsx"
import Input from "../components/Input.jsx"

const NameEntry = ({ onSubmit }) => {
  const [name, setName] = useState("")

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!name.trim()) return
    onSubmit(name.trim())
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl border border-slate bg-slate/40 p-6 shadow-xl backdrop-blur"
      >
        <h2 className="text-xl font-semibold text-snow">Enter your name</h2>
        <p className="mt-2 text-sm text-haze">This becomes your match identity.</p>
        <div className="mt-6 space-y-4">
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Player name"
          />
          <Button type="submit" className="w-full">
            Continue
          </Button>
        </div>
      </form>
    </div>
  )
}

export default NameEntry
