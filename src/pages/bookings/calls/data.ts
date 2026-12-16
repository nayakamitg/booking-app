import type { PersonKey } from '../../../assets/people'

/** Every "Manage availability" style CTA lands on the availability tab of the editor. */
export const AVAILABILITY_URL = '/bookings/availability?tab=availability'

export type CallKind = 'video' | 'voice'

export const KIND_LABEL: Record<CallKind, string> = { video: 'Video', voice: 'Voice' }

/** A pending 1:1 call request from a fan (Figma "Request Card"). */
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
  /** "1 other request for this time" hint. */
  conflict: boolean
  /** Short version shown on the card. */
  message: string
  /** Full message shown in the side panel. */
  longMessage: string
}

/** A confirmed call (Figma "Upcoming Row"). */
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

/** Today's call that drives the join window / live states. */
export const LIVE_CALL_ID = 'kabir'
export const LIVE_CALL_OPENS_AT = '3:50 PM'
/** Brand-side numbers that are not part of the fan list. */
export const BRAND_REQUESTS = 2
export const BRAND_CALLS_THIS_WEEK = 2

/* ------------------------------------------------------------------ */
/* Review deep links: /bookings?state=<slug>                           */
/* ------------------------------------------------------------------ */

export const SLUGS = [
  'landing', // C1  3:3860
  'intro', // C0  3:6382
  'details', // C23 3:4092
  'decline', // C36 3:4641
  'declined', // C32 3:4414
  'more-menu', // C49 3:4941
  'join-window', // C48 3:5189
  'call-started', // C50 3:5424
  'notify-upcoming', // C51 3:5659
  'notify-started', // C51b 3:5774
] as const

export type Slug = (typeof SLUGS)[number]
export type CallsSlug = Exclude<Slug, 'intro'>

export function parseSlug(value: string | null): Slug {
  return (SLUGS as readonly string[]).includes(value ?? '') ? (value as Slug) : 'landing'
}

/**
 * The Figma frames were drawn at different iterations of the page, so each
 * frame's chrome differs slightly. A layout captures those differences so
 * every deep link reproduces its own frame.
 */
export type Layout = {
  /** Header "Schedule a brand call" button (C23, C36). */
  brandButton: boolean
  /** Four "Total …" cards under the header (C1, C32, C48, C50). */
  statsStrip: boolean
  /** Vertical gap of the Main frame. */
  mainGap: 'gap-8' | 'gap-6'
  /** Row above the lists. */
  toggle: 'past14' | 'past13' | 'audience'
  /** Vertical gap of the left column. */
  leftGap: 'gap-6' | 'gap-5'
  /** "Avatars People" photos (C1) vs initial bubbles (everything else). */
  photoAvatars: boolean
  dateWidth: 54 | 56
  /** Quoted message visible on request cards. */
  cardMessages: boolean
  /** Check icon inside "Accept". */
  acceptIcon: boolean
  /** Slot conflict hint style on request cards. */
  conflict: 'grey' | 'white' | 'none'
  /** Needs-response / upcoming / earned cards on the right (C23, C32). */
  rightStats: boolean
  /** "Your booking link" card on the right (C36). */
  linkCard: boolean
  /** Floating booking link pill (C23). */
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

/* ------------------------------------------------------------------ */
/* Simulated clock (seconds relative to the start of today's call)     */
/* ------------------------------------------------------------------ */

export type Phase = 'scheduled' | 'join-window' | 'live'

/** The join window opens 10 minutes before the call. */
export const JOIN_WINDOW_SEC = -10 * 60

export function phaseOf(clockSec: number): Phase {
  if (clockSec >= 0) return 'live'
  if (clockSec >= JOIN_WINDOW_SEC) return 'join-window'
  return 'scheduled'
}

/** "2h 15m" / "8 min" until the call starts. */
export function formatUntil(clockSec: number): string {
  const mins = Math.max(1, Math.ceil(-clockSec / 60))
  if (mins >= 60) {
    const h = Math.floor(mins / 60)
    const m = mins % 60
    return m ? `${h}h ${m}m` : `${h}h`
  }
  return `${mins} min`
}

/** "Started 2 min ago". */
export function formatStarted(clockSec: number): string {
  const mins = Math.floor(clockSec / 60)
  return mins < 1 ? 'Started just now' : `Started ${mins} min ago`
}

export function minutesUntil(clockSec: number): number {
  return Math.max(1, Math.ceil(-clockSec / 60))
}

export const pad2 = (n: number) => String(n).padStart(2, '0')
