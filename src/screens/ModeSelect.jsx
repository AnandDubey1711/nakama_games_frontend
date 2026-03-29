import React from "react"
import Button from "../components/Button.jsx"

const ModeSelect = ({ onLocal, onOnline }) => {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-lg space-y-6">
        <h2 className="text-2xl font-semibold text-snow">Choose your arena</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-slate bg-slate/40 p-5 shadow-lg">
            <h3 className="text-lg font-semibold text-snow">Local Duel</h3>
            <p className="mt-2 text-sm text-haze">Hot-seat match on this device.</p>
            <Button onClick={onLocal} className="mt-6 w-full">
              Play Local
            </Button>
          </div>
          <div className="rounded-3xl border border-slate bg-slate/40 p-5 shadow-lg">
            <h3 className="text-lg font-semibold text-snow">Online Arena</h3>
            <p className="mt-2 text-sm text-haze">Challenge friends or auto-match.</p>
            <Button onClick={onOnline} className="mt-6 w-full" variant="ghost">
              Play Online
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ModeSelect
