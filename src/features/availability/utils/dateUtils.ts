import type { Override } from '@/features/availability/types'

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

export function formatShortDate(iso: string) {
  const dt = dateOf(iso)
  return `${WEEKDAY_SHORT[dt.getDay()]}, ${MONTHS[dt.getMonth()]} ${dt.getDate()}`
}

export function formatDateSpan(start: string, end: string) {
  const a = parseISO(start)
  const b = parseISO(end)
  if (start === end) return `${MONTHS[a.m]} ${a.d}`
  if (a.m === b.m && a.y === b.y) return `${MONTHS[a.m]} ${a.d}–${b.d}`
  return `${MONTHS[a.m]} ${a.d}–${MONTHS[b.m]} ${b.d}`
}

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
