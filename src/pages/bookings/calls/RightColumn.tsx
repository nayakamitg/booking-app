import {
  ArrowUpRightIcon,
  BellIcon,
  CalendarIcon,
  CaretRightIcon,
  CheckIcon,
  LinkSimpleIcon,
  SparkleIcon,
  WalletIcon,
  type Icon,
} from '@phosphor-icons/react'
import { useEffect, useState, type ReactNode } from 'react'
import { LetterAvatar } from './Bits'
import { btn, textLink } from './classes'
import {
  BRAND_CALLS_THIS_WEEK,
  BRAND_REQUESTS,
  KIND_LABEL,
  LIVE_CALL_OPENS_AT,
  formatStarted,
  formatUntil,
  pad2,
  type Layout,
  type Phase,
  type UpcomingCall,
} from './data'

type Props = {
  layout: Layout
  phase: Phase
  clockSec: number
  nextCall: UpcomingCall | null
  requestCount: number
  upcomingCount: number
  onJoin: (mode: 'lobby' | 'join') => void
}

/**
 * Figma "Right Column" (340 wide). Below 1280px it drops under the lists and its
 * cards flow into a responsive grid (2 columns on tablets, 1 on phones); the
 * "Next call" card is rendered above the lists instead (see CallsScreen).
 */
export function RightColumn({ layout, phase, clockSec, nextCall, requestCount, upcomingCount, onJoin }: Props) {
  return (
    <aside
      aria-label="Summary"
      className="flex w-[340px] shrink-0 flex-col gap-4 max-xl:grid max-xl:w-full max-xl:grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] max-xl:items-start"
    >
      {layout.rightStats ? (
        <StatCards
          requestCount={requestCount}
          upcomingCount={upcomingCount}
          nextLabel={nextCall ? `Next: Today, ${nextCall.startTime}` : 'Nothing booked yet'}
        />
      ) : null}
      {nextCall ? (
        <NextCallCard call={nextCall} phase={phase} clockSec={clockSec} onJoin={onJoin} className="max-xl:hidden" />
      ) : null}
      <AiBanner className={layout.linkCard ? '' : 'max-xl:col-span-full'} />
      {layout.linkCard ? <BookingLinkCard /> : null}
    </aside>
  )
}

type NextProps = {
  call: UpcomingCall
  phase: Phase
  clockSec: number
  onJoin: (mode: 'lobby' | 'join') => void
  className?: string
}

/** Dark "Next call" card (Figma "Next Call Card", 340 × 191). */
export function NextCallCard({ call, phase, clockSec, onJoin, className = '' }: NextProps) {
  const live = phase === 'live'
  const meta = `Today · ${call.startTime} · ${KIND_LABEL[call.kind]} · ${call.minutes} min`

  let action: ReactNode
  if (phase === 'scheduled') {
    action = (
      <button
        type="button"
        aria-disabled
        className="flex h-[33px] w-full cursor-default items-center justify-center rounded-[10px] bg-[#2e2d34] px-[14px] py-2 text-[13px] leading-[17px] font-semibold text-[#c8c7d0]"
      >
        Opens at {LIVE_CALL_OPENS_AT}
      </button>
    )
  } else if (phase === 'join-window') {
    action = (
      <button
        type="button"
        onClick={() => onJoin('lobby')}
        className="flex h-[33px] w-full cursor-pointer items-center justify-center rounded-[10px] bg-white px-[14px] py-2 text-[13px] leading-[17px] font-semibold text-ink-strong transition-colors hover:bg-line-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Join call
      </button>
    )
  } else {
    action = (
      <button
        type="button"
        onClick={() => onJoin('join')}
        className="flex h-[33px] w-full cursor-pointer items-center justify-center rounded-[10px] bg-[#d94848] px-[14px] py-2 text-[13px] leading-[17px] font-semibold text-white transition-colors hover:bg-[#c73d3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Join now
      </button>
    )
  }

  const hint =
    phase === 'scheduled'
      ? 'You can join 10 minutes before the call.'
      : phase === 'join-window'
        ? `Check your camera and mic in the lobby before ${call.first} joins.`
        : `${call.first} is waiting for you.`

  return (
    <section
      aria-label="Next call"
      className={`flex flex-col gap-[14px] rounded-[14px] bg-ink-strong p-5 ${className}`}
    >
      <div className="flex h-[22px] items-center gap-2">
        <span className="flex h-[22px] items-center rounded-full bg-[#2e2d34] px-[10px] py-1 text-[11px] leading-[14px] font-medium whitespace-nowrap text-[#c8c7d0]">
          {live ? 'Live now' : 'Next call'}
        </span>
        <span className="min-w-0 flex-1" />
        <span className="text-[12px] leading-4 font-medium whitespace-nowrap text-[#c8c7d0]">
          {live ? formatStarted(clockSec) : `in ${formatUntil(clockSec)}`}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <LetterAvatar letter={call.initial} size={40} fontSize={15} lineHeight={20} dark />
        <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <p className="text-[15px] leading-5 font-semibold text-white">{call.name}</p>
          <p className="text-[12px] leading-4 text-[#c8c7d0]">{meta}</p>
        </div>
      </div>
      {action}
      <p className="text-[11px] leading-[14px] text-faint">{hint}</p>
    </section>
  )
}

