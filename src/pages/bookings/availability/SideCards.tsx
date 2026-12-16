import { CaretDownIcon, CheckIcon } from '@phosphor-icons/react'
import { useId, useRef, useState } from 'react'
import {
  DEFAULT_RULES,
  RULE_OPTIONS,
  formatDateSpan,
  overrideParts,
  type Override,
  type Rules,
} from './availabilityData'
import { useDismiss } from './useDismiss'

const cardTitle = 'font-geist text-[15px] leading-5 font-semibold text-ink-strong'
const cardText = 'font-geist text-[12px] leading-4 text-muted'

/** Figma "Card / Unavailable days" (360 wide) with its "Override" rows. */
export function UnavailableDaysCard({
  overrides,
  onRemove,
  onAdd,
}: {
  overrides: Override[]
  onRemove: (id: string) => void
  onAdd: () => void
}) {
  return (
    <section
      aria-labelledby="unavailable-title"
      className="flex flex-col gap-3 rounded-[14px] border border-line p-5 max-sm:p-4"
    >
      <h2 id="unavailable-title" className={cardTitle}>
        Unavailable days
      </h2>
      <p className={cardText}>No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>

      {overrides.map((o) => {
        const { month, days } = overrideParts(o)
        return (
          <div key={o.id} className="flex items-center gap-3 rounded-[10px] bg-[#f5f6f9] px-3 py-[10px]">
            <div className="flex w-[44px] shrink-0 flex-col items-center">
              <span className="font-geist text-[10px] leading-[13px] font-semibold whitespace-nowrap text-faint">
                {month}
              </span>
              <span className="font-geist text-[15px] leading-5 font-semibold whitespace-nowrap text-ink-strong">
                {days}
              </span>
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
              <span className="truncate font-geist text-[13px] leading-[17px] font-semibold text-ink-strong">
                {o.title}
              </span>
              <span className="font-geist text-[12px] leading-4 text-muted">Unavailable all day</span>
            </div>
            <button
              type="button"
              onClick={() => onRemove(o.id)}
              aria-label={`Remove ${o.title}, ${formatDateSpan(o.start, o.end)}`}
              className="flex h-4 w-[11px] items-center justify-center rounded-[3px] pointer-coarse:relative pointer-coarse:after:absolute pointer-coarse:after:-inset-3 font-geist text-[12px] leading-4 text-faint transition-colors hover:text-ink-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong"
            >
              ✕
            </button>
          </div>
        )
      })}

      <button
        type="button"
        onClick={onAdd}
        className="flex h-[35px] items-center justify-center rounded-[10px] border border-line bg-white px-[14px] py-2 font-geist text-[13px] leading-[17px] font-semibold text-ink-strong transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong"
      >
        Add unavailable days
      </button>
    </section>
  )
}

/** Figma "Select" in a booking rule (bg #f5f6f9, radius 8) with a small menu. */
function RuleSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (v: string) => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const listId = useId()
  useDismiss(ref, () => setOpen(false), open)

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`${label}: ${value}`}
        onClick={() => setOpen((o) => !o)}
        className={`flex h-[31px] items-center gap-[6px] rounded-[8px] px-[10px] py-[7px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong ${
          open ? 'bg-[#ebeaf0]' : 'bg-[#f5f6f9] hover:bg-[#ebeaf0]'
        }`}
      >
        <span className="font-geist text-[13px] leading-[17px] font-medium whitespace-nowrap text-ink-strong">
          {value}
        </span>
        <CaretDownIcon size={11} color="#353241" className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div
          id={listId}
          role="listbox"
          aria-label={label}
          className="animate-pop-in absolute top-[calc(100%+6px)] right-0 z-20 flex w-[176px] origin-top-right flex-col gap-[2px] rounded-[10px] border border-[#e6e3de] bg-white p-[6px] shadow-[0_8px_24px_rgba(0,0,0,0.14)]"
        >
          {options.map((o) => {
            const selected = o === value
            return (
              <button
                key={o}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(o)
                  setOpen(false)
                }}
                className={`flex h-[31px] w-full items-center rounded-[6px] px-[10px] text-left font-geist text-[13px] leading-[17px] text-ink-strong transition-colors ${
                  selected ? 'bg-[#f3f2f0] font-semibold' : 'hover:bg-[#f7f6f4]'
                }`}
              >
                <span className="flex-1">{o}</span>
                {selected && <CheckIcon size={12} color="#353241" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

const RULES: { key: keyof Rules; label: string }[] = [
  { key: 'gap', label: 'Break between calls' },
  { key: 'notice', label: 'Notice before a booking' },
  { key: 'horizon', label: 'Book up to' },
]

/** Figma "Card / Booking rules" (360 × 257). */
export function BookingRulesCard({ rules, onChange }: { rules: Rules; onChange: (rules: Rules) => void }) {
  const isDefault = RULES.every((r) => rules[r.key] === DEFAULT_RULES[r.key])
  return (
    <section
      aria-labelledby="rules-title"
      className="flex flex-col gap-[14px] rounded-[14px] border border-line p-5 max-sm:p-4"
    >
      <h2 id="rules-title" className={cardTitle}>
        Booking rules
      </h2>
      <p className={cardText}>Recommended settings — most creators keep these.</p>
      {RULES.map((r) => (
        <div key={r.key} className="flex items-center gap-[10px]">
          <span className="min-w-0 flex-1 font-geist text-[13px] leading-[17px] font-medium text-ink">{r.label}</span>
          <RuleSelect
            label={r.label}
            value={rules[r.key]}
            options={RULE_OPTIONS[r.key]}
            onChange={(v) => onChange({ ...rules, [r.key]: v })}
          />
        </div>
      ))}
      <button
        type="button"
        disabled={isDefault}
        onClick={() => onChange({ ...DEFAULT_RULES })}
        className="self-start rounded-[3px] font-geist text-[12px] leading-4 font-semibold text-ink transition-colors enabled:hover:text-ink-strong enabled:hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong disabled:cursor-default"
      >
        Reset to recommended
      </button>
    </section>
  )
}

/** Figma "Card / Barter collaborations" (360 × 189) — only in C5. */
export function BarterCard() {
  return (
    <section
      aria-labelledby="barter-title"
      className="flex flex-col gap-[10px] rounded-[14px] border border-line p-5 max-sm:p-4"
    >
      <h2 id="barter-title" className={cardTitle}>
        Barter collaborations
      </h2>
      <p className={cardText}>
        Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower
        count.
      </p>
      <div className="flex items-center gap-2 max-xl:items-start">
        <span className="size-2 shrink-0 rounded-full bg-ink-strong max-xl:mt-[4.5px]" />
        <span className="font-geist text-[13px] leading-[17px] font-semibold tracking-[-0.15px] whitespace-nowrap text-ink-strong max-xl:whitespace-normal">
          Available to you — under 10,000 Instagram followers
        </span>
      </div>
      <p className={cardText}>
        AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
      </p>
    </section>
  )
}
