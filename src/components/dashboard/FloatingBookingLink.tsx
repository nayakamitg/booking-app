import { ArrowUpRightIcon, CheckIcon, GlobeIcon } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'

const LINK = 'creator.link/aisha'

/** Bottom-right pill with the creator's public booking link (Figma "Floating booking link"). */
export function FloatingBookingLink() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 1600)
    return () => clearTimeout(t)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${LINK}`)
    } catch {
      /* clipboard may be blocked; still show feedback */
    }
    setCopied(true)
  }

  return (
    <div className="fixed right-8 bottom-6 z-30 flex h-[53px] items-center gap-[10px] rounded-full border border-line bg-white py-2 pr-2 pl-4 shadow-[0_8px_24px_rgba(0,0,0,0.14)] max-sm:right-4 max-sm:bottom-4 max-sm:left-4">
      <GlobeIcon size={16} color="#353241" className="mr-[0px]" />
      <div className="flex w-[110px] flex-col max-sm:w-auto max-sm:min-w-0 max-sm:flex-1">
        <span className="font-geist text-[11px] leading-[14px] font-medium text-muted">Your booking page</span>
        <span className="font-geist text-[13px] leading-[17px] font-semibold text-ink-strong">{LINK}</span>
      </div>
      <button
        type="button"
        onClick={copy}
        className="flex h-[35px] min-w-[63px] items-center justify-center gap-1 rounded-full border border-line bg-white px-[14px] font-geist text-[13px] leading-[17px] font-semibold text-ink-strong transition-colors hover:bg-soft"
      >
        {copied ? (
          <>
            <CheckIcon size={12} weight="bold" /> Copied
          </>
        ) : (
          'Copy'
        )}
      </button>
      <a
        href="/onboarding/website"
        target="_blank"
        rel="noreferrer"
        className="flex h-[33px] items-center gap-2 rounded-full bg-ink-strong px-[14px] font-geist text-[13px] leading-[17px] font-semibold text-white transition-opacity hover:opacity-90"
      >
        <ArrowUpRightIcon size={14} color="#ffffff" />
        Open
      </a>
    </div>
  )
}
