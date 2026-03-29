import { useEffect, useState } from "react"
import { getSession, updateScore as updateScoreStore } from "../store/session.js"

const useSession = () => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    setUser(getSession())
  }, [])

  const updateScore = (result) => {
    const score = updateScoreStore(result)
    setUser(getSession())
    return score
  }

  return { user, updateScore }
}

export default useSession
