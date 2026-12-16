import { ClockIcon, VideoCameraIcon } from '@phosphor-icons/react'
import { Fragment, useEffect, useRef, type ReactNode } from 'react'
import { EmptyState, KindIcon, ListAvatar, SectionHead } from './Bits'
import { btn, iconButton } from './classes'
import { KIND_LABEL, LIVE_CALL_ID, formatUntil, type Layout, type Phase, type UpcomingCall } from './data'

type Props = {
  calls: UpcomingCall[]
  layout: Layout
  phase: Phase
  clockSec: number
  menuFor: string | null
  onDetails: (id: string) => void
  onOpenMenu: (id: string) => void
  onCloseMenu: () => void
  onCancelAll: () => void
  onJoin: (mode: 'lobby' | 'join') => void
}

/** "UPCOMING" block (Figma "Upcoming"). */
export function UpcomingSection({ calls, menuFor, onCloseMenu, onCancelAll, ...rowProps }: Props) {
  return (
    <section aria-labelledby="calls-upcoming" className="flex flex-col gap-3">
      <SectionHead id="calls-upcoming" title="UPCOMING" count={calls.length} />
      <div className="flex flex-col rounded-[14px] border border-line bg-white">
        {calls.length === 0 ? (
          <EmptyState title="No upcoming calls">Accepted requests will show up here.</EmptyState>
        ) : (
          calls.map((call, i) => (
            <Fragment key={call.id}>
              {i > 0 ? <div className="h-px shrink-0 bg-line" /> : null}
              <UpcomingRow
                call={call}
                menuOpen={menuFor === call.id}
                onCloseMenu={onCloseMenu}
                onCancelAll={onCancelAll}
                {...rowProps}
              />
            </Fragment>
          ))
        )}
      </div>
    </section>
  )
}

type RowProps = Omit<Props, 'calls' | 'menuFor'> & { call: UpcomingCall; menuOpen: boolean }

