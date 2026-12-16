import { CheckIcon, VideoCameraIcon } from '@phosphor-icons/react'
import { createPortal } from 'react-dom'
import { LetterAvatar } from './Bits'
import type { NotificationKind, ToastData } from './callsState'
import { btn, iconButton } from './classes'
import { KIND_LABEL, minutesUntil, type UpcomingCall } from './data'

type ToastProps = { toast: ToastData; onUndo: () => void }

/** Bottom-centre nudge (Figma C32 "Toast": #1a9e58, radius 12, 0 8 24 rgba(0,0,0,.25)). */
export function Toast({ toast, onUndo }: ToastProps) {
  const success = toast.tone === 'success'
  return createPortal(
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-8 left-1/2 z-[60] flex -translate-x-1/2 justify-center max-sm:bottom-4 max-sm:w-[calc(100%-32px)]"
    >
      <div
        key={toast.id}
        className={`animate-pop-in pointer-events-auto flex items-center gap-3 rounded-[12px] px-4 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.25)] max-sm:w-full ${
          success ? 'bg-[#1a9e58]' : 'bg-ink-strong'
        }`}
      >
        {success ? (
          <CheckIcon size={16} color="#ffffff" className="shrink-0" aria-hidden />
        ) : (
          <VideoCameraIcon size={16} color="#ffffff" className="shrink-0" aria-hidden />
        )}
        <span className="text-[13px] leading-[17px] font-medium whitespace-nowrap text-white max-sm:min-w-0 max-sm:flex-1 max-sm:whitespace-normal">
          {toast.text}
        </span>
        {toast.undo ? (
          <button
            type="button"
            onClick={onUndo}
            className="shrink-0 cursor-pointer rounded-[4px] text-[13px] leading-[17px] font-bold text-white underline underline-offset-2 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-sm:-my-2 max-sm:py-2"
          >
            Undo
          </button>
        ) : null}
      </div>
    </div>,
    document.body,
  )
}

type NotificationProps = {
  kind: NotificationKind
  call: UpcomingCall
  clockSec: number
  onClose: () => void
  onRemind: () => void
  onJoin: (mode: 'lobby' | 'join') => void
}

/**
 * Top-right call alert shown on any dashboard page
 * (Figma C51 / C51b "Call notification (top-right)", 360 wide).
 */
export function CallNotification({ kind, call, clockSec, onClose, onRemind, onJoin }: NotificationProps) {
  const live = kind === 'started'
  const meta = `${call.name} · ${KIND_LABEL[call.kind]} · ${call.minutes} min`

  return createPortal(
    <section
      key={kind}
      role="alert"
      aria-label={live ? 'Your call has started' : 'Upcoming call'}
      className="animate-slide-in-top fixed top-6 right-6 z-[60] flex w-[360px] flex-col gap-3 rounded-[16px] border border-line bg-white p-4 shadow-[0_12px_32px_rgba(0,0,0,0.18)] max-lg:top-[72px] max-sm:right-4 max-sm:left-4 max-sm:w-auto"
    >
      <div className="flex items-start gap-3">
        <LetterAvatar letter={call.initial} size={40} fontSize={15} lineHeight={20} />
        <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <div className="flex items-center gap-[6px]">
            {live ? <span className="size-2 shrink-0 animate-pulse rounded-full bg-[#d94848]" aria-hidden /> : null}
            <p
              className={`text-[11px] leading-[14px] font-semibold tracking-[0.4px] ${
                live ? 'text-[#be2828]' : 'text-muted'
              }`}
            >
              {live ? 'LIVE NOW' : `STARTS IN ${minutesUntil(clockSec)} MIN`}
            </p>
          </div>
          <p className="text-[15px] leading-5 font-semibold text-ink-strong">
            {live ? `${call.first} is waiting — your call has started` : `Your call with ${call.first} is coming up`}
          </p>
          <p className="text-[12px] leading-4 text-muted">{meta}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className={`${iconButton} -m-1 h-[25px] w-5 text-[13px] leading-[17px] font-medium text-faint hover:text-ink max-sm:-m-[10px] max-sm:h-[37px] max-sm:w-8`}
        >
          ✕
        </button>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={live ? onClose : onRemind}
          className={`${btn.secondarySm} w-[160px] max-sm:w-auto max-sm:min-w-0 max-sm:flex-1 max-sm:px-[10px]`}
        >
          {live ? 'Dismiss' : 'Remind me in 5 min'}
        </button>
        <button
          type="button"
          onClick={() => onJoin(live ? 'join' : 'lobby')}
          className={`${live ? btn.dangerSm : btn.primarySm} w-[158px] max-sm:w-auto max-sm:min-w-0 max-sm:flex-1 max-sm:px-[10px]`}
        >
          <VideoCameraIcon size={14} color="#ffffff" aria-hidden />
          {live ? 'Join now' : 'Open lobby'}
        </button>
      </div>
    </section>,
    document.body,
  )
}
