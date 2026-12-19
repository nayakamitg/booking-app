import type { Block, Schedule } from '@/features/availability/types'

export const STEP = 30

export const DAY_END = 24 * 60

export const hm = (h: number, m = 0) => h * 60 + m

const period = (min: number) => (min % DAY_END < 12 * 60 ? 'AM' : 'PM')

export function formatTime(min: number, withPeriod = true) {
  const m = min % DAY_END
  const h24 = Math.floor(m / 60)
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  const base = `${h12}:${String(m % 60).padStart(2, '0')}`
  return withPeriod ? `${base} ${period(min)}` : base
}

export function formatRange(b: Block) {
  return period(b.start) === period(b.end)
    ? `${formatTime(b.start, false)} – ${formatTime(b.end)}`
    : `${formatTime(b.start)} – ${formatTime(b.end)}`
}

export const formatBlocks = (blocks: Block[]) => blocks.map(formatRange).join(', ')

export const TIME_OPTIONS: number[] = Array.from({ length: DAY_END / STEP }, (_, i) => i * STEP)

export const startInUse = (t: number, others: Block[]) => others.some((b) => t >= b.start && t <= b.end)

export const rangeConflicts = (start: number, end: number, others: Block[]) =>
  others.some((b) => start <= b.end && end >= b.start)

export const isValidRange = (start: number, end: number, others: Block[]) =>
  start < end && end <= DAY_END && !rangeConflicts(start, end, others)

export function fitEnd(start: number, prevEnd: number, others: Block[]) {
  if (isValidRange(start, prevEnd, others)) return prevEnd
  for (const len of [120, 60, 30]) {
    if (isValidRange(start, start + len, others)) return start + len
  }
  return Math.min(start + STEP, DAY_END)
}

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

export const sameSchedule = (a: Schedule, b: Schedule) => JSON.stringify(a) === JSON.stringify(b)
