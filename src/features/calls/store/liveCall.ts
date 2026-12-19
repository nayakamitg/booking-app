import { useEffect, useState, useSyncExternalStore } from 'react'
import { JOIN_WINDOW_SEC } from '@/features/calls/utils/callTime'
import type { UpcomingCall } from '@/features/calls/types'
import type { NotificationKind } from '@/features/calls/types'

// No backend: today's call is scheduled this many seconds after the dashboard first opens.
const STARTS_IN_SEC = 120
const FIRST_ALERT_DELAY_MS = 3000

type LiveCall = {
  startAt: number
  status: 'active' | 'cancelled' | 'ended'
  room: boolean
  dismissed: NotificationKind[]
  remindAt: number
}

let state: LiveCall | null = null
const listeners = new Set<() => void>()

function get(): LiveCall {
  state ??= {
    startAt: Date.now() + STARTS_IN_SEC * 1000,
    status: 'active',
    room: false,
    dismissed: [],
    remindAt: Date.now() + FIRST_ALERT_DELAY_MS,
  }
  return state
}

function update(patch: Partial<LiveCall>) {
  state = { ...get(), ...patch }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const liveCallActions = {
  openRoom: () => update({ room: true }),
  closeRoom: () => update({ room: false }),
  end: () => update({ room: false, status: 'ended' }),
  cancel: () => update({ room: false, status: 'cancelled' }),
  restore: () => {
    if (get().status === 'cancelled') update({ status: 'active' })
  },
  dismiss: (kind: NotificationKind) => update({ dismissed: [...get().dismissed, kind] }),
  remindLater: () => update({ remindAt: Date.now() + 5 * 60 * 1000 }),
}

function useNow() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return now
}

export function useLiveCall() {
  const call = useSyncExternalStore(subscribe, get)
  const now = useNow()
  const clockSec = Math.floor((now - call.startAt) / 1000)

  let notification: NotificationKind | null = null
  if (call.status === 'active' && !call.room) {
    if (clockSec >= 0) notification = 'started'
    else if (clockSec >= JOIN_WINDOW_SEC && now >= call.remindAt) notification = 'upcoming'
    if (notification && call.dismissed.includes(notification)) notification = null
  }

  return { ...call, clockSec, notification }
}

const time = (ms: number) =>
  new Date(ms).toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' })

export function withLiveTimes(call: UpcomingCall, startAt: number): UpcomingCall {
  const startTime = time(startAt)
  return { ...call, startTime, timeRange: `${startTime} – ${time(startAt + call.minutes * 60 * 1000)}` }
}
