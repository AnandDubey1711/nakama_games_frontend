import React, { useState } from "react"
import Button from "../components/Button.jsx"
import Input from "../components/Input.jsx"

const RoomLobby = ({
  roomCode,
  setRoomCode,
  onCreate,
  onJoin,
  onStart,
  onAuto,
  status,
}) => {
  const [joiningCode, setJoiningCode] = useState("")
  const [busy, setBusy] = useState(false)

  const handleCreate = async () => {
    setBusy(true)
    const code = await onCreate()
    if (code) setRoomCode(code)
    setBusy(false)
  }

  const handleJoin = async () => {
    if (!joiningCode.trim()) return
    setBusy(true)
    const code = await onJoin(joiningCode.trim())
    if (code) setRoomCode(code)
    setBusy(false)
  }

  const handleCopy = async () => {
    if (!roomCode) return
    await navigator.clipboard.writeText(roomCode)
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-lg space-y-6">
        <h2 className="text-2xl font-semibold text-snow">Room Lobby</h2>
        <div className="rounded-3xl border border-slate bg-slate/40 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-snow">Create Room</h3>
          <p className="mt-2 text-sm text-haze">Generate a private room code to share.</p>
          <Button onClick={handleCreate} className="mt-4 w-full" disabled={busy}>
            Create Room
          </Button>
          {roomCode ? (
            <div className="mt-4 rounded-2xl border border-neon/30 bg-ink/70 px-4 py-3">
              <div className="text-xs uppercase tracking-[0.2em] text-haze">Room Code</div>
              <div className="mt-1 flex items-center justify-between text-lg font-semibold text-neon">
                <span>{roomCode}</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="text-xs uppercase tracking-[0.2em] text-neon/70 transition hover:text-neon"
                >
                  Copy
                </button>
              </div>
            </div>
          ) : null}
        </div>
        <div className="rounded-3xl border border-slate bg-slate/40 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-snow">Join Room</h3>
          <p className="mt-2 text-sm text-haze">Enter a room code to connect.</p>
          <div className="mt-4 space-y-3">
            <Input
              value={joiningCode}
              onChange={(event) => setJoiningCode(event.target.value)}
              placeholder="Room code"
            />
            <Button variant="ghost" onClick={handleJoin} className="w-full" disabled={busy}>
              Join Room
            </Button>
          </div>
        </div>
        <div className="rounded-3xl border border-slate bg-slate/40 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-snow">Auto Match</h3>
          <p className="mt-2 text-sm text-haze">Jump into matchmaking instantly.</p>
          <Button onClick={onAuto} className="mt-4 w-full" variant="dark" disabled={busy}>
            Auto Match
          </Button>
        </div>
        <div className="rounded-3xl border border-slate bg-slate/40 p-6 text-center shadow-lg">
          <p className="text-sm text-haze">{status || "Waiting for players."}</p>
          <Button
            onClick={onStart}
            className="mt-4 w-full"
            disabled={!roomCode || busy}
          >
            Play
          </Button>
        </div>
      </div>
    </div>
  )
}

export default RoomLobby
