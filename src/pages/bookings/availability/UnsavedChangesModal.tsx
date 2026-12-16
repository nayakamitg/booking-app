import { useId } from 'react'
import { Modal } from '../../../components/ui/Modal'

const COPY = {
  leave: {
    body: 'You changed your weekly hours. If you leave now, these changes won’t be saved.',
    primary: 'Save and leave',
    stay: 'Keep editing',
  },
  tab: {
    body: 'You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost.',
    primary: 'Save availability',
    stay: 'Stay on Availability',
  },
} as const

/**
 * Figma "Modal / Unsaved changes" (C41, leaving the page) and "Modal / Unsaved tab"
 * (C42, switching to Pricing): 440 × 214, padding 24, gap 14.
 */
export function UnsavedChangesModal({
  variant,
  saving,
  onDiscard,
  onSave,
  onStay,
}: {
  variant: 'leave' | 'tab'
  saving: boolean
  onDiscard: () => void
  onSave: () => void
  onStay: () => void
}) {
  const titleId = useId()
  const bodyId = useId()
  const copy = COPY[variant]

  return (
    <Modal
      open
      onClose={saving ? () => {} : onStay}
      width={440}
      labelledBy={titleId}
      panelClassName="rounded-[18px] p-6 gap-[14px] shadow-[0_8px_24px_rgba(0,0,0,0.2)] max-sm:p-5"
    >
      <h2 id={titleId} className="font-geist text-[18px] leading-[23px] font-semibold text-ink-strong">
        Save changes to availability?
      </h2>
      <p id={bodyId} className="font-geist text-[14px] leading-[21px] text-muted">
        {copy.body}
      </p>
      <div className="flex items-start gap-[10px] max-sm:flex-col-reverse max-sm:items-stretch">
        <button
          type="button"
          onClick={onDiscard}
          disabled={saving}
          className="flex h-[42px] w-[192px] max-sm:w-full items-center justify-center rounded-[10px] border border-line bg-white px-[18px] py-[11px] font-geist text-[14px] leading-[18px] font-semibold text-ink-strong transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong disabled:opacity-60"
        >
          Discard
        </button>
        <button
          type="button"
          onClick={onSave}
          aria-describedby={bodyId}
          className={`flex h-10 w-[190px] max-sm:w-full items-center justify-center rounded-[10px] px-[18px] py-[11px] font-geist text-[14px] leading-[18px] font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong ${
            saving ? 'cursor-progress bg-ink' : 'bg-ink-strong hover:bg-[#2c2b33]'
          }`}
        >
          {saving ? 'Saving…' : copy.primary}
        </button>
      </div>
      <button
        type="button"
        onClick={onStay}
        disabled={saving}
        className="w-full rounded-[4px] text-center font-geist text-[13px] leading-[17px] font-semibold text-ink transition-colors hover:text-ink-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong disabled:opacity-60"
      >
        {copy.stay}
      </button>
    </Modal>
  )
}
