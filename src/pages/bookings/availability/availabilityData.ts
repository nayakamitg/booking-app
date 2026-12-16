/**
 * Data model, demo data and pure helpers for the Availability & pricing page
 * (Figma C5, C25, C26, C26b, C27, C40, C40b, C41, C42).
 */

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'

/** A bookable block in minutes from midnight (end may be 1440 = midnight). */
export type Block = { start: number; end: number }

export type Day = {
  key: DayKey
  name: string
  short: string
  enabled: boolean
  blocks: Block[]
}

/** A run of unavailable days, ISO dates (yyyy-mm-dd), inclusive. */
export type Override = { id: string; start: string; end: string; title: string }

export type Rules = { gap: string; notice: string; horizon: string }

export type Schedule = { days: Day[]; overrides: Override[]; rules: Rules }

export type Pricing = { video: number; voice: number }

export type Editing = {
  day: DayKey
  /** Index of the block being edited, or null for a new block. */
  index: number | null
  start: number
  end: number
  open: 'start' | 'end' | null
}

export type ChromeMode = 'plain' | 'tabbed'
export type Tab = 'availability' | 'pricing'
export type ModalKind = 'unavailable' | 'leave' | 'tab' | null
export type SaveStatus = 'idle' | 'saving' | 'saved'

/* ------------------------------------------------------------------ time */

export const STEP = 30
export const DAY_END = 24 * 60

const hm = (h: number, m = 0) => h * 60 + m

const period = (min: number) => (min % DAY_END < 12 * 60 ? 'AM' : 'PM')

/** 1140 → "7:00 PM" (or "7:00" without the period). */
export function formatTime(min: number, withPeriod = true) {
  const m = min % DAY_END
  const h24 = Math.floor(m / 60)
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  const base = `${h12}:${String(m % 60).padStart(2, '0')}`
  return withPeriod ? `${base} ${period(min)}` : base
}

/** Figma style: "10:00 AM – 1:00 PM", but "3:00 – 6:00 PM" when both share AM/PM. */
export function formatRange(b: Block) {
  return period(b.start) === period(b.end)
    ? `${formatTime(b.start, false)} – ${formatTime(b.end)}`
    : `${formatTime(b.start)} – ${formatTime(b.end)}`
}

export const formatBlocks = (blocks: Block[]) => blocks.map(formatRange).join(', ')

/** Every half hour of the day. */
export const TIME_OPTIONS: number[] = Array.from({ length: DAY_END / STEP }, (_, i) => i * STEP)

/** Is `t` inside (or touching) one of the other blocks? Used to grey out start times. */
export const startInUse = (t: number, others: Block[]) => others.some((b) => t >= b.start && t <= b.end)

/** Would [start, end] overlap or touch one of the other blocks? */
export const rangeConflicts = (start: number, end: number, others: Block[]) =>
  others.some((b) => start <= b.end && end >= b.start)

export const isValidRange = (start: number, end: number, others: Block[]) =>
  start < end && end <= DAY_END && !rangeConflicts(start, end, others)

/** End time to pick after the start changes: keep the old one if still valid, else the nearest valid one. */
export function fitEnd(start: number, prevEnd: number, others: Block[]) {
  if (isValidRange(start, prevEnd, others)) return prevEnd
  for (const len of [120, 60, 30]) {
    if (isValidRange(start, start + len, others)) return start + len
  }
  return Math.min(start + STEP, DAY_END)
}

/** Suggested slot for "+ Add hours": an hour after the last block, two hours long (C25: 7:00 – 9:00 PM). */
export function suggestSlot(blocks: Block[]): Block {
  const lastEnd = blocks.reduce((m, b) => Math.max(m, b.end), 0)
  const tries: number[] = []
  if (blocks.length) tries.push(lastEnd + 60, lastEnd + STEP)
  for (let t = hm(9); t < DAY_END; t += STEP) tries.push(t)
  for (let t = 0; t < hm(9); t += STEP) tries.push(t)
  for (const start of tries) {
    for (const len of [120, 60, 30]) {
      if (isValidRange(start, start + len, blocks)) return { start, end: start + len }
    }
  }
  return { start: hm(9), end: hm(10) }
}

export const sortBlocks = (blocks: Block[]) => [...blocks].sort((a, b) => a.start - b.start)

export const sameBlocks = (a: Block[], b: Block[]) =>
  a.length === b.length && a.every((x, i) => x.start === b[i].start && x.end === b[i].end)

