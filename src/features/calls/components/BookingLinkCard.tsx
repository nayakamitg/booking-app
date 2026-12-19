import { PATHS } from '@/config/paths'
import { useState, useEffect } from 'react'
import { LinkSimpleIcon, CheckIcon, ArrowUpRightIcon } from '@phosphor-icons/react'
import { btn, textLink } from './buttonStyles'

const LINK = 'creator.link/aisha'

export function BookingLinkCard() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(t)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${LINK}`)
    } catch {
      /* clipboard can be blocked; still confirm */
    }
    setCopied(true)
  }

  return (
    <section aria-label="Your booking link" className="flex flex-col gap-3 rounded-[14px] border border-line p-5">
      <h3 className="text-[14px] leading-[18px] font-semibold text-ink-strong">Your booking link</h3>
      <p className="text-[12px] leading-[17px] text-muted">
        One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and tell us
        who they are when booking.
      </p>
      <div className="flex items-center gap-2 rounded-[10px] bg-[#f5f6f9] py-[6px] pr-[6px] pl-3">
        <LinkSimpleIcon size={14} color="#353241" className="shrink-0" aria-hidden />
        <span className="min-w-0 flex-1 truncate text-[13px] leading-[17px] font-medium text-ink-strong">{LINK}</span>
        <button type="button" onClick={copy} className={`${btn.secondarySm} min-w-[63px]`}>
          {copied ? (
            <>
              <CheckIcon size={12} weight="bold" aria-hidden /> Copied
            </>
          ) : (
            'Copy'
          )}
        </button>
      </div>
      <a
        href={PATHS.website}
        target="_blank"
        rel="noreferrer"
        className={`${textLink} w-fit text-[12px] leading-4 font-medium text-ink`}
      >
        <ArrowUpRightIcon size={12} color="#353241" aria-hidden />
        Preview booking page
      </a>
    </section>
  )
}
