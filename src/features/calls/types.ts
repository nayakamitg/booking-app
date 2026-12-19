import type { PersonKey } from '@/assets/people'

export type CallKind = 'video' | 'voice'

export type FanRequest = {
  id: string
  name: string
  first: string
  pronoun: 'her' | 'his'
  person: PersonKey
  initial: string
  handle: string
  history: string
  fanSince: string
  kind: CallKind
  minutes: number
  price: string
  respondIn: string
  dateLabel: string
  dayShort: string
  dayNum: number
  timeRange: string
  startTime: string
  conflict: boolean
  message: string
  longMessage: string
}

export type UpcomingCall = {
  id: string
  name: string
  first: string
  person: PersonKey
  initial: string
  dateLabel: string
  dayShort: string
  dayNum: number
  timeRange: string
  startTime: string
  kind: CallKind
  minutes: number
  price: string
}

export type Panel = { kind: 'request' | 'upcoming'; id: string }

export type UndoAction =
  | { type: 'restore-request'; request: FanRequest; index: number }
  | { type: 'unaccept'; request: FanRequest; index: number }
  | { type: 'restore-upcoming'; calls: UpcomingCall[] }

export type ToastData = {
  id: number
  tone: 'success' | 'neutral'
  text: string
  undo?: UndoAction
  persist?: boolean
}

export type NotificationKind = 'upcoming' | 'started'

export type CallsState = {
  requests: FanRequest[]
  upcoming: UpcomingCall[]
  panel: Panel | null
  declineId: string | null
  menuFor: string | null
  toast: ToastData | null
  toastSeq: number
  /** Seconds relative to the start of today's call (negative = before). */
  clockSec: number
  notification: NotificationKind | null
  remindAtSec: number | null
  audience: 'fans' | 'brands'
}

export type CallsAction =
  | { type: 'tick' }
  | { type: 'openPanel'; panel: Panel }
  | { type: 'closePanel' }
  | { type: 'startDecline'; id: string }
  | { type: 'cancelDecline' }
  | { type: 'confirmDecline' }
  | { type: 'accept'; id: string }
  | { type: 'openMenu'; id: string }
  | { type: 'closeMenu' }
  | { type: 'cancelAllUpcoming' }
  | { type: 'undo' }
  | { type: 'dismissToast'; id: number }
  | { type: 'dismissNotification' }
  | { type: 'remindLater' }
  | { type: 'setAudience'; audience: 'fans' | 'brands' }
