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
