import { ShieldIcon, XIcon } from '@phosphor-icons/react'
import { Fragment, useRef } from 'react'
import { CheckBox } from './CheckBox'
import { CopyHoursPopover } from './CopyHoursPopover'
import { TimeBlockEditor } from './TimeBlockEditor'
import { formatRange, type Block, type Day, type DayKey, type Editing } from './availabilityData'
import { useDismiss } from './useDismiss'
import { PHONE_QUERY, useMediaQuery } from './useMediaQuery'

export type WeeklyHoursHandlers = {
  onToggleDay: (day: DayKey, on: boolean) => void
  onAddHours: (day: DayKey) => void
  onEditBlock: (day: DayKey, index: number) => void
  onRemoveBlock: (day: DayKey, index: number) => void
  onEditingChange: (patch: Partial<Editing>) => void
  onConfirmEditing: () => void
  onCancelEditing: () => void
  onToggleCopy: (day: DayKey | null) => void
  onApplyCopy: (source: DayKey, targets: DayKey[]) => void
}

/**
 * Figma "Time block" chip (e.g. 149 × 33). Click to edit; hover/focus reveals a remove ✕
 * (always shown on phones and touch screens, with a bigger hit area there).
 */
function TimeChip({ block, onEdit, onRemove }: { block: Block; onEdit: () => void; onRemove: () => void }) {
  const label = formatRange(block)
  return (
    <div className="group relative">
      <button
        type="button"
        onClick={onEdit}
        aria-label={`Edit ${label}`}
        className="flex h-[33px] items-center rounded-[8px] border border-[#d8d5cf] bg-white px-3 py-[7px] font-geist text-[13px] leading-[17px] font-medium whitespace-nowrap text-ink-strong transition-colors hover:border-[#a09fa8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong"
      >
        {label}
      </button>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label}`}
        className="absolute -top-[7px] -right-[7px] flex size-[18px] items-center justify-center rounded-full border border-line bg-white text-faint opacity-0 shadow-[0_1px_3px_rgba(0,0,0,0.12)] transition-opacity group-hover:opacity-100 hover:text-ink-strong focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-ink-strong max-sm:opacity-100 pointer-coarse:opacity-100 pointer-coarse:after:absolute pointer-coarse:after:-inset-2"
      >
        <XIcon size={10} />
      </button>
    </div>
  )
}

/** Figma "Day / Monday" … "Day / Sunday" (666 × 57 on, 666 × 44 off, 666 × 107 while adding). */
function DayRow({
  day,
  days,
  editing,
  copyOpen,
  h,
}: {
  day: Day
  days: Day[]
  editing: Editing | null
  copyOpen: boolean
  h: WeeklyHoursHandlers
}) {
  const copyRef = useRef<HTMLDivElement>(null)
  const isPhone = useMediaQuery(PHONE_QUERY)
  // On phones the popover is a bottom sheet with its own backdrop, so no outside-click handling here.
  useDismiss(copyRef, () => h.onToggleCopy(null), copyOpen && !isPhone)

  const editingHere = editing?.day === day.key ? editing : null
  const editor = (index: number | null) =>
    editingHere && editingHere.index === index ? (
      <TimeBlockEditor
        key={`editor-${index ?? 'new'}`}
        editing={editingHere}
        others={day.blocks.filter((_, i) => i !== index)}
        onChange={h.onEditingChange}
        onConfirm={h.onConfirmEditing}
        onCancel={h.onCancelEditing}
      />
    ) : null

  return (
    // Lift the row above the rows below it while it hosts the editor dropdown or the copy popover.
    // Phones: checkbox · name · Copy on the first line, the time blocks wrap onto the lines below.
    <div
      className={`relative flex items-center gap-4 py-3 max-sm:flex-wrap max-sm:gap-x-3 max-sm:gap-y-[10px] ${editingHere || copyOpen ? 'z-10' : ''}`}
    >
      <CheckBox
        checked={day.enabled}
        onChange={(on) => h.onToggleDay(day.key, on)}
        label={`Available on ${day.name}`}
      />
      <div className="flex w-[100px] shrink-0 max-sm:w-auto max-sm:min-w-0 max-sm:flex-1">
        <span
          className={`font-geist text-[14px] leading-[18px] ${
            day.enabled ? 'font-semibold text-ink-strong' : 'font-medium text-faint'
          }`}
        >
          {day.name}
        </span>
      </div>

      <div
        className={`flex min-w-0 flex-1 flex-wrap items-center gap-2 ${
          day.enabled ? 'max-sm:order-last max-sm:basis-full' : 'max-sm:flex-none'
        }`}
      >
        {day.enabled ? (
          <>
            {day.blocks.map((b, i) =>
              editingHere?.index === i ? (
                editor(i)
              ) : (
                <TimeChip
                  key={`${b.start}-${b.end}`}
                  block={b}
                  onEdit={() => h.onEditBlock(day.key, i)}
                  onRemove={() => h.onRemoveBlock(day.key, i)}
                />
              ),
            )}
            {editingHere ? (
              editor(null)
            ) : (
              <button
                type="button"
                onClick={() => h.onAddHours(day.key)}
                aria-label={`Add hours on ${day.name}`}
                className="flex size-[30px] items-center justify-center rounded-[8px] border border-line font-geist text-[16px] leading-[21px] font-medium text-ink transition-colors hover:border-[#c9c6c0] hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong"
              >
                +
              </button>
            )}
          </>
        ) : (
          <span className="font-geist text-[13px] leading-[17px] text-faint">Unavailable</span>
        )}
      </div>

      {/* Not positioned: the popover anchors to the row, but clicks on "Copy" count as inside. */}
      <div ref={copyRef} className="flex shrink-0">
        <button
          type="button"
          disabled={!day.enabled}
          aria-haspopup="dialog"
          aria-expanded={copyOpen}
          aria-label={`Copy ${day.name}’s hours to other days`}
          onClick={() => h.onToggleCopy(copyOpen ? null : day.key)}
          className={`w-[30px] text-left font-geist text-[12px] leading-4 whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong disabled:cursor-default max-sm:-my-2 max-sm:w-auto max-sm:py-2 max-sm:pl-2 ${
            copyOpen ? 'font-semibold text-ink-strong' : 'font-medium text-faint enabled:hover:text-ink-strong'
          }`}
        >
          Copy
        </button>
        {copyOpen && (
          <CopyHoursPopover
            asSheet={isPhone}
            source={day}
            days={days}
            onCancel={() => h.onToggleCopy(null)}
            onApply={(targets) => h.onApplyCopy(day.key, targets)}
          />
        )}
      </div>
    </div>
  )
}

/** Figma "Card / Weekly hours" (716 wide at 1440). */
export function WeeklyHoursCard({
  days,
  editing,
  copyFrom,
  handlers,
}: {
  days: Day[]
  editing: Editing | null
  copyFrom: DayKey | null
  handlers: WeeklyHoursHandlers
}) {
  return (
    <section
      aria-labelledby="weekly-hours-title"
      className="flex flex-col gap-[18px] rounded-[14px] border border-line p-6 max-sm:gap-4 max-sm:p-4"
    >
      <div className="flex flex-col gap-1">
        <h2 id="weekly-hours-title" className="font-geist text-[16px] leading-[21px] font-semibold text-ink-strong">
          Weekly hours
        </h2>
        <p className="font-geist text-[13px] leading-[18px] text-muted">
          Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow
          your AI agent’s hours while it’s on.
        </p>
      </div>

      <div className="flex flex-col">
        {days.map((d, i) => (
          <Fragment key={d.key}>
            {i > 0 && <div className="h-px bg-line" />}
            <DayRow day={d} days={days} editing={editing} copyOpen={copyFrom === d.key} h={handlers} />
          </Fragment>
        ))}
      </div>

      <div className="flex items-start gap-[10px] rounded-[10px] bg-[#f5f6f9] px-[14px] py-3">
        <ShieldIcon size={14} color="#353241" className="shrink-0" />
        <p className="font-geist text-[12px] leading-[18px] text-ink">
          Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your
          approval, and unanswered requests expire after 48h or 2h before the call.
        </p>
      </div>
    </section>
  )
}
