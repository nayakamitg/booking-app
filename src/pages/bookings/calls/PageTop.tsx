import { BroadcastIcon, CalendarIcon, CaretRightIcon, HandshakeIcon, TrendUpIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { btn, textLink } from './classes'
import { AVAILABILITY_URL, type Layout } from './data'

/** Figma "Header": title block + "Manage availability & Pricing" (+ "Schedule a brand call"). */
export function PageHeader({ brandButton }: { brandButton: boolean }) {
  return (
    <header className="flex items-center gap-3 max-xl:flex-wrap max-xl:gap-y-4">
      <div className="flex min-w-0 flex-1 flex-col gap-[6px] max-xl:basis-[460px]">
        <h1 className="text-[24px] leading-[31px] font-semibold text-ink-strong">Bookings</h1>
        <p className="text-[14px] leading-[18px] text-muted">
          Manage 1:1 call requests from fans and brands, and your upcoming calls.
        </p>
      </div>
      {/* Buttons are grouped so they wrap together; on phones each fills the row. */}
      <div className="flex items-center gap-3 max-sm:w-full max-sm:flex-wrap">
        <Link to={AVAILABILITY_URL} className={`${btn.secondaryMd} max-sm:flex-1`}>
          <CalendarIcon size={16} color="#353241" aria-hidden />
          Manage availability &amp; Pricing
        </Link>
        {brandButton ? (
          <button type="button" className={`${btn.primaryMd} max-sm:flex-1`}>
            <HandshakeIcon size={16} color="#ffffff" aria-hidden />
            Schedule a brand call
          </button>
        ) : null}
      </div>
    </header>
  )
}

const STATS = ['Total live streams', 'Total video calls', 'Total audio calls', 'Total bookings']

/** Four "Total …" cards with the hairline under them (Figma D18, 1093 × 158). */
export function StatsStrip() {
  return (
    <section aria-label="Overview" className="relative h-[158px] pr-[7px] max-xl:h-auto max-xl:pr-0 max-xl:pb-6">
      <div className="grid grid-cols-4 gap-6 max-xl:grid-cols-2 max-xl:gap-4 max-sm:gap-3">
        {STATS.map((label) => (
          <div
            key={label}
            className="flex h-[134px] min-w-0 flex-col gap-5 rounded-[7px] border border-[#ededed] bg-white px-[10px] pt-[10px] max-xl:h-auto max-xl:pb-4 max-sm:gap-3"
          >
            <div className="flex h-16 items-start gap-[5px] rounded-[4px] bg-[#f5f5f5] p-[6px] max-sm:h-auto">
              <span className="flex size-[19px] shrink-0 items-center justify-center rounded-[4px] bg-[#e5deeb]">
                <BroadcastIcon size={15} color="#343330" aria-hidden />
              </span>
              <div className="flex min-w-0 flex-col gap-[3px]">
                <p className="text-[15px] leading-[21px] whitespace-nowrap text-[#757575] max-sm:text-[13px] max-sm:leading-[18px] max-sm:whitespace-normal">
                  {label}
                </p>
                <p className="h-5 text-[18px] leading-5 font-semibold text-black">1,000</p>
              </div>
            </div>
            <div className="flex items-center gap-1 max-sm:items-start">
              <span className="flex size-[21px] shrink-0 items-center justify-center rounded-[2px] max-sm:size-[18px]">
                <TrendUpIcon size={17} color="#343330" aria-hidden />
              </span>
              <p className="text-[16px] leading-[22px] whitespace-nowrap text-[#929292] max-sm:text-[13px] max-sm:leading-[18px] max-sm:whitespace-normal">
                <span className="font-medium text-[#339933]">+12</span>
                <span className="text-[#339933]"> </span>
                from last week
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute right-[7px] bottom-0 left-0 h-px bg-[#ededed] max-xl:right-0" />
    </section>
  )
}

type ToggleRowProps = {
  variant: Layout['toggle']
  audience: 'fans' | 'brands'
  onAudience: (a: 'fans' | 'brands') => void
}

/** Row above the lists: optional Brands/Fans switch + "Past calls ›". */
export function ToggleRow({ variant, audience, onAudience }: ToggleRowProps) {
  const big = variant === 'past14'
  const past = (
    <button
      type="button"
      className={`${textLink} font-medium text-ink ${big ? 'text-[14px] leading-[18px]' : 'text-[13px] leading-[17px]'}`}
    >
      Past calls
      <CaretRightIcon size={12} color="#353241" aria-hidden />
    </button>
  )

  if (variant !== 'audience') {
    return <div className={`flex items-center justify-end ${big ? 'h-[18px]' : 'h-[17px]'}`}>{past}</div>
  }

  return (
    <div className="flex h-11 items-center gap-3">
      <div
        role="tablist"
        aria-label="Who is booking"
        className="flex gap-1 rounded-[12px] border border-line bg-white p-1"
      >
        {(['brands', 'fans'] as const).map((key) => {
          const active = audience === key
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onAudience(key)}
              className={`flex h-[34px] cursor-pointer items-center rounded-[9px] px-[18px] py-2 text-[14px] leading-[18px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink-strong ${
                active ? 'bg-ink-strong font-semibold text-white' : 'font-medium text-muted hover:bg-[#f5f6f9]'
              }`}
            >
              {key === 'fans' ? 'Fans' : 'Brands'}
            </button>
          )
        })}
      </div>
      <span className="flex-1" />
      {past}
    </div>
  )
}
