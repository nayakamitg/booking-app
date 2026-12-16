import { CheckIcon } from '@phosphor-icons/react'

/** Figma "Toast" (382 × 41, #2e9260, centred, 32px from the bottom) — C40b. */
export function SavedToast({ message }: { message: string }) {
  return (
    <div
      role="status"
      className="animate-pop-in fixed bottom-8 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-[12px] bg-[#2e9260] px-4 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.25)] max-sm:bottom-4 max-sm:w-[calc(100vw-32px)]"
    >
      <CheckIcon size={16} color="#ffffff" className="shrink-0" />
      <span className="font-geist text-[13px] leading-[17px] font-medium whitespace-nowrap text-white max-sm:whitespace-normal">
        {message}
      </span>
    </div>
  )
}
