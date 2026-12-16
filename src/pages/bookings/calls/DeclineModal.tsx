import { CheckIcon, WalletIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Modal } from '../../../components/ui/Modal'
import { btn, iconButton } from './classes'
import { KIND_LABEL, type FanRequest } from './data'

const REASONS = ['I’m not available then', 'Not something I offer', 'Fully booked this week', 'Other'] as const
const MAX = 300

type Props = {
  request: FanRequest
  onCancel: () => void
  onConfirm: () => void
}

/** "Decline Priya’s request?" (Figma C36 "Modal / Decline request", 560 × 542). */
export function DeclineModal({ request: r, onCancel, onConfirm }: Props) {
  const [reason, setReason] = useState<(typeof REASONS)[number]>(REASONS[0])
  const [message, setMessage] = useState('')
  const [sendLink, setSendLink] = useState(true)

  return (
    <Modal open onClose={onCancel} labelledBy="decline-title">
      {/* Head */}
      <div className="flex items-center gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <h2 id="decline-title" className="text-[19px] leading-[25px] font-semibold text-ink-strong">
            Decline {r.first}’s request?
          </h2>
          <p className="text-[13px] leading-[17px] text-muted">
            {r.dateLabel} · {r.startTime} · {KIND_LABEL[r.kind]} · {r.minutes} min · {r.price}
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close"
          className={`${iconButton} -m-1 h-7 w-[21px] text-[15px] leading-5 text-muted hover:text-ink-strong max-sm:-m-[10px] max-sm:h-10 max-sm:w-[33px]`}
        >
          ✕
        </button>
      </div>

      {/* Reason */}
      <div className="flex flex-col gap-2">
        <p id="decline-reason" className="text-[13px] leading-[17px] font-semibold text-ink">
          Reason
        </p>
        <div role="radiogroup" aria-labelledby="decline-reason" className="flex flex-wrap items-start gap-2">
          {REASONS.map((item) => {
            const active = item === reason
            return (
              <button
                key={item}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setReason(item)}
                className={`cursor-pointer rounded-full px-3 py-[7px] text-[13px] leading-[17px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong ${
                  active ? 'bg-ink-strong text-white' : 'border border-line bg-white text-ink hover:bg-[#f5f6f9]'
                }`}
              >
                {item}
              </button>
            )
          })}
        </div>
      </div>

      {/* Message field */}
      <div className="flex flex-col gap-[6px]">
        <div className="flex items-center gap-[6px]">
          <label htmlFor="decline-message" className="text-[13px] leading-[17px] font-semibold text-ink">
            Message for {r.first}
          </label>
          <span className="text-[13px] leading-[17px] text-faint">(optional)</span>
        </div>
        <p id="decline-message-hint" className="text-[12px] leading-[17px] text-muted">
          {r.first} will see this. A short note on why helps.
        </p>
        <div className="flex flex-col gap-[10px] rounded-[10px] border-[1.5px] border-line bg-white px-[14px] pt-3 pb-[10px] transition-colors focus-within:border-ink-strong">
          <textarea
            id="decline-message"
            aria-describedby="decline-message-hint"
            autoFocus
            rows={2}
            maxLength={MAX}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`e.g. “So sorry ${r.first}, I’m travelling that day — would love to chat another time!”`}
            className="h-[42px] w-full resize-none max-sm:h-[63px] bg-transparent text-[14px] leading-[21px] text-ink-strong caret-ink-strong outline-none placeholder:text-[#a09fa8]"
          />
          <p className="self-end text-[11px] leading-[14px] text-faint" aria-live="polite">
            {message.length} / {MAX}
          </p>
        </div>
      </div>

      {/* Send booking link */}
      <label className="flex cursor-pointer items-start gap-[10px]">
        <input
          type="checkbox"
          checked={sendLink}
          onChange={(e) => setSendLink(e.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden
          className={`flex size-[18px] shrink-0 items-center justify-center rounded-[5px] transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink-strong ${
            sendLink ? 'bg-ink-strong' : 'border-[1.5px] border-[#a09fa8] bg-white'
          }`}
        >
          {sendLink ? <CheckIcon size={12} color="#ffffff" /> : null}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
          <span className="text-[14px] leading-[18px] font-medium text-ink-strong">
            Send my booking link so {r.first} can pick another time
          </span>
          <span className="text-[12px] leading-4 text-muted">They’ll see your open times for the next 30 days.</span>
        </span>
      </label>

      {/* What happens */}
      <div className="flex items-center gap-2 rounded-[10px] bg-[#f5f6f9] px-3 py-[10px]">
        <WalletIcon size={14} color="#353241" className="shrink-0" aria-hidden />
        <p className="text-[12px] leading-[17px] text-ink">
          {r.first} gets {r.pronoun} {r.price} back automatically. The slot opens up for others.
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-start justify-end gap-[10px]">
        <button type="button" onClick={onCancel} className={`${btn.secondaryMd} max-sm:flex-1`}>
          Cancel
        </button>
        <button type="button" onClick={onConfirm} className={`${btn.dangerMd} max-sm:flex-1`}>
          Decline request
        </button>
      </div>
    </Modal>
  )
}
