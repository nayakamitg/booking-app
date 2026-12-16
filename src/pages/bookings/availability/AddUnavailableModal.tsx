import { CalendarIcon, CaretLeftIcon, CaretRightIcon, WarningIcon } from '@phosphor-icons/react'
import { useId, useState } from 'react'
import { Modal } from '../../../components/ui/Modal'
import {
  BOOKED_CALLS,
  MONTHS_LONG,
  TODAY,
  daysBetween,
  formatDateSpan,
  formatShortDate,
  inRange,
  parseISO,
  toISO,
  type Override,
  type UnavailablePreset,
} from './availabilityData'

const WEEK_LABELS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

type Selection = { start: string; end: string; awaitingEnd: boolean } | null

function monthGrid(monthISO: string) {
  const { y, m } = parseISO(monthISO)
  const offset = (new Date(y, m, 1).getDay() + 6) % 7 // Monday first
  const count = new Date(y, m + 1, 0).getDate()
  const cells: (string | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: count }, (_, i) => toISO(y, m, i + 1)),
  ]
  while (cells.length % 7) cells.push(null)
  const weeks: (string | null)[][] = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  return weeks
}

const shiftMonth = (monthISO: string, delta: number) => {
  const { y, m } = parseISO(monthISO)
  const d = new Date(y, m + delta, 1)
  return toISO(d.getFullYear(), d.getMonth(), 1)
}

const monthOf = (iso: string) => iso.slice(0, 7)