function UpcomingRow({
  call,
  layout,
  phase,
  clockSec,
  menuOpen,
  onDetails,
  onOpenMenu,
  onCloseMenu,
  onCancelAll,
  onJoin,
}: RowProps) {
  const today = call.dayShort === 'TODAY'
  const isLive = call.id === LIVE_CALL_ID

  let trailing: ReactNode
  if (isLive && phase === 'live') {
    trailing = (
      <>
        <span className="flex h-7 shrink-0 items-center gap-[6px] rounded-full bg-[#ffebeb] px-[10px] py-[6px]">
          <span className="size-[6px] animate-pulse rounded-full bg-[#d94848]" aria-hidden />
          <span className="text-[12px] leading-4 font-medium text-[#be2828]">Live</span>
        </span>
        <button type="button" onClick={() => onJoin('join')} className={btn.dangerSm}>
          <VideoCameraIcon size={14} color="#ffffff" aria-hidden />
          Join now
        </button>
      </>
    )
  } else if (isLive && phase === 'join-window') {
    trailing = (
      <>
        <span className="flex h-7 shrink-0 items-center gap-[6px] rounded-full bg-[#eafaf0] px-[10px] py-[6px]">
          <ClockIcon size={12} color="#2e9260" aria-hidden />
          <span className="text-[12px] leading-4 font-medium whitespace-nowrap text-[#2e9260]">
            Starts in {formatUntil(clockSec)}
          </span>
        </span>
        <button type="button" onClick={() => onJoin('lobby')} className={btn.primarySm}>
          <VideoCameraIcon size={14} color="#ffffff" aria-hidden />
          Join
        </button>
      </>
    )
  } else if (isLive) {
    trailing = (
      <span className="flex h-7 shrink-0 items-center gap-[6px] rounded-full bg-white px-[10px] py-[6px] max-sm:px-0">
        <ClockIcon size={12} color="#353241" aria-hidden />
        <span className="text-[12px] leading-4 font-medium whitespace-nowrap text-ink">
          Starts in {formatUntil(clockSec)}
        </span>
      </span>
    )
  } else {
    trailing = (
      <button
        type="button"
        onClick={() => onDetails(call.id)}
        aria-haspopup="dialog"
        aria-label={`Details of call with ${call.name}`}
        className={btn.secondarySm}
      >
        Details
      </button>
    )
  }

  return (
    <div className="flex h-[86px] items-center gap-4 px-5 py-4 max-xl:h-auto max-xl:min-h-[86px] max-sm:flex-wrap max-sm:gap-x-3 max-sm:gap-y-3 max-sm:px-4">
      {/* Date tile */}
      <div
        className={`flex h-[54px] shrink-0 flex-col items-center gap-[2px] rounded-[10px] py-2 ${
          today ? 'bg-ink-strong' : 'bg-[#f5f6f9]'
        }`}
        style={{ width: layout.dateWidth }}
      >
        <span
          className={`text-[10px] leading-[13px] font-semibold tracking-[0.5px] ${today ? 'text-[#c8c7d0]' : 'text-faint'}`}
        >
          {call.dayShort}
        </span>
        <span className={`text-[18px] leading-[23px] font-semibold ${today ? 'text-white' : 'text-ink-strong'}`}>
          {call.dayNum}
        </span>
      </div>

      {/* Who */}
      <div className="flex min-w-0 flex-1 items-start gap-2">
        <ListAvatar photo={layout.photoAvatars} person={call.person} initial={call.initial} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="text-[14px] leading-[18px] font-semibold text-ink-strong">{call.name}</p>
          <div className="flex items-center gap-2 max-xl:items-start">
            <KindIcon kind={call.kind} size={13} className="max-xl:mt-[2px]" />
            <p className="truncate text-[13px] leading-[17px] text-muted max-xl:whitespace-normal">
              {call.timeRange} · {KIND_LABEL[call.kind]} · {call.minutes} min · {call.price}
            </p>
          </div>
        </div>
      </div>

      {/* Desktop: plain flex children of the row. Phones: their own line under the name. */}
      <div
        className={`contents max-sm:order-last max-sm:flex max-sm:basis-full max-sm:items-center max-sm:gap-2 ${
          layout.dateWidth === 54 ? 'max-sm:pl-[66px]' : 'max-sm:pl-[68px]'
        }`}
      >
        {trailing}
      </div>

      <MoreButton call={call} open={menuOpen} onOpen={onOpenMenu} onClose={onCloseMenu} onCancelAll={onCancelAll} />
    </div>
  )
}

type MoreProps = {
  call: UpcomingCall
  open: boolean
  onOpen: (id: string) => void
  onClose: () => void
  onCancelAll: () => void
}

/** "⋯" button + red "Cancel all upcoming calls" menu (Figma C49 "Menu / More"). */
function MoreButton({ call, open, onOpen, onClose, onCancelAll }: MoreProps) {
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) onClose()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <div ref={wrapRef} className="relative shrink-0">
      <button
        type="button"
        aria-label={`More options for call with ${call.name}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => (open ? onClose() : onOpen(call.id))}
        className={`${iconButton} size-[34px] text-[16px] leading-[21px] font-bold text-ink ${open ? 'bg-[#f5f6f9]' : ''}`}
      >
        ⋯
      </button>
      {open ? (
        <div
          role="menu"
          aria-label="Call options"
          className="animate-pop-in absolute top-full right-0 z-20 mt-1 flex w-[200px] flex-col gap-[2px] rounded-[12px] border border-line bg-[#e5484d] p-[6px]"
        >
          <button
            type="button"
            role="menuitem"
            onClick={onCancelAll}
            className="flex h-[35px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-[8px] px-[10px] py-[9px] text-[13px] leading-[17px] font-medium whitespace-nowrap text-white transition-colors hover:bg-black/10 focus-visible:bg-black/10 focus-visible:outline-none"
          >
            Cancel all upcoming calls
          </button>
        </div>
      ) : null}
    </div>
  )
}
