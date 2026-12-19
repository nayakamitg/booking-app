import type { DayKey, Day, Rules, Override, Schedule, Pricing } from '@/features/availability/types'
import { hm } from '@/features/availability/utils/timeUtils'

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

export const C5_HOURS: HoursSpec = {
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

export const COPIED_HOURS: HoursSpec = {
  ...C5_HOURS,
  tue: C5_HOURS.mon,
  wed: C5_HOURS.mon,
  thu: C5_HOURS.mon,
  fri: C5_HOURS.mon,
}

export const EDITED_HOURS: HoursSpec = {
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

export const schedule = (hours: HoursSpec): Schedule => ({
  days: makeDays(hours),
  overrides: INITIAL_OVERRIDES.map((o) => ({ ...o })),
  rules: { ...DEFAULT_RULES },
})

export const DEFAULT_PRICING: Pricing = { video: 1500, voice: 800 }

export const BOOKED_CALLS = [
  { id: 'ananya', name: 'Ananya Rao', date: '2026-10-21', time: '6:00 PM', type: 'Voice' },
  { id: 'mamaearth', name: 'Mamaearth', date: '2026-10-22', time: '2:00 PM', type: 'Video' },
]
