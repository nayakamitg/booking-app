import { useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { CheckBox } from './CheckBox'
import { WEEKDAYS, formatBlocks, sameBlocks, type Day, type DayKey } from './availabilityData'

function listWithAnd(items: string[]) {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

/** Which days start ticked: other weekdays that differ; if none, any other day that's on (C26 → Tue–Fri, C26b → Sat). */
function defaultTargets(candidates: Day[]): DayKey[] {
  const open = candidates.filter((d) => d.enabled)
  const weekdays = open.filter((d) => WEEKDAYS.includes(d.key))
  return (weekdays.length ? weekdays : open).map((d) => d.key)
}

/**
 * Figma "Popover / Copy hours" (280 wide) — C26, and the C26b variant where some
 * days already match ("Same hours" + the note). Positioned under its day row;
 * on phones (`asSheet`) it becomes a bottom sheet portalled to <body>.
 */
export function CopyHoursPopover({
  source,
  days,
  onApply,
  onCancel,
  asSheet = false,
}: {
  source: Day
  days: Day[]
  onApply: (targets: DayKey[]) => void
  onCancel: () => void
  asSheet?: boolean
}) {
  const titleId = useId()
  const others = days.filter((d) => d.key !== source.key)
  const isSame = (d: Day) => d.enabled && sameBlocks(d.blocks, source.blocks)
  const same = others.filter(isSame)
  const candidates = others.filter((d) => !isSame(d))

  const [picked, setPicked] = useState<DayKey[]>(() => defaultTargets(candidates))

  const toggle = (key: DayKey, on: boolean) =>
    setPicked((prev) => (on ? [...prev, key] : prev.filter((k) => k !== key)))

  const pickedDays = others.filter((d) => picked.includes(d.key))
  const actionLabel =
    pickedDays.length === 0
      ? 'Copy'
      : pickedDays.length === 1
        ? `Copy to ${pickedDays[0].name}`
        : `Copy to ${pickedDays.length} days`

  // Sheet mode: Escape closes it and the page behind doesn't scroll.
  useEffect(() => {
    if (!asSheet) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [asSheet, onCancel])

  const content = (
    <>
      <p id={titleId} className="font-geist text-[14px] leading-[18px] font-semibold text-ink-strong">
        Copy {source.name}’s hours to
      </p>
      <p className="font-geist text-[12px] leading-4 text-muted">{formatBlocks(source.blocks)}</p>

      {same.length > 0 && (
        <div className="flex items-center rounded-[8px] bg-[#f3f2f0] px-[10px] py-2">
          <p className="font-geist text-[12px] leading-4 text-ink">
            {listWithAnd(same.map((d) => d.short))} {same.length === 1 ? 'already has' : 'already have'} these hours —
            nothing to copy there.
          </p>
        </div>
      )}

      {others.map((d) => {
        const disabled = isSame(d)
        const inputId = `${titleId}-${d.key}`
        return (
          <div key={d.key} className={`flex items-center gap-[10px] ${asSheet ? 'py-2' : 'py-1'}`}>
            <CheckBox
              id={inputId}
              size={18}
              checked={disabled || picked.includes(d.key)}
              disabled={disabled}
              onChange={(on) => toggle(d.key, on)}
            />
            <label
              htmlFor={inputId}
              className={`min-w-0 flex-1 font-geist text-[13px] leading-[17px] font-medium ${
                disabled ? 'text-faint' : 'cursor-pointer text-ink'
              }`}
            >
              {d.name}
            </label>
            {disabled ? (
              <span className="font-geist text-[11px] leading-[14px] font-medium text-faint">Same hours</span>
            ) : !d.enabled ? (
              <span className="font-geist text-[11px] leading-[14px] font-medium text-faint">Turns it on</span>
            ) : null}
          </div>
        )
      })}

      <p className="font-geist text-[11px] leading-[14px] text-faint">Replaces the hours on the days you pick.</p>

      <div
        className={`flex items-start justify-end gap-2 ${asSheet ? 'pt-1 [&>button]:flex-1 [&>button]:py-[11px]' : ''}`}
      >
        <button
          type="button"
          onClick={onCancel}
          className="rounded-[10px] border border-[#e6e3de] bg-white px-[14px] py-2 font-geist text-[13px] leading-[17px] font-semibold text-ink-strong transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={pickedDays.length === 0}
          onClick={() => onApply(pickedDays.map((d) => d.key))}
          className="rounded-[10px] bg-ink-strong px-[14px] py-2 font-geist text-[13px] leading-[17px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#2c2b33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong disabled:bg-[#eceae7] disabled:text-[#a09fa8]"
        >
          {actionLabel}
        </button>
      </div>
    </>
  )

  if (asSheet) {
    return createPortal(
      <div className="fixed inset-0 z-[60] flex items-end justify-center">
        <div className="animate-fade-in absolute inset-0 bg-[#18171d]/45" onClick={onCancel} aria-hidden />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="animate-pop-in relative flex max-h-[85dvh] w-full flex-col gap-[10px] overflow-y-auto rounded-t-[18px] bg-white px-4 pt-3 pb-[calc(16px+env(safe-area-inset-bottom))] text-left shadow-[0_-8px_24px_rgba(0,0,0,0.16)]"
        >
          <span aria-hidden className="mx-auto mb-1 h-1 w-9 shrink-0 rounded-full bg-line" />
          {content}
        </div>
      </div>,
      document.body,
    )
  }

  return (
    <div
      role="dialog"
      aria-labelledby={titleId}
      className="animate-pop-in absolute top-[calc(100%+27px)] right-0 z-20 flex w-[280px] origin-top-right flex-col gap-[10px] rounded-[12px] border border-[#e6e3de] bg-white p-4 text-left shadow-[0_8px_24px_rgba(0,0,0,0.16)]"
    >
      {content}
    </div>
  )
}
