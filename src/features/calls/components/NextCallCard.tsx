import type { UpcomingCall } from '@/features/calls/types'
import { type Phase, formatStarted, formatUntil } from '@/features/calls/utils/callTime'
import { KIND_LABEL } from '@/features/calls/constants'
import type { ReactNode } from 'react'
import { LIVE_CALL_OPENS_AT } from '@/features/calls/data/mockCalls'
import { LetterAvatar } from './Bits'

type NextProps = {
  call: UpcomingCall
  phase: Phase
  clockSec: number
  onJoin: (mode: 'lobby' | 'join') => void
  className?: string
}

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
