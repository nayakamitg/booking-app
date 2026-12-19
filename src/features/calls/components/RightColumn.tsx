import type { Layout } from '@/features/calls/data/screenStates'
import type { Phase } from '@/features/calls/utils/callTime'
import type { UpcomingCall } from '@/features/calls/types'
import { StatCards } from './StatCards'
import { NextCallCard } from './NextCallCard'
import { BookingLinkCard } from './BookingLinkCard'
import { SparkleIcon, CaretRightIcon } from '@phosphor-icons/react'
import { textLink } from './buttonStyles'

type Props = {
  layout: Layout
  phase: Phase
  clockSec: number
  nextCall: UpcomingCall | null
  requestCount: number
  upcomingCount: number
  onJoin: (mode: 'lobby' | 'join') => void
}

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
