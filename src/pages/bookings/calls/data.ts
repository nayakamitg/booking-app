import type { PersonKey } from '../../../assets/people'

export const AVAILABILITY_URL = '/bookings/availability?tab=availability'

export type CallKind = 'video' | 'voice'

export const KIND_LABEL: Record<CallKind, string> = { video: 'Video', voice: 'Voice' }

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

export const REQUESTS: FanRequest[] = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    first: 'Priya',
    pronoun: 'her',
    person: 'priya',
    initial: 'P',
    handle: '@priya.wellness',
    history: 'First-time booking',
    fanSince: 'Aug 2026',
    kind: 'video',
    minutes: 30,
    price: '₹1,500',
    respondIn: '22h',
    dateLabel: 'Thu, Oct 8',
    dayShort: 'THU',
    dayNum: 8,
    timeRange: '4:00 – 4:30 PM',
    startTime: '4:00 PM',
    conflict: true,
    message: 'Excited to chat about my wellness routine — first time booking!',
    longMessage:
      'Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.',
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    first: 'Rohan',
    pronoun: 'his',
    person: 'rohan',
    initial: 'R',
    handle: '@rohan.lifts',
    history: 'Booked 2 calls before',
    fanSince: 'Mar 2026',
    kind: 'voice',
    minutes: 15,
    price: '₹800',
    respondIn: '40h',
    dateLabel: 'Fri, Oct 9',
    dayShort: 'FRI',
    dayNum: 9,
    timeRange: '11:00 – 11:15 AM',
    startTime: '11:00 AM',
    conflict: false,
    message: 'Quick fitness Q&A, following up on your last reel.',
    longMessage: 'Quick fitness Q&A, following up on your last reel.',
  },
]

export const UPCOMING: UpcomingCall[] = [
  {
    id: 'kabir',
    name: 'Kabir Singh',
    first: 'Kabir',
    person: 'kabir',
    initial: 'K',
    dateLabel: 'Mon, Oct 5',
    dayShort: 'TODAY',
    dayNum: 5,
    timeRange: '4:00 – 4:30 PM',
    startTime: '4:00 PM',
    kind: 'video',
    minutes: 30,
    price: '₹1,500',
  },
  {
    id: 'ananya',
    name: 'Ananya Rao',
    first: 'Ananya',
    person: 'ananya',
    initial: 'A',
    dateLabel: 'Wed, Oct 7',
    dayShort: 'WED',
    dayNum: 7,
    timeRange: '6:00 – 6:15 PM',
    startTime: '6:00 PM',
    kind: 'voice',
    minutes: 15,
    price: '₹800',
  },
  {
    id: 'meera',
    name: 'Meera Iyer',
    first: 'Meera',
    person: 'meera',
    initial: 'M',
    dateLabel: 'Sat, Oct 10',
    dayShort: 'SAT',
    dayNum: 10,
    timeRange: '12:00 – 12:30 PM',
    startTime: '12:00 PM',
    kind: 'video',
    minutes: 30,
    price: '₹1,500',
  },
]

export const LIVE_CALL_ID = 'kabir'
export const LIVE_CALL_OPENS_AT = UPCOMING[0].startTime
export const BRAND_REQUESTS = 2
export const BRAND_CALLS_THIS_WEEK = 2

export const SLUGS = [
  'landing',
  'intro',
  'details',
  'decline',
  'declined',
  'more-menu',
  'join-window',
  'call-started',
  'notify-upcoming',
  'notify-started',
] as const

export type Slug = (typeof SLUGS)[number]
export type CallsSlug = Exclude<Slug, 'intro'>

export function parseSlug(value: string | null): Slug {
  return (SLUGS as readonly string[]).includes(value ?? '') ? (value as Slug) : 'landing'
}

/** Figma frames come from different iterations, so each deep link gets its own layout variant. */
export type Layout = {
  brandButton: boolean
  statsStrip: boolean
  mainGap: 'gap-8' | 'gap-6'
  toggle: 'past14' | 'past13' | 'audience'
  leftGap: 'gap-6' | 'gap-5'
  photoAvatars: boolean
  dateWidth: 54 | 56
  cardMessages: boolean
  acceptIcon: boolean
  conflict: 'grey' | 'white' | 'none'
  rightStats: boolean
  linkCard: boolean
  floatingLink: boolean
}

const C1: Layout = {
  brandButton: false,
  statsStrip: true,
  mainGap: 'gap-8',
  toggle: 'past14',
  leftGap: 'gap-6',
  photoAvatars: true,
  dateWidth: 54,
  cardMessages: false,
  acceptIcon: false,
  conflict: 'grey',
  rightStats: false,
  linkCard: false,
  floatingLink: false,
}

const C23: Layout = {
  brandButton: true,
  statsStrip: false,
  mainGap: 'gap-6',
  toggle: 'audience',
  leftGap: 'gap-5',
  photoAvatars: false,
  dateWidth: 56,
  cardMessages: true,
  acceptIcon: true,
  conflict: 'white',
  rightStats: true,
  linkCard: false,
  floatingLink: true,
}

const C36: Layout = { ...C23, mainGap: 'gap-8', rightStats: false, linkCard: true, floatingLink: false }

const C32: Layout = {
  ...C23,
  brandButton: false,
  statsStrip: true,
  toggle: 'past13',
  floatingLink: false,
}

const C49: Layout = {
  ...C1,
  statsStrip: false,
  toggle: 'past13',
  leftGap: 'gap-5',
  photoAvatars: false,
  dateWidth: 56,
  conflict: 'white',
}

const C48: Layout = { ...C1, toggle: 'past13', photoAvatars: false, dateWidth: 56, conflict: 'none' }

export const LAYOUTS: Record<CallsSlug, Layout> = {
  landing: C1,
  details: C23,
  decline: C36,
  declined: C32,
  'more-menu': C49,
  'join-window': C48,
  'call-started': C48,
  'notify-upcoming': C1,
  'notify-started': C1,
}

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