/* ------------------------------------------------------------------ demo data */

const DAY_META: { key: DayKey; name: string; short: string }[] = [
  { key: 'mon', name: 'Monday', short: 'Mon' },
  { key: 'tue', name: 'Tuesday', short: 'Tue' },
  { key: 'wed', name: 'Wednesday', short: 'Wed' },
  { key: 'thu', name: 'Thursday', short: 'Thu' },
  { key: 'fri', name: 'Friday', short: 'Fri' },
  { key: 'sat', name: 'Saturday', short: 'Sat' },
  { key: 'sun', name: 'Sunday', short: 'Sun' },
]

export const WEEKDAYS: DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri']

type HoursSpec = Record<DayKey, [number, number][] | null>

function makeDays(spec: HoursSpec): Day[] {
  return DAY_META.map((m) => {
    const hours = spec[m.key]
    return {
      ...m,
      enabled: hours !== null,
      blocks: (hours ?? []).map(([s, e]) => ({ start: hm(s), end: hm(e) })),
    }
  })
}

/** C5 — the saved weekly hours. */
const C5_HOURS: HoursSpec = {
  mon: [
    [10, 13],
    [15, 18],
  ],
  tue: [
    [10, 13],
    [14, 18],
  ],
  wed: [[10, 18]],
  thu: [
    [11, 13],
    [14, 18],
  ],
  fri: [[10, 16]],
  sat: [[11, 14]],
  sun: null,
}

/** C26b — after copying Monday's hours to Tue–Fri. */
const COPIED_HOURS: HoursSpec = {
  ...C5_HOURS,
  tue: C5_HOURS.mon,
  wed: C5_HOURS.mon,
  thu: C5_HOURS.mon,
  fri: C5_HOURS.mon,
}

/** C40 / C40b / C41 / C42 — the edits being saved (Wed shortened, Thu afternoon removed). */
const EDITED_HOURS: HoursSpec = {
  ...C5_HOURS,
  wed: [[10, 14]],
  thu: [[11, 13]],
}

export const DEFAULT_RULES: Rules = { gap: '15 min', notice: '24 hours', horizon: '30 days ahead' }

export const RULE_OPTIONS: Record<keyof Rules, string[]> = {
  gap: ['No break', '5 min', '10 min', '15 min', '30 min'],
  notice: ['2 hours', '12 hours', '24 hours', '48 hours'],
  horizon: ['14 days ahead', '30 days ahead', '60 days ahead', '90 days ahead'],
}

const INITIAL_OVERRIDES: Override[] = [
  { id: 'travelling', start: '2026-10-15', end: '2026-10-18', title: 'Travelling' },
]

const schedule = (hours: HoursSpec): Schedule => ({
  days: makeDays(hours),
  overrides: INITIAL_OVERRIDES.map((o) => ({ ...o })),
  rules: { ...DEFAULT_RULES },
})

export const sameSchedule = (a: Schedule, b: Schedule) => JSON.stringify(a) === JSON.stringify(b)

export const DEFAULT_PRICING: Pricing = { video: 1500, voice: 800 }

/** Calls already booked — used by the "Add unavailable days" warning (C27). */
export const BOOKED_CALLS = [
  { id: 'ananya', name: 'Ananya Rao', date: '2026-10-21', time: '6:00 PM', type: 'Voice' },
  { id: 'mamaearth', name: 'Mamaearth', date: '2026-10-22', time: '2:00 PM', type: 'Video' },
]

/* ------------------------------------------------------------------ dates */

