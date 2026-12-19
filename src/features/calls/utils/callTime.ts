export type Phase = 'scheduled' | 'join-window' | 'live'

export const JOIN_WINDOW_SEC = -10 * 60

export function phaseOf(clockSec: number): Phase {
  if (clockSec >= 0) return 'live'
  if (clockSec >= JOIN_WINDOW_SEC) return 'join-window'
  return 'scheduled'
}

export function formatUntil(clockSec: number): string {
  const mins = Math.max(1, Math.ceil(-clockSec / 60))
  if (mins >= 60) {
    const h = Math.floor(mins / 60)
    const m = mins % 60
    return m ? `${h}h ${m}m` : `${h}h`
  }
  return `${mins} min`
}

export function formatStarted(clockSec: number): string {
  const mins = Math.floor(clockSec / 60)
  return mins < 1 ? 'Started just now' : `Started ${mins} min ago`
}

export function minutesUntil(clockSec: number): number {
  return Math.max(1, Math.ceil(-clockSec / 60))
}

export const pad2 = (n: number) => String(n).padStart(2, '0')
