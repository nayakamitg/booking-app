import {
  JOIN_WINDOW_SEC,
  LIVE_CALL_ID,
  REQUESTS,
  UPCOMING,
  type CallsSlug,
  type FanRequest,
  type UpcomingCall,
} from './data'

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
  /** Deep-linked toasts stay until dismissed so the frame can be reviewed. */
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
  | { type: 'joinCall'; text: string }
  | { type: 'dismissNotification' }
  | { type: 'remindLater' }
  | { type: 'setAudience'; audience: 'fans' | 'brands' }

const DEFAULT_CLOCK = -(2 * 60 + 15) * 60 // "Starts in 2h 15m"

export function initCallsState(slug: CallsSlug): CallsState {
  const base: CallsState = {
    requests: REQUESTS,
    upcoming: UPCOMING,
    panel: null,
    declineId: null,
    menuFor: null,
    toast: null,
    toastSeq: 1,
    clockSec: DEFAULT_CLOCK,
    notification: null,
    remindAtSec: null,
    audience: 'fans',
  }

  switch (slug) {
    case 'details':
      return { ...base, panel: { kind: 'request', id: 'priya' } }
    case 'decline':
      return { ...base, declineId: 'priya' }
    case 'declined': {
      const priya = REQUESTS[0]
      return {
        ...base,
        requests: REQUESTS.slice(1),
        toast: {
          id: 1,
          tone: 'success',
          text: `Request declined · ${priya.first} is refunded ${priya.price}`,
          undo: { type: 'restore-request', request: priya, index: 0 },
          persist: true,
        },
      }
    }
    case 'more-menu':
      return { ...base, menuFor: LIVE_CALL_ID }
    case 'join-window':
      return { ...base, clockSec: -8 * 60 }
    case 'call-started':
      return { ...base, clockSec: 2 * 60 }
    case 'notify-upcoming':
      return { ...base, clockSec: JOIN_WINDOW_SEC, notification: 'upcoming' }
    case 'notify-started':
      return { ...base, clockSec: 0, notification: 'started' }
    default:
      return base
  }
}

function toUpcoming(r: FanRequest): UpcomingCall {
  return {
    id: r.id,
    name: r.name,
    first: r.first,
    person: r.person,
    initial: r.initial,
    dateLabel: r.dateLabel,
    dayShort: r.dayShort,
    dayNum: r.dayNum,
    timeRange: r.timeRange,
    startTime: r.startTime,
    kind: r.kind,
    minutes: r.minutes,
    price: r.price,
  }
}

function insertAt<T>(list: T[], index: number, item: T): T[] {
  const next = list.slice()
  next.splice(Math.min(index, next.length), 0, item)
  return next
}

function withToast(state: CallsState, toast: Omit<ToastData, 'id'>): CallsState {
  return { ...state, toast: { ...toast, id: state.toastSeq + 1 }, toastSeq: state.toastSeq + 1 }
}

export function callsReducer(state: CallsState, action: CallsAction): CallsState {
  switch (action.type) {
    case 'tick': {
      const prev = state.clockSec
      const next = prev + 1
      let { notification, remindAtSec } = state
      if (state.upcoming.some((c) => c.id === LIVE_CALL_ID)) {
        if (prev < 0 && next >= 0) {
          notification = 'started'
          remindAtSec = null
        } else if (prev < JOIN_WINDOW_SEC && next >= JOIN_WINDOW_SEC) {
          notification = 'upcoming'
        } else if (remindAtSec !== null && prev < remindAtSec && next >= remindAtSec) {
          notification = 'upcoming'
          remindAtSec = null
        }
      }
      return { ...state, clockSec: next, notification, remindAtSec }
    }

    case 'openPanel':
      return { ...state, panel: action.panel, menuFor: null }
    case 'closePanel':
      return { ...state, panel: null }

    case 'startDecline':
      return { ...state, declineId: action.id, panel: null, menuFor: null }
    case 'cancelDecline':
      return { ...state, declineId: null }
    case 'confirmDecline': {
      const index = state.requests.findIndex((r) => r.id === state.declineId)
      if (index < 0) return { ...state, declineId: null }
      const request = state.requests[index]
      return withToast(
        {
          ...state,
          requests: state.requests.filter((r) => r.id !== request.id),
          declineId: null,
          panel: null,
        },
        {
          tone: 'success',
          text: `Request declined · ${request.first} is refunded ${request.price}`,
          undo: { type: 'restore-request', request, index },
        },
      )
    }

    case 'accept': {
      const index = state.requests.findIndex((r) => r.id === action.id)
      if (index < 0) return state
      const request = state.requests[index]
      const call = toUpcoming(request)
      const at = state.upcoming.findIndex((c) => c.dayNum > call.dayNum)
      return withToast(
        {
          ...state,
          requests: state.requests.filter((r) => r.id !== request.id),
          upcoming: insertAt(state.upcoming, at < 0 ? state.upcoming.length : at, call),
          panel: null,
        },
        {
          tone: 'success',
          text: `Request accepted · ${request.first}’s call is confirmed`,
          undo: { type: 'unaccept', request, index },
        },
      )
    }

    case 'openMenu':
      return { ...state, menuFor: action.id }
    case 'closeMenu':
      return { ...state, menuFor: null }

    case 'cancelAllUpcoming': {
      if (state.upcoming.length === 0) return { ...state, menuFor: null }
      return withToast(
        {
          ...state,
          upcoming: [],
          menuFor: null,
          panel: state.panel?.kind === 'upcoming' ? null : state.panel,
          notification: null,
          remindAtSec: null,
        },
        {
          tone: 'success',
          text: 'All upcoming calls cancelled · Fans are refunded',
          undo: { type: 'restore-upcoming', calls: state.upcoming },
        },
      )
    }

    case 'undo': {
      const undo = state.toast?.undo
      if (!undo) return state
      const cleared = { ...state, toast: null }
      if (undo.type === 'restore-request') {
        return { ...cleared, requests: insertAt(state.requests, undo.index, undo.request) }
      }
      if (undo.type === 'unaccept') {
        return {
          ...cleared,
          requests: insertAt(state.requests, undo.index, undo.request),
          upcoming: state.upcoming.filter((c) => c.id !== undo.request.id),
        }
      }
      return { ...cleared, upcoming: undo.calls }
    }

    case 'dismissToast':
      return state.toast?.id === action.id ? { ...state, toast: null } : state

    case 'joinCall':
      return withToast({ ...state, notification: null }, { tone: 'neutral', text: action.text })

    case 'dismissNotification':
      return { ...state, notification: null }
    case 'remindLater': {
      const at = state.clockSec + 5 * 60
      return { ...state, notification: null, remindAtSec: at < 0 ? at : null }
    }

    case 'setAudience':
      return { ...state, audience: action.audience }
  }
}