/** The design's "today": October 1–11 are greyed out as past days in C27. */
export const TODAY = '2026-10-12'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const MONTHS_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]
const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const toISO = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`

export const parseISO = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return { y, m: m - 1, d }
}

const dateOf = (iso: string) => {
  const { y, m, d } = parseISO(iso)
  return new Date(y, m, d)
}

export const daysBetween = (a: string, b: string) =>
  Math.round((dateOf(b).getTime() - dateOf(a).getTime()) / 86_400_000)

/** "Tue, Oct 20" */
export function formatShortDate(iso: string) {
  const dt = dateOf(iso)
  return `${WEEKDAY_SHORT[dt.getDay()]}, ${MONTHS[dt.getMonth()]} ${dt.getDate()}`
}

/** "Oct 15–18", "Oct 20", "Oct 30–Nov 2" */
export function formatDateSpan(start: string, end: string) {
  const a = parseISO(start)
  const b = parseISO(end)
  if (start === end) return `${MONTHS[a.m]} ${a.d}`
  if (a.m === b.m && a.y === b.y) return `${MONTHS[a.m]} ${a.d}–${b.d}`
  return `${MONTHS[a.m]} ${a.d}–${MONTHS[b.m]} ${b.d}`
}

/** Parts for the override tile: { month: "OCT", days: "15–18" }. */
export function overrideParts(o: Override) {
  const a = parseISO(o.start)
  const b = parseISO(o.end)
  const sameMonth = a.m === b.m && a.y === b.y
  return {
    month: sameMonth ? MONTHS[a.m].toUpperCase() : `${MONTHS[a.m]}–${MONTHS[b.m]}`.toUpperCase(),
    days: o.start === o.end ? `${a.d}` : `${a.d}–${b.d}`,
  }
}

export const inRange = (iso: string, start: string, end: string) => iso >= start && iso <= end

/* ------------------------------------------------------------------ deep links */

/** `?state=<slug>` values, one per Figma frame (plain URL = C5). */
export const STATE_SLUGS = [
  'add-hours', // C25
  'copy', // C26
  'copy-again', // C26b
  'unavailable', // C27
  'saving', // C40
  'saved', // C40b
  'unsaved', // C41
  'unsaved-tab', // C42
  'pricing', // Pricing tab (not a Figma frame)
] as const

export type StateSlug = (typeof STATE_SLUGS)[number]

export const isStateSlug = (s: string | null): s is StateSlug => !!s && (STATE_SLUGS as readonly string[]).includes(s)

export type UnavailablePreset = { start: string | null; end: string | null; note: string; month: string }

export type InitialState = {
  schedule: Schedule
  baseline: Schedule
  /** Frames that show "Save availability" enabled without a visible data change. */
  forceDirty: boolean
  chrome: ChromeMode
  tab: Tab
  showBarter: boolean
  editing: Editing | null
  copyFrom: DayKey | null
  modal: ModalKind
  save: SaveStatus
  /** Deep-linked save states stay put instead of auto-advancing. */
  frozen: boolean
  unavailablePreset: UnavailablePreset | null
}

export function buildInitialState(slug: StateSlug | null, tabParam: string | null): InitialState {
  const c5 = schedule(C5_HOURS)
  const tabbedLive = tabParam === 'availability' || tabParam === 'pricing'
  const base: InitialState = {
    schedule: c5,
    baseline: schedule(C5_HOURS),
    forceDirty: false,
    chrome: tabbedLive ? 'tabbed' : 'plain',
    tab: tabParam === 'pricing' ? 'pricing' : 'availability',
    // Barter card only exists in C5 — keep it in the live page, drop it in the other frames' deep links.
    showBarter: slug === null || slug === 'pricing',
    editing: null,
    copyFrom: null,
    modal: null,
    save: 'idle',
    frozen: false,
    unavailablePreset: null,
  }

  switch (slug) {
    case 'add-hours':
      return {
        ...base,
        chrome: 'plain',
        editing: { day: 'mon', index: null, start: hm(19), end: hm(21), open: 'start' },
      }
    case 'copy':
      return { ...base, chrome: 'plain', forceDirty: true, copyFrom: 'mon' }
    case 'copy-again':
      return { ...base, chrome: 'plain', schedule: schedule(COPIED_HOURS), copyFrom: 'tue' }
    case 'unavailable':
      return {
        ...base,
        chrome: 'tabbed',
        tab: 'availability',
        forceDirty: true,
        modal: 'unavailable',
        unavailablePreset: { start: '2026-10-20', end: '2026-10-22', note: 'Goa shoot', month: '2026-10-01' },
      }
    case 'saving':
      return { ...base, chrome: 'plain', schedule: schedule(EDITED_HOURS), save: 'saving', frozen: true }
    case 'saved':
      return {
        ...base,
        chrome: 'plain',
        schedule: schedule(EDITED_HOURS),
        baseline: schedule(EDITED_HOURS),
        save: 'saved',
        frozen: true,
      }
    case 'unsaved':
      return { ...base, chrome: 'tabbed', tab: 'availability', schedule: schedule(EDITED_HOURS), modal: 'leave' }
    case 'unsaved-tab':
      return { ...base, chrome: 'tabbed', tab: 'availability', schedule: schedule(EDITED_HOURS), modal: 'tab' }
    case 'pricing':
      return { ...base, chrome: 'tabbed', tab: 'pricing' }
    default:
      return base
  }
}
