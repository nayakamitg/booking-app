const KEY = 'userData'

export type UserData = {
  name?: string | null
  email?: string | null
  phone?: string | null
  isAuthenticated?: boolean
  photo?: string | null
}

export function readUserData(): UserData | null {
  const raw = localStorage.getItem(KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as UserData
  } catch {
    return null
  }
}

export function saveUserData(data: UserData) {
  localStorage.setItem(KEY, JSON.stringify(data))
}
