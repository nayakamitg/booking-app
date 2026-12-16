import { CalendarIcon, CaretRightIcon, CheckIcon, ClockIcon } from '@phosphor-icons/react'
import { EmptyState, KindIcon, ListAvatar, SectionHead } from './Bits'
import { btn, textLink } from './classes'
import { KIND_LABEL, type FanRequest, type Layout } from './data'

type Handlers = {
  onView: (id: string) => void
  onDecline: (id: string) => void
  onAccept: (id: string) => void
}

type SectionProps = Handlers & {
  requests: FanRequest[]
  layout: Layout
  selectedId: string | null
}

/** "NEEDS YOUR RESPONSE" block (Figma "Needs Response"). */
export function RequestsSection({ requests, layout, selectedId, ...handlers }: SectionProps) {
  return (
    <section aria-labelledby="calls-needs-response" className="flex flex-col gap-3">
      <SectionHead
        id="calls-needs-response"
        title="NEEDS YOUR RESPONSE"
        count={requests.length}
        hint="Unanswered requests expire after 48h, or 2h before the call"
      />
      {requests.length === 0 ? (
        <div className="rounded-[14px] border border-line">
          <EmptyState title="You’re all caught up">New call requests from fans will show up here.</EmptyState>
        </div>
      ) : (
        requests.map((r) => (
          <RequestCard key={r.id} request={r} layout={layout} selected={selectedId === r.id} {...handlers} />
        ))
      )}
    </section>
  )
}

type CardProps = Handlers & { request: FanRequest; layout: Layout; selected: boolean }

/** Figma "Request Card": who + price, when/conflict/message, actions. */
function RequestCard({ request: r, layout, selected, onView, onDecline, onAccept }: CardProps) {
  const showConflict = r.conflict && layout.conflict !== 'none'
  return (
    <article
      aria-label={`Call request from ${r.name}`}
      className={`animate-fade-in flex flex-col gap-[14px] rounded-[14px] bg-white p-5 transition-colors max-sm:p-4 ${
        selected ? 'border-2 border-ink-strong' : 'border border-line'
      }`}
    >
      {/* Top */}
      <div className="flex items-start gap-[14px] max-sm:flex-wrap max-sm:gap-y-[10px]">
        <div className="flex min-w-0 flex-1 items-start gap-2 max-sm:basis-full">
          <ListAvatar photo={layout.photoAvatars} person={r.person} initial={r.initial} />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex items-center gap-2 max-sm:flex-wrap max-sm:gap-y-1">
              <h3 className="text-[15px] leading-5 font-semibold whitespace-nowrap text-ink-strong">{r.name}</h3>
              <span className="flex h-[22px] items-center gap-[6px] rounded-full bg-white px-[10px] py-1">
                <KindIcon kind={r.kind} size={12} />
                <span className="text-[11px] leading-[14px] font-medium whitespace-nowrap text-ink">
                  {KIND_LABEL[r.kind]} · {r.minutes} min
                </span>
              </span>
            </div>
            <p className="text-[13px] leading-[17px] text-muted">
              {r.handle} · {r.history}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-[6px] max-sm:flex-row max-sm:items-center max-sm:gap-2 max-sm:pl-8">
          <p className="text-[15px] leading-5 font-semibold text-ink-strong">{r.price}</p>
          <RespondChip respondIn={r.respondIn} />
        </div>
      </div>

      {/* Meta */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-[6px]">
          <CalendarIcon size={14} color="#353241" className="shrink-0" aria-hidden />
          <p className="text-[13px] leading-[17px] font-medium text-ink">
            {r.dateLabel} · {r.timeRange}
          </p>
        </div>
        {showConflict ? (
          <div
            className={`flex h-[22px] w-fit items-center gap-[6px] rounded-[6px] px-2 py-1 max-sm:h-auto max-sm:items-start ${
              layout.conflict === 'grey' ? 'bg-[#f5f6f9]' : 'bg-white'
            }`}
          >
            <ClockIcon size={11} color="#353241" className="shrink-0 max-sm:mt-[1.5px]" aria-hidden />
            <p className="text-[11px] leading-[14px] font-medium text-ink">
              1 other request for this time · the first one you accept gets the slot
            </p>
          </div>
        ) : null}
        {layout.cardMessages ? <p className="text-[13px] leading-[19px] text-muted">"{r.message}"</p> : null}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-[10px] max-sm:flex-wrap max-sm:gap-y-3">
        <button
          type="button"
          onClick={() => onView(r.id)}
          aria-haspopup="dialog"
          className={`${textLink} text-[13px] leading-[17px] font-medium text-ink max-sm:min-h-6 max-sm:basis-full`}
        >
          View details
          <CaretRightIcon size={12} color="#353241" aria-hidden />
        </button>
        <span className="min-w-0 flex-1 max-sm:hidden" />
        <button
          type="button"
          onClick={() => onDecline(r.id)}
          aria-haspopup="dialog"
          aria-label={`Decline request from ${r.name}`}
          className={`${btn.secondarySm} max-sm:flex-1`}
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => onAccept(r.id)}
          aria-label={`Accept request from ${r.name}`}
          className={`${btn.primarySm} max-sm:flex-1`}
        >
          {layout.acceptIcon ? <CheckIcon size={14} color="#ffffff" aria-hidden /> : null}
          Accept
        </button>
      </div>
    </article>
  )
}

/** Orange "Respond in 22h" chip. */
export function RespondChip({ respondIn }: { respondIn: string }) {
  return (
    <span className="flex h-[22px] items-center gap-[6px] rounded-full bg-[#fff4e5] px-[10px] py-1">
      <ClockIcon size={11} color="#b06810" className="shrink-0" aria-hidden />
      <span className="text-[11px] leading-[14px] font-medium whitespace-nowrap text-[#b06810]">
        Respond in {respondIn}
      </span>
    </span>
  )
}
