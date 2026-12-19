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
  index: number | null
  start: number
  end: number
  open: 'start' | 'end' | null
}

export type ChromeMode = 'plain' | 'tabbed'

export type Tab = 'availability' | 'pricing'

export type ModalKind = 'unavailable' | 'leave' | 'tab' | null

export type SaveStatus = 'idle' | 'saving' | 'saved'
