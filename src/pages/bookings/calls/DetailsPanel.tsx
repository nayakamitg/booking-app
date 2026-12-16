import { CalendarIcon, WalletIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { KindIcon, LetterAvatar } from './Bits'
import { btn, iconButton } from './classes'
import { KIND_LABEL, type FanRequest, type UpcomingCall } from './data'
import { RespondChip } from './RequestsSection'
import { SidePanel } from './SidePanel'

type Props =
  | { kind: 'request'; request: FanRequest; onClose: () => void; onDecline: () => void; onAccept: () => void }
  | { kind: 'upcoming'; call: UpcomingCall; onClose: () => void }

/** Side panel opened from "View details" (Figma C23) — also reused for upcoming calls. */
export function DetailsPanel(props: Props) {
  const subject = props.kind === 'request' ? props.request : props.call
  const kind = KIND_LABEL[subject.kind]

  return (
    <SidePanel onClose={props.onClose} labelledBy="calls-panel-title">
      <div className="flex min-h-full flex-col gap-5 p-7 max-sm:p-5">
        {/* Head */}
        <div className="flex items-start gap-[14px]">
          <LetterAvatar letter={subject.initial} size={52} fontSize={20} lineHeight={26} />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h2 id="calls-panel-title" className="text-[19px] leading-[25px] font-semibold text-ink-strong">
              {subject.name}
            </h2>
            <p className="text-[13px] leading-[17px] text-muted">
              {props.kind === 'request'
                ? `${props.request.handle} · Fan since ${props.request.fanSince}`
                : `Confirmed call · ${props.call.dateLabel}`}
            </p>
            <div className="flex flex-wrap gap-[6px]">
              <span className="flex h-[22px] items-center rounded-full bg-[#f5f6f9] px-[10px] py-1 text-[11px] leading-[14px] font-medium text-ink">
                {props.kind === 'request' ? props.request.history : 'Confirmed'}
              </span>
              {props.kind === 'request' ? <RespondChip respondIn={props.request.respondIn} /> : null}
            </div>
          </div>
          <button
            type="button"
            onClick={props.onClose}
            aria-label="Close details"
            className={`${iconButton} -m-1 h-[29px] w-[22px] text-[16px] leading-[21px] text-muted hover:text-ink-strong max-sm:-m-[10px] max-sm:h-[41px] max-sm:w-[34px]`}
          >
            ✕
          </button>
        </div>

        <div className="h-px shrink-0 bg-line" />

        {/* Details */}
        <div className="flex flex-col gap-[14px]">
          <DetailRow icon={<KindIcon kind={subject.kind} size={15} />} label="Call">
            {kind} call · {subject.minutes} min
          </DetailRow>
          <DetailRow
            icon={<CalendarIcon size={15} color="#353241" aria-hidden />}
            label="When"
            note={
              props.kind === 'request' && props.request.conflict
                ? '1 other request for this time — the first one you accept gets the slot'
                : undefined
            }
          >
            {subject.dateLabel} · {subject.timeRange} IST
          </DetailRow>
          <DetailRow
            icon={<WalletIcon size={15} color="#353241" aria-hidden />}
            label="Payment"
            note={
              props.kind === 'request'
                ? `Held safely until you accept. Refunded to ${props.request.first} automatically if you decline.`
                : 'Paid out to your wallet after the call.'
            }
          >
            {subject.price} paid
          </DetailRow>
        </div>

        {/* Message */}
        {props.kind === 'request' ? (
          <div className="flex flex-col gap-[6px] rounded-[12px] bg-[#f5f6f9] px-4 py-[14px]">
            <p className="text-[12px] leading-4 font-semibold text-muted">Message from {props.request.first}</p>
            <p className="text-[14px] leading-[21px] text-ink">“{props.request.longMessage}”</p>
          </div>
        ) : null}

        <div className="min-h-0 flex-1" />

        {/* Footer */}
        <div className="flex items-center gap-[10px] border-t border-line pt-4">
          <span className="min-w-0 flex-1 max-sm:hidden" />
          {props.kind === 'request' ? (
            <>
              <button
                type="button"
                onClick={props.onDecline}
                aria-haspopup="dialog"
                className={`${btn.dangerOutlineMd} max-sm:flex-1`}
              >
                Decline
              </button>
              <button type="button" onClick={props.onAccept} className={`${btn.primaryMd} max-sm:flex-1`}>
                Accept
              </button>
            </>
          ) : (
            <button type="button" onClick={props.onClose} className={`${btn.secondaryMd} max-sm:flex-1`}>
              Close
            </button>
          )}
        </div>
      </div>
    </SidePanel>
  )
}

type RowProps = { icon: ReactNode; label: string; note?: string; children: ReactNode }

function DetailRow({ icon, label, note, children }: RowProps) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[#f5f6f9]">{icon}</span>
      <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
        <p className="text-[12px] leading-4 text-muted">{label}</p>
        <p className="text-[14px] leading-[18px] font-semibold text-ink-strong">{children}</p>
        {note ? <p className="text-[12px] leading-[17px] text-faint">{note}</p> : null}
      </div>
    </div>
  )
}