/** Figma "Modal / Add unavailable days" (560 wide, top 60) — C27. */
export function AddUnavailableModal({
  preset,
  overrides,
  onCancel,
  onAdd,
}: {
  preset: UnavailablePreset | null
  overrides: Override[]
  onCancel: () => void
  onAdd: (o: Omit<Override, 'id'>) => void
}) {
  const titleId = useId()
  const noteId = useId()
  const [month, setMonth] = useState(preset?.month ?? `${monthOf(TODAY)}-01`)
  const [sel, setSel] = useState<Selection>(
    preset?.start && preset.end ? { start: preset.start, end: preset.end, awaitingEnd: false } : null,
  )
  const [note, setNote] = useState(preset?.note ?? '')

  const blocked = (iso: string) => overrides.some((o) => inRange(iso, o.start, o.end))
  const isPast = (iso: string) => iso < TODAY
  const rangeHitsBlocked = (a: string, b: string) => overrides.some((o) => o.start <= b && o.end >= a)

  const pick = (iso: string) => {
    if (sel && sel.awaitingEnd && iso >= sel.start && !rangeHitsBlocked(sel.start, iso)) {
      setSel({ start: sel.start, end: iso, awaitingEnd: false })
    } else {
      setSel({ start: iso, end: iso, awaitingEnd: true })
    }
  }

  const monthKey = monthOf(month)
  const canGoBack = monthKey > monthOf(TODAY)
  const visibleOverrides = overrides.filter((o) => monthOf(o.start) <= monthKey && monthOf(o.end) >= monthKey)

  const dayCount = sel ? daysBetween(sel.start, sel.end) + 1 : 0
  const affected = sel ? BOOKED_CALLS.filter((c) => inRange(c.date, sel.start, sel.end)) : []
  const { y, m } = parseISO(month)

  return (
    <Modal open onClose={onCancel} width={560} top={36} labelledBy={titleId}>
      {/* Header */}
      <div className="flex gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h2 id={titleId} className="font-geist text-[20px] leading-[26px] font-semibold text-ink-strong">
            Add unavailable days
          </h2>
          <p className="font-geist text-[13px] leading-[17px] text-muted">
            Pick the days you’re not available. No one can book you on these days.
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close"
          className="flex h-5 w-[13px] items-start justify-center rounded-[3px] pointer-coarse:relative pointer-coarse:after:absolute pointer-coarse:after:-inset-3 font-geist text-[15px] leading-5 text-muted transition-colors hover:text-ink-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong"
        >
          ✕
        </button>
      </div>

      {/* Calendar */}
      <div className="flex flex-col gap-[6px] rounded-[12px] border border-[#e6e3de] p-4 max-sm:px-2 max-sm:py-3">
        <div className="flex h-[18px] items-center">
          <button
            type="button"
            aria-label="Previous month"
            disabled={!canGoBack}
            onClick={() => setMonth(shiftMonth(month, -1))}
            className="flex size-[14px] items-center justify-center rounded-[3px] transition-opacity hover:opacity-70 pointer-coarse:relative pointer-coarse:after:absolute pointer-coarse:after:-inset-3 disabled:opacity-30"
          >
            <CaretLeftIcon size={14} color="#353241" />
          </button>
          <p
            aria-live="polite"
            className="flex-1 text-center font-geist text-[14px] leading-[18px] font-semibold text-ink-strong"
          >
            {MONTHS_LONG[m]} {y}
          </p>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => setMonth(shiftMonth(month, 1))}
            className="flex size-[14px] items-center justify-center rounded-[3px] transition-opacity hover:opacity-70 pointer-coarse:relative pointer-coarse:after:absolute pointer-coarse:after:-inset-3"
          >
            <CaretRightIcon size={14} color="#353241" />
          </button>
        </div>

        <div className="flex h-6" aria-hidden>
          {WEEK_LABELS.map((w) => (
            <span
              key={w}
              className="flex min-w-0 flex-1 items-center justify-center font-geist text-[11px] leading-[14px] font-medium text-faint"
            >
              {w}
            </span>
          ))}
        </div>

        {monthGrid(month).map((week, wi) => (
          <div key={wi} className="flex">
            {week.map((iso, di) => {
              if (!iso) return <span key={`e${di}`} className="h-9 min-w-0 flex-1" />
              const day = parseISO(iso).d
              const past = isPast(iso)
              const off = blocked(iso)
              const isStart = !!sel && iso === sel.start
              const isEnd = !!sel && iso === sel.end
              const between = !!sel && iso > sel.start && iso < sel.end
              let look = 'rounded-[8px] text-ink-strong hover:bg-[#f3f2f0]'
              if (past) look = 'text-[#bebdc4]'
              else if (off) look = 'text-faint cursor-not-allowed'
              else if (isStart || isEnd)
                look = `bg-ink-strong font-semibold text-white ${isStart ? 'rounded-l-[8px]' : ''} ${isEnd ? 'rounded-r-[8px]' : ''}`
              else if (between) look = 'bg-[#e2e0e6] font-semibold text-ink-strong'
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={past || off}
                  aria-pressed={isStart || isEnd || between}
                  aria-label={`${formatShortDate(iso)}${off ? ', already unavailable' : ''}`}
                  title={off ? 'Already unavailable' : undefined}
                  onClick={() => pick(iso)}
                  className={`flex h-9 min-w-0 flex-1 items-center justify-center font-geist text-[13px] leading-[17px] transition-colors focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-ink-strong disabled:cursor-default ${look}`}
                >
                  {day}
                </button>
              )
            })}
          </div>
        ))}

        {visibleOverrides.length > 0 && (
          <p className="font-geist text-[11px] leading-[14px] text-faint">
            {visibleOverrides
              .map((o) => `${formatDateSpan(o.start, o.end)} is already unavailable (${o.title})`)
              .join(' · ')}
          </p>
        )}
      </div>

      {/* Summary */}
      <div className="flex items-center gap-2 rounded-[10px] bg-[#f3f2f0] px-3 py-[10px]" aria-live="polite">
        <CalendarIcon size={14} color="#353241" className="shrink-0" />
        {sel ? (
          <p className="font-geist text-[13px] leading-[17px] font-semibold text-ink-strong">
            {dayCount > 1
              ? `${formatShortDate(sel.start)} – ${formatShortDate(sel.end)} · ${dayCount} days unavailable`
              : `${formatShortDate(sel.start)} · 1 day unavailable`}
          </p>
        ) : (
          <p className="font-geist text-[13px] leading-[17px] font-medium text-muted">
            Pick a day, or a first and last day.
          </p>
        )}
      </div>

      {/* Note */}
      <div className="flex flex-col gap-[6px]">
        <label htmlFor={noteId} className="font-geist text-[12px] leading-4 font-semibold text-ink">
          Note for yourself (optional)
        </label>
        <input
          id={noteId}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Travelling"
          maxLength={40}
          className="h-10 w-full rounded-[10px] border border-[#e6e3de] bg-white px-3 py-[10px] font-geist text-[14px] leading-[18px] text-ink-strong transition-colors outline-none placeholder:text-faint hover:border-[#d8d5cf] focus:border-ink-strong"
        />
      </div>

      {/* Affected calls */}
      {affected.length > 0 && (
        <div
          className="animate-fade-in flex flex-col gap-[10px] rounded-[12px] bg-[#fff4e5] px-4 py-[14px]"
          role="note"
        >
          <div className="flex items-center gap-2">
            <WarningIcon size={14} color="#b06810" />
            <p className="font-geist text-[13px] leading-[17px] font-semibold text-[#b06810]">
              {affected.length === 1
                ? '1 booked call falls on these days'
                : `${affected.length} booked calls fall on these days`}
            </p>
          </div>
          {affected.map((c) => (
            <div key={c.id} className="flex items-center gap-2 max-sm:flex-wrap max-sm:gap-y-0.5">
              <span className="font-geist text-[13px] leading-[17px] font-semibold text-ink-strong">{c.name}</span>
              <span className="font-geist text-[12px] leading-4 text-muted">
                {formatShortDate(c.date)} · {c.time} · {c.type}
              </span>
            </div>
          ))}
          <p className="font-geist text-[13px] leading-[19px] text-[#b06810]">
            These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to
            pick another time.
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-start justify-end gap-[10px]">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-[10px] border border-[#e6e3de] bg-white px-[18px] py-[11px] font-geist text-[14px] leading-[18px] font-semibold text-ink-strong transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={!sel}
          onClick={() => sel && onAdd({ start: sel.start, end: sel.end, title: note.trim() || 'Time off' })}
          className="rounded-[10px] bg-ink-strong px-[18px] py-[11px] font-geist text-[14px] leading-[18px] font-semibold text-white transition-colors hover:bg-[#2c2b33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong disabled:bg-[#eceae7] disabled:text-[#a09fa8]"
        >
          Add unavailable days
        </button>
      </div>
    </Modal>
  )
}
