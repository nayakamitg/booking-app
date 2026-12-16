import { ArrowLeftIcon, CalendarIcon, CaretDownIcon, CurrencyCircleDollarIcon, GlobeIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import type { Tab } from './availabilityData'

export type SaveButtonState = 'disabled' | 'enabled' | 'saving'

/** "← Bookings" (Figma "Back", 77 × 17). */
export function BackLink() {
  return (
    <Link
      to="/bookings"
      className="group flex items-center gap-[6px] self-start rounded-[4px] font-geist text-[13px] leading-[17px] font-medium text-muted transition-colors hover:text-ink-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong"
    >
      <ArrowLeftIcon size={14} color="#353241" className="transition-transform group-hover:-translate-x-0.5" />
      Bookings
    </Link>
  )
}

/** Primary header button: "Save availability" — disabled (C5), enabled (C25), "Saving…" (C40). */
export function SaveButton({
  state,
  label,
  onClick,
  className = '',
}: {
  state: SaveButtonState
  label: string
  onClick: () => void
  className?: string
}) {
  const look =
    state === 'saving'
      ? 'bg-ink text-white cursor-progress'
      : state === 'enabled'
        ? 'bg-ink-strong text-white hover:bg-[#2c2b33] active:bg-ink-strong'
        : 'bg-[#eceae7] text-[#a09fa8]'
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={state === 'disabled'}
      aria-disabled={state === 'saving' || undefined}
      aria-live="polite"
      className={`flex h-10 shrink-0 items-center justify-center rounded-[10px] px-[18px] py-[11px] font-geist text-[14px] leading-[18px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong ${look} ${className}`}
    >
      {state === 'saving' ? 'Saving…' : label}
    </button>
  )
}

/** Figma "Header": title block (fills) · Timezone · Save. Phones: title on its own line, then Timezone + Save. */
export function PageHeader({
  title,
  saveState,
  saveLabel,
  onSave,
}: {
  title: string
  saveState: SaveButtonState
  saveLabel: string
  onSave: () => void
}) {
  return (
    <div className="flex items-center gap-3 max-sm:flex-wrap max-sm:gap-y-4">
      <div className="flex min-w-0 flex-1 flex-col gap-[6px] max-sm:basis-full">
        <h1 className="font-geist text-[24px] leading-[31px] font-semibold text-ink-strong">{title}</h1>
        <p className="font-geist text-[14px] leading-[18px] text-muted">
          Set when people can book you, and what your calls cost.
        </p>
      </div>
      <button
        type="button"
        aria-label="Time zone: Asia/Kolkata (IST)"
        className="flex h-[39px] shrink-0 items-center gap-2 rounded-[10px] border border-line bg-white px-[14px] py-[10px] transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong"
      >
        <GlobeIcon size={14} color="#353241" />
        <span className="font-geist text-[13px] leading-[17px] font-medium whitespace-nowrap text-ink">
          Asia/Kolkata (IST)
        </span>
        <CaretDownIcon size={12} color="#353241" />
      </button>
      <SaveButton state={saveState} label={saveLabel} onClick={onSave} className="max-sm:flex-1" />
    </div>
  )
}

const TABS: { id: Tab; label: string; Icon: typeof CalendarIcon }[] = [
  { id: 'availability', label: 'Availability', Icon: CalendarIcon },
  { id: 'pricing', label: 'Pricing', Icon: CurrencyCircleDollarIcon },
]

/** Figma "Tabs" (253 × 46) — only in the tabbed frames (C27, C41, C42). */
export function PageTabs({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <div
      role="tablist"
      aria-label="Availability and pricing"
      className="flex gap-1 self-start rounded-[12px] border border-line bg-white p-1 max-sm:self-stretch"
    >
      {TABS.map(({ id, label, Icon }) => {
        const active = id === tab
        return (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={active}
            aria-controls={`panel-${id}`}
            onClick={() => onChange(id)}
            className={`flex h-9 items-center gap-2 rounded-[9px] px-[18px] py-[9px] max-sm:flex-1 max-sm:justify-center max-sm:px-3 font-geist text-[14px] leading-[18px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink-strong ${
              active
                ? 'bg-ink-strong font-semibold text-white'
                : 'font-medium text-muted hover:bg-[#f5f6f9] hover:text-ink'
            }`}
          >
            <Icon size={15} color={active ? '#ffffff' : '#5f5f69'} />
            {label}
          </button>
        )
      })}
    </div>
  )
}
