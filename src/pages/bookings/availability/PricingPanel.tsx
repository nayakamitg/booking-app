import { HandshakeIcon, PhoneIcon, ShieldIcon, VideoCameraIcon, type Icon } from '@phosphor-icons/react'
import { Fragment, useId } from 'react'
import type { Pricing } from './availabilityData'

const CALL_TYPES: { key: keyof Pricing; name: string; length: string; Icon: Icon }[] = [
  { key: 'video', name: 'Video call', length: '30 min', Icon: VideoCameraIcon },
  { key: 'voice', name: 'Voice call', length: '15 min', Icon: PhoneIcon },
]

const MAX_PRICE = 999_999

function PriceRow({
  name,
  length,
  Icon,
  value,
  onChange,
}: {
  name: string
  length: string
  Icon: Icon
  value: number
  onChange: (v: number) => void
}) {
  const inputId = useId()
  return (
    <div className="flex items-center gap-4 py-3 max-sm:gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#f5f6f9]">
        <Icon size={16} color="#353241" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
        <label htmlFor={inputId} className="font-geist text-[14px] leading-[18px] font-semibold text-ink-strong">
          {name}
        </label>
        <span className="font-geist text-[12px] leading-4 text-muted">{length} · Fans pay when you approve</span>
      </div>
      <div className="flex h-[33px] items-center gap-1 rounded-[8px] border border-[#d8d5cf] bg-white px-3 transition-colors focus-within:border-ink-strong hover:border-[#a09fa8]">
        <span className="font-geist text-[13px] leading-[17px] font-medium text-muted">₹</span>
        <input
          id={inputId}
          inputMode="numeric"
          value={value ? value.toLocaleString('en-IN') : ''}
          placeholder="0"
          onChange={(e) => onChange(Math.min(MAX_PRICE, Number(e.target.value.replace(/\D/g, '')) || 0))}
          className="w-[64px] bg-transparent text-right font-geist text-[13px] leading-[17px] font-medium text-ink-strong outline-none"
        />
      </div>
    </div>
  )
}

/** Pricing tab — not drawn in Figma; built from the call prices used across the Calls frames (₹1,500 video, ₹800 voice). */
export function PricingPanel({ pricing, onChange }: { pricing: Pricing; onChange: (p: Pricing) => void }) {
  return (
    <div
      id="panel-pricing"
      role="tabpanel"
      aria-labelledby="tab-pricing"
      className="flex items-start gap-6 max-xl:flex-col max-xl:items-stretch max-sm:gap-4"
    >
      <section
        aria-labelledby="prices-title"
        className="flex min-w-0 flex-1 flex-col gap-[18px] rounded-[14px] border border-line p-6 max-sm:gap-4 max-sm:p-4"
      >
        <div className="flex flex-col gap-1">
          <h2 id="prices-title" className="font-geist text-[16px] leading-[21px] font-semibold text-ink-strong">
            Call prices
          </h2>
          <p className="font-geist text-[13px] leading-[18px] text-muted">
            What fans pay to book a call with you. New prices only apply to new bookings — calls already booked keep
            their price.
          </p>
        </div>
        <div className="flex flex-col">
          {CALL_TYPES.map((c, i) => (
            <Fragment key={c.key}>
              {i > 0 && <div className="h-px bg-line" />}
              <PriceRow
                name={c.name}
                length={c.length}
                Icon={c.Icon}
                value={pricing[c.key]}
                onChange={(v) => onChange({ ...pricing, [c.key]: v })}
              />
            </Fragment>
          ))}
        </div>
        <div className="flex items-start gap-[10px] rounded-[10px] bg-[#f5f6f9] px-[14px] py-3">
          <ShieldIcon size={14} color="#353241" className="shrink-0" />
          <p className="font-geist text-[12px] leading-[18px] text-ink">
            Fans are only charged when you approve their request. If you decline or cancel, they’re refunded
            automatically.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="brand-calls-title"
        className="flex w-[360px] shrink-0 flex-col gap-[10px] rounded-[14px] border border-line p-5 max-xl:w-full max-sm:p-4"
      >
        <div className="flex items-center gap-2">
          <HandshakeIcon size={16} color="#353241" />
          <h2 id="brand-calls-title" className="font-geist text-[15px] leading-5 font-semibold text-ink-strong">
            Brand calls
          </h2>
        </div>
        <p className="font-geist text-[12px] leading-4 text-muted">
          Brands book calls to talk collabs. They don’t pay to book — you agree on the deal during the call.
        </p>
        <div className="flex items-center gap-2">
          <span className="size-2 shrink-0 rounded-full bg-ink-strong" />
          <span className="font-geist text-[13px] leading-[17px] font-semibold text-ink-strong">Free for brands</span>
        </div>
      </section>
    </div>
  )
}
