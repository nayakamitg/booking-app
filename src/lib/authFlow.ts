import { useSyncExternalStore } from 'react'

/**
 * Tiny session store that carries values between the login / onboarding steps
 * (email → password, phone → OTP, profile → website preview).
 * Persisted to sessionStorage so a page refresh keeps the flow intact.
 */
export type AuthFlow = {
  email: string
  phone: string
  firstName: string
  lastName: string
  username: string
  /** Cropped profile photo as a data URL. */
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

/* ------------------------------------------------------------------ */
/* Demo rules (no backend). Documented on /screens and in the README.  */
/* ------------------------------------------------------------------ */

/** The one "existing" account from the design; any other valid email is treated as new. */
export const EXISTING_EMAIL = 'aanya@example.com'
/** Usernames that are already taken (Figma "Error — Username Taken" uses "aanya"). */
export const TAKEN_USERNAMES = ['aanya', 'creator', 'admin']
/** OTP that simulates a wrong code; any other 6 digits verify. */
export const WRONG_OTP = '000000'

export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

/** 8+ characters with at least one letter, one number and one symbol. */
export const isStrongPassword = (v: string) =>
  v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) && /[^A-Za-z0-9]/.test(v)

/** Formats raw digits as "+91 98765 43210". */
export function formatIndianPhone(digits: string) {
  const d = digits.replace(/\D/g, '').slice(0, 10)
  if (!d) return ''
  return d.length > 5 ? `+91 ${d.slice(0, 5)} ${d.slice(5)}` : `+91 ${d}`
}
