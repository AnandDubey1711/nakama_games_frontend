import { getSession, updateScore } from "../../store/session.js"

const storageKey = (userId, key) => `gm_${userId}_${key}`

export const saveLocalMatch = (match) => {
  const session = getSession()
  if (!session) return null
  localStorage.setItem(storageKey(session.userId, "last_local_match"), JSON.stringify(match))
  return updateScore(match.result)
}

export const getLastLocalMatch = () => {
  const session = getSession()
  if (!session) return null
  const value = localStorage.getItem(storageKey(session.userId, "last_local_match"))
  if (!value) return null
  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}
