import { CaretDownIcon, CheckIcon } from '@phosphor-icons/react'
import { useLayoutEffect, useRef } from 'react'
import {
  DAY_END,
  STEP,
  TIME_OPTIONS,
  fitEnd,
  formatTime,
  isValidRange,
  rangeConflicts,
  startInUse,
  type Block,
  type Editing,
} from './availabilityData'
import { useDismiss } from './useDismiss'

type Option = { value: number; disabled: boolean }

/** Figma "Time list" dropdown (190 × 247) — C25. */
function TimeList({
  label,
  value,
  options,
  onPick,
}: {
  label: string
  value: number
  options: Option[]
  onPick: (v: number) => void
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const selectedIndex = options.findIndex((o) => o.value === value)

  // Open with the selected time as the third visible row, like the design (6:00, 6:30, [7:00]…).
  useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollTop = Math.max(0, (selectedIndex - 2) * 33)
  }, [selectedIndex])

  return (
    <div className="animate-pop-in absolute top-[79px] left-0 z-30 flex w-[190px] max-sm:top-[calc(100%+6px)] flex-col gap-[2px] rounded-[10px] border border-[#e6e3de] bg-white px-[6px] pt-[6px] pb-[10px] shadow-[0_8px_24px_rgba(0,0,0,0.14)]">
      <div
        ref={scroller}
        role="listbox"
        aria-label={label}
        className="scrollbar-none flex max-h-[196px] flex-col gap-[2px] overflow-y-auto overscroll-contain"
      >
        {options.map((o) => {
          const selected = o.value === value
          return (
            <button
              key={o.value}
              type="button"
              role="option"
              aria-selected={selected}
              aria-disabled={o.disabled || undefined}
              disabled={o.disabled}
              onClick={() => onPick(o.value)}
              className={`flex h-[31px] w-full shrink-0 items-center rounded-[6px] px-[10px] py-[7px] text-left font-geist text-[13px] leading-[17px] transition-colors ${
                o.disabled
                  ? 'text-[#bebdc4]'
                  : selected
                    ? 'bg-[#f3f2f0] font-semibold text-ink-strong'
                    : 'text-ink-strong hover:bg-[#f7f6f4] focus-visible:bg-[#f7f6f4] focus-visible:outline-none'
              }`}
            >
              <span className="flex-1 whitespace-nowrap">{formatTime(o.value)}</span>
              {o.disabled && <span className="text-[10px] leading-[13px] font-medium">In use</span>}
              {selected && !o.disabled && <CheckIcon size={12} color="#353241" />}
            </button>
          )
        })}
      </div>
      <div className="h-px shrink-0 bg-[#e6e3de]" />
      <p className="font-geist text-[11px] leading-[14px] text-faint">Times already in your hours are greyed out.</p>
    </div>
  )
}

/** Figma "Select" inside the inline editor: 92 × 34 when open (1.5px #18171d), 92 × 33 when closed. */
function TimeSelect({
  label,
  value,
  open,
  options,
  onToggle,
  onClose,
  onPick,
}: {
  label: string
  value: number
  open: boolean
  options: Option[]
  onToggle: () => void
  onClose: () => void
  onPick: (v: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  useDismiss(ref, onClose, open)

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${formatTime(value)}`}
        onClick={onToggle}
        className={`flex items-center gap-[6px] rounded-[8px] bg-white px-[10px] py-[7px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong ${
          open ? 'border-[1.5px] border-ink-strong' : 'border border-[#e6e3de] hover:border-[#c9c6c0]'
        }`}
      >
        <span className="font-geist text-[13px] leading-[17px] font-medium whitespace-nowrap text-ink-strong">
          {formatTime(value)}
        </span>
        <CaretDownIcon size={11} color="#353241" />
      </button>
      {open && <TimeList label={label} value={value} options={options} onPick={onPick} />}
    </div>
  )
}

/**
 * Figma "New block (editing)" (284 × 42): start select – end select, ✓ and ✕.
 * "State 1 — User adding time slot from the dropdown".
 */
export function TimeBlockEditor({
  editing,
  others,
  onChange,
  onConfirm,
  onCancel,
}: {
  editing: Editing
  /** The day's other blocks (the one being edited excluded). */
  others: Block[]
  onChange: (patch: Partial<Editing>) => void
  onConfirm: () => void
  onCancel: () => void
}) {
  const { start, end, open } = editing
  const valid = isValidRange(start, end, others)

  const startOptions: Option[] = TIME_OPTIONS.map((t) => ({ value: t, disabled: startInUse(t, others) }))
  const endOptions: Option[] = []
  for (let t = start + STEP; t <= DAY_END; t += STEP) {
    endOptions.push({ value: t, disabled: rangeConflicts(start, t, others) })
  }

  const pickStart = (v: number) => onChange({ start: v, end: fitEnd(v, end, others), open: null })

  return (
    <div
      role="group"
      aria-label={editing.index === null ? 'New time block' : 'Edit time block'}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open === null) onCancel()
        if (e.key === 'Enter' && valid && open === null && (e.target as HTMLElement).tagName !== 'BUTTON') onConfirm()
      }}
      className="animate-fade-in flex h-[42px] items-center gap-[6px] rounded-[10px] bg-[#f3f2f0] px-[6px] py-1"
    >
      <TimeSelect
        label="Start time"
        value={start}
        open={open === 'start'}
        options={startOptions}
        onToggle={() => onChange({ open: open === 'start' ? null : 'start' })}
        onClose={() => onChange({ open: null })}
        onPick={pickStart}
      />
      <span aria-hidden className="font-geist text-[13px] leading-[17px] text-muted">
        –
      </span>
      <TimeSelect
        label="End time"
        value={end}
        open={open === 'end'}
        options={endOptions}
        onToggle={() => onChange({ open: open === 'end' ? null : 'end' })}
        onClose={() => onChange({ open: null })}
        onPick={(v) => onChange({ end: v, open: null })}
      />
      <button
        type="button"
        aria-label={editing.index === null ? 'Add these hours' : 'Save these hours'}
        disabled={!valid}
        onClick={onConfirm}
        className="flex size-7 items-center justify-center rounded-[8px] bg-ink-strong transition-colors hover:bg-[#2c2b33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong disabled:opacity-40"
      >
        <CheckIcon size={14} color="#ffffff" />
      </button>
      <button
        type="button"
        aria-label="Cancel"
        onClick={onCancel}
        className="flex size-7 items-center justify-center rounded-[8px] border border-[#e6e3de] font-geist text-[11px] leading-[14px] font-medium text-muted transition-colors hover:bg-white hover:text-ink-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong"
      >
        ✕
      </button>
    </div>
  )
}
