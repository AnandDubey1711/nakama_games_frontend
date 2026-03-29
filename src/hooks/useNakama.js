import { useCallback, useEffect, useRef, useState } from "react"
import nakamaClient from "../game/online/nakamaClient.js"

const useNakama = () => {
  const [connected, setConnected] = useState(false)
  const cleanups = useRef(new Set())   // Set prevents duplicate entries

  useEffect(() => {
    let active = true

    const start = async () => {
      const session = await nakamaClient.authenticate()
      if (!session || !active) return

      await nakamaClient.connect()
      if (active) {
        setConnected(nakamaClient.isConnected?.() ?? false)
      }
    }

    start().catch(console.error)

    const offConnect    = nakamaClient.onStatus("connect",    () => setConnected(true))
    const offDisconnect = nakamaClient.onStatus("disconnect", () => setConnected(false))

    return () => {
      active = false
      offConnect()
      offDisconnect()
      cleanups.current.forEach((fn) => fn())
      cleanups.current.clear()
    }
  }, [])

  const subscribe = (opCode, handler) => {
    const unsubscribe = nakamaClient.subscribe(opCode, handler)
    cleanups.current.add(unsubscribe)  

    const cleanup = () => {
      unsubscribe()
      cleanups.current.delete(cleanup)
    }
    return cleanup
  };

  const send = useCallback((opCode, payload) => {
    nakamaClient.send(opCode, payload)
  }, [])

  return {
    connected,
    send,
    subscribe,
  }
}

export default useNakama