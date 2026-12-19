import type { Schedule, ChromeMode, Tab, Editing, DayKey, ModalKind, SaveStatus } from '@/features/availability/types'
import { schedule, C5_HOURS, COPIED_HOURS, EDITED_HOURS } from './mockAvailability'
import { hm } from '@/features/availability/utils/timeUtils'

export const STATE_SLUGS = [
  'add-hours',
  'copy',
  'copy-again',
  'unavailable',
  'saving',
  'saved',
  'unsaved',
  'unsaved-tab',
  'pricing',
] as const

export type StateSlug = (typeof STATE_SLUGS)[number]

export const isStateSlug = (s: string | null): s is StateSlug => !!s && (STATE_SLUGS as readonly string[]).includes(s)

export type UnavailablePreset = { start: string | null; end: string | null; note: string; month: string }

export type InitialState = {
  schedule: Schedule
  baseline: Schedule
  forceDirty: boolean
  chrome: ChromeMode
  tab: Tab
  showBarter: boolean
  editing: Editing | null
  copyFrom: DayKey | null
  modal: ModalKind
  save: SaveStatus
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