/** "Your AI agent spoke with 2 brands …" banner (Figma "AI Banner"). */
function AiBanner({ className }: { className: string }) {
  return (
    <div className={`flex items-center gap-3 rounded-[12px] border border-line bg-white px-4 py-3 ${className}`}>
      <SparkleIcon size={16} color="#353241" className="shrink-0" aria-hidden />
      <p className="min-w-0 flex-1 text-[13px] leading-[17px] font-medium text-ink-strong">
        Your AI agent spoke with 2 brands — Zomato and Lenskart
      </p>
      <button type="button" className={`${textLink} text-[13px] leading-[17px] font-semibold text-ink-strong`}>
        View all
        <CaretRightIcon size={12} color="#353241" aria-hidden />
      </button>
    </div>
  )
}

type StatCardsProps = { requestCount: number; upcomingCount: number; nextLabel: string }

/** Needs-response / upcoming / earned cards (Figma "Stats", C23 & C32). */
function StatCards({ requestCount, upcomingCount, nextLabel }: StatCardsProps) {
  return (
    <div className="flex flex-col gap-4 max-xl:col-span-full max-xl:grid max-xl:grid-cols-3 max-sm:grid-cols-2 max-sm:gap-3">
      <div className="flex gap-4 max-xl:contents">
        <SmallStat
          icon={BellIcon}
          label="Needs your response"
          value={pad2(requestCount + BRAND_REQUESTS)}
          sub={`${requestCount} from fans · ${BRAND_REQUESTS} from brands`}
        />
        <SmallStat
          icon={CalendarIcon}
          label="Upcoming this week"
          value={pad2(upcomingCount + BRAND_CALLS_THIS_WEEK)}
          sub={nextLabel}
        />
      </div>
      <div className="flex flex-col gap-2 rounded-[14px] border border-line p-5 max-xl:justify-center max-sm:col-span-full">
        <div className="flex items-center gap-2">
          <WalletIcon size={16} color="#353241" className="shrink-0" aria-hidden />
          <p className="text-[13px] leading-[17px] font-medium text-muted">Earned from calls · Oct</p>
        </div>
        <p className="text-[24px] leading-[31px] font-semibold text-ink-strong">₹24,300</p>
        <p className="text-[12px] leading-4 text-faint">+18% vs September</p>
      </div>
    </div>
  )
}

function SmallStat({ icon: IconCmp, label, value, sub }: { icon: Icon; label: string; value: string; sub: string }) {
  return (
    <div className="flex h-[139px] min-w-0 flex-1 flex-col gap-2 rounded-[14px] border border-line p-3 max-xl:h-auto max-xl:min-h-[139px]">
      <div className="flex items-center gap-2">
        <IconCmp size={16} color="#353241" className="shrink-0" aria-hidden />
        <p className="min-w-0 flex-1 text-[13px] leading-[17px] font-medium text-muted">{label}</p>
      </div>
      <p className="text-[24px] leading-[31px] font-semibold text-ink-strong">{value}</p>
      <p className="text-[12px] leading-4 text-faint">{sub}</p>
    </div>
  )
}

const LINK = 'creator.link/aisha'

/** "Your booking link" card (Figma C36 "Booking Link Card"). */
function BookingLinkCard() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(t)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${LINK}`)
    } catch {
      /* clipboard can be blocked; still confirm */
    }
    setCopied(true)
  }

  return (
    <section aria-label="Your booking link" className="flex flex-col gap-3 rounded-[14px] border border-line p-5">
      <h3 className="text-[14px] leading-[18px] font-semibold text-ink-strong">Your booking link</h3>
      <p className="text-[12px] leading-[17px] text-muted">
        One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and tell us
        who they are when booking.
      </p>
      <div className="flex items-center gap-2 rounded-[10px] bg-[#f5f6f9] py-[6px] pr-[6px] pl-3">
        <LinkSimpleIcon size={14} color="#353241" className="shrink-0" aria-hidden />
        <span className="min-w-0 flex-1 truncate text-[13px] leading-[17px] font-medium text-ink-strong">{LINK}</span>
        <button type="button" onClick={copy} className={`${btn.secondarySm} min-w-[63px]`}>
          {copied ? (
            <>
              <CheckIcon size={12} weight="bold" aria-hidden /> Copied
            </>
          ) : (
            'Copy'
          )}
        </button>
      </div>
      <a
        href="/onboarding/website"
        target="_blank"
        rel="noreferrer"
        className={`${textLink} w-fit text-[12px] leading-4 font-medium text-ink`}
      >
        <ArrowUpRightIcon size={12} color="#353241" aria-hidden />
        Preview booking page
      </a>
    </section>
  )
}
