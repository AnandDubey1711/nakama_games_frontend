const storageKey = (userId, key) => `gm_${userId}_${key}`

const readJSON = (value) => {
  if (!value) return null
  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}

const getProfile = (userId) => readJSON(localStorage.getItem(storageKey(userId, "profile")))

const setProfile = (profile) => {
  localStorage.setItem(storageKey(profile.userId, "profile"), JSON.stringify(profile))
}

const getScoreRecord = (userId) =>
  readJSON(localStorage.getItem(storageKey(userId, "score"))) || { wins: 0, losses: 0, points: 0 }

const setScoreRecord = (userId, score) => {
  localStorage.setItem(storageKey(userId, "score"), JSON.stringify(score))
}

const selectLatestProfile = () => {
  const keys = Object.keys(localStorage)
  const profileKeys = keys.filter((key) => key.startsWith("gm_") && key.endsWith("_profile"))
  const profiles = profileKeys
    .map((key) => readJSON(localStorage.getItem(key)))
    .filter(Boolean)
  if (!profiles.length) return null
  return profiles.sort((a, b) => (b.lastActive || 0) - (a.lastActive || 0))[0]
}

export const initSession = (name) => {
  const userId = crypto.randomUUID()
  const profile = {
    userId,
    name,
    createdAt: new Date().toISOString(),
    lastActive: Date.now(),
  }
  setProfile(profile)
  setScoreRecord(userId, { wins: 0, losses: 0, points: 0 })
  sessionStorage.setItem("gm_active_user", userId)
  return profile
}

export const getSession = () => {
  const activeId = sessionStorage.getItem("gm_active_user")
  if (activeId) {
    const profile = getProfile(activeId)
    if (profile) return profile
  }
  const latest = selectLatestProfile()
  if (latest) {
    sessionStorage.setItem("gm_active_user", latest.userId)
    return latest
  }
  return null
}

export const updateScore = (result) => {
  const session = getSession()
  if (!session) return null
  const score = getScoreRecord(session.userId)
  if (result === "win") {
    score.wins += 1
    score.points += 3
  } else if (result === "draw") {
    score.points += 1
  } else if (result === "loss") {
    score.losses += 1
  }
  setScoreRecord(session.userId, score)
  const updatedProfile = { ...session, lastActive: Date.now() }
  setProfile(updatedProfile)
  return score
}

export const getNakamaToken = () => {
  const session = getSession()
  if (!session) return null
  return localStorage.getItem(storageKey(session.userId, "nakama_token"))
}

export const setNakamaToken = (token) => {
  const session = getSession()
  if (!session) return null
  const key = storageKey(session.userId, "nakama_token")
  if (token) {
    localStorage.setItem(key, token)
  } else {
    localStorage.removeItem(key)
  }
  return token
}
