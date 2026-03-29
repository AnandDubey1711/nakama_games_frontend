import { useEffect, useRef, useState } from "react"
import nakamaClient from "../game/online/nakamaClient.js"

const useConnectionGuard = ({ onForfeit, onReconnect }) => {
  const [remaining, setRemaining] = useState(0)
  const activeRef = useRef(false)
  const timerRef = useRef(null)
  const pollRef = useRef(null)

  useEffect(() => {
    const clearTimers = () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      if (pollRef.current) {
        clearInterval(pollRef.current)
        pollRef.current = null
      }
    }

    const startCountdown = () => {
      clearTimers()
      setRemaining(30)
      activeRef.current = true
      timerRef.current = setInterval(() => {
        setRemaining((prev) => {
          if (prev <= 1) {
            clearTimers()
            activeRef.current = false
            onForfeit()
            return 0
          }
          return prev - 1
        })
      }, 1000)
      pollRef.current = setInterval(() => {
        nakamaClient.connect()
      }, 5000)
    }

    const handleReconnect = () => {
      if (!activeRef.current) return
      clearTimers()
      activeRef.current = false
      setRemaining(0)
      onReconnect()
    }

    const offDisconnect = nakamaClient.onStatus("disconnect", startCountdown)
    const offConnect = nakamaClient.onStatus("connect", handleReconnect)

    return () => {
      clearTimers()
      activeRef.current = false
      offDisconnect()
      offConnect()
    }
  }, [onForfeit, onReconnect])

  return { remaining, active: remaining > 0 }
}

export default useConnectionGuard
