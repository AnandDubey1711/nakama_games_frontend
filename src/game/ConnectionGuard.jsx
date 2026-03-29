import React from "react"
import useConnectionGuard from "../hooks/useConnectionGuard.js"
import CountdownBanner from "../components/CountdownBanner.jsx"
import OnlineGame from "./online/OnlineGame.jsx"

const ConnectionGuard = ({ onForfeit, onReconnect, ...props }) => {
  const { remaining, active } = useConnectionGuard({ onForfeit, onReconnect })

  return (
    <div className="flex w-full flex-col items-center gap-4">
      {active ? <CountdownBanner remaining={remaining} /> : null}
      <OnlineGame {...props} />
    </div>
  )
}

export default ConnectionGuard
