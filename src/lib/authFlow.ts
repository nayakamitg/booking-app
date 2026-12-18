import { useSyncExternalStore } from 'react'

export type AuthFlow = {
  email: string
  phone: string
  firstName: string
  lastName: string
  username: string
  photo: string
}

const KEY = 'creators.authFlow'

const EMPTY: AuthFlow = {
  email: '',
  phone: '',
  firstName: '',
  lastName: '',
  username: '',
  photo: '',
}

function load(): AuthFlow {
  try {
    const raw = sessionStorage.getItem(KEY)
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY
  } catch {
    return EMPTY
  }
}

let state: AuthFlow = load()
const listeners = new Set<() => void>()

export function updateFlow(patch: Partial<AuthFlow>) {
  state = { ...state, ...patch }
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* storage full (large photo) — keep it in memory only */
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useAuthFlow(): AuthFlow {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  )
}

// Demo rules (there is no backend).

export const EXISTING_EMAIL = 'aanya@example.com'
export const TAKEN_USERNAMES = ['aanya', 'creator', 'admin']
export const WRONG_OTP = '000000'

export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

export const isStrongPassword = (v: string) =>
  v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) && /[^A-Za-z0-9]/.test(v)

export function formatIndianPhone(digits: string) {
  const d = digits.replace(/\D/g, '').slice(0, 10)
  if (!d) return ''
  return d.length > 5 ? `+91 ${d.slice(0, 5)} ${d.slice(5)}` : `+91 ${d}`
}
