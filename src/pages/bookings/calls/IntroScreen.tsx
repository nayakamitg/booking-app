import { ArrowUpRightIcon, CalendarIcon, HandshakeIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { LetterAvatar } from './Bits'
import { btn } from './classes'
import { AVAILABILITY_URL } from './data'

/**
 * First-time Bookings landing (Figma C0 alt "Hero + Get started").
 * The Main frame here starts at x=266 (not 260), hence the 46px left padding.
 */
export function IntroScreen() {
  return (
    <div className="flex flex-col gap-5 pt-10 pr-10 pb-12 pl-[46px] max-xl:px-8 max-lg:px-6 max-lg:pt-6 max-sm:gap-4 max-sm:px-4 max-sm:pt-5">
      <header className="flex flex-col gap-1">
        <h1 className="text-[28px] leading-9 font-semibold text-ink-strong">Bookings</h1>
        <p className="text-[14px] leading-[18px] text-muted">Get booked for 1:1 calls by fans and brands.</p>
      </header>

      {/* Intro Hero */}
      <section
        aria-labelledby="intro-title"
        className="flex h-[404px] items-center gap-10 overflow-hidden rounded-[24px] bg-ink-strong px-14 py-[52px] max-xl:h-auto max-lg:px-10 max-lg:py-10 max-sm:rounded-[20px] max-sm:px-6 max-sm:py-8"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-[18px]">
          <p className="text-[12px] leading-4 font-semibold tracking-[2px] text-[#aaa8b4]">BOOKINGS · 1:1 CALLS</p>
          <h2
            id="intro-title"
            className="text-[38px] leading-[46px] font-semibold text-white max-sm:text-[28px] max-sm:leading-[34px]"
          >
            Get paid for your time,
            <br className="max-sm:hidden" /> and let brands come to you
          </h2>
          <p className="w-[520px] max-w-full text-[16px] leading-[25px] text-[#c8c7d0] max-sm:text-[15px] max-sm:leading-[23px]">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and
            prices — and approve every request.
          </p>
          <div className="flex items-center gap-[10px] max-sm:w-full">
            <Link
              to={AVAILABILITY_URL}
              className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-white px-[22px] py-[14px] text-[15px] leading-5 font-semibold text-ink-strong transition-colors hover:bg-line-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-sm:w-full max-sm:justify-center"
            >
              Set up bookings
              <ArrowUpRightIcon size={16} color="#353241" aria-hidden />
            </Link>
          </div>
          <p className="text-[13px] leading-[17px] text-[#9695a0]">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>
        <HeroVisual />
      </section>

      {/* Get started */}
      <section aria-labelledby="intro-steps" className="flex flex-col rounded-[20px] border border-line">
        <div className="flex items-center gap-[10px] border-b border-line px-7 py-[18px] max-sm:flex-wrap max-sm:gap-y-2 max-sm:px-5 max-sm:py-4">
          <h2
            id="intro-steps"
            className="text-[12px] leading-4 font-semibold tracking-[1.6px] text-muted max-sm:basis-full"
          >
            GET STARTED · 2 STEPS + 2 s OPTIONAL
          </h2>
          <span className="min-w-0 flex-1 max-sm:hidden" />
          <div className="flex items-center gap-1" aria-hidden>
            <span className="h-1 w-7 rounded-[2px] bg-line" />
            <span className="h-1 w-7 rounded-[2px] bg-line" />
          </div>
          <p className="text-[12px] leading-4 font-medium text-muted">0 of 2 done</p>
        </div>
        <ol className="flex max-md:flex-col">
          <li className="flex min-w-0 flex-1 flex-col gap-[10px] border-r border-line px-7 pt-6 pb-7 max-md:border-r-0 max-md:border-b max-sm:px-5 max-sm:pt-5 max-sm:pb-6">
            <StepNumber n={1} />
            <h3 className="text-[17px] leading-[22px] font-semibold text-ink-strong">Set your hours &amp; prices</h3>
            <p className="text-[14px] leading-[21px] text-muted">
              Pick when people can book you and what each call costs — all on one page.
            </p>
            <span className="h-1" />
            <Link to={AVAILABILITY_URL} className={`${btn.primarySm} w-fit`}>
              <CalendarIcon size={14} color="#ffffff" aria-hidden />
              Set hours &amp; prices
            </Link>
          </li>
          <li className="flex min-w-0 flex-1 flex-col gap-[10px] px-7 pt-6 pb-7 max-sm:px-5 max-sm:pt-5 max-sm:pb-6">
            <StepNumber n={2} />
            <div className="flex items-center gap-2 max-sm:flex-wrap">
              <h3 className="text-[17px] leading-[22px] font-semibold text-ink-strong">Let AI take brand calls</h3>
              <span className="flex h-[22px] items-center rounded-full bg-[#f5f6f9] px-[10px] py-1 text-[11px] leading-[14px] font-medium text-ink">
                Optional
              </span>
            </div>
            <p className="text-[14px] leading-[21px] text-muted">
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.
            </p>
            <span className="h-1" />
          </li>
        </ol>
      </section>
    </div>
  )
}

function StepNumber({ n }: { n: number }) {
  return (
    <span className="flex size-[30px] items-center justify-center rounded-[8px] bg-[#f5f6f9] text-[13px] leading-[17px] font-semibold text-ink">
      {n}
    </span>
  )
}

/** Concentric rings + tilted "new request" preview + brand tag (Figma "Visual", 360 × 300). */
function HeroVisual() {
  return (
    <div className="relative h-[300px] w-[360px] shrink-0 max-xl:hidden" aria-hidden>
      <span className="absolute -top-[60px] left-5 size-[420px] rounded-full border-[1.5px] border-white/[0.07]" />
      <span className="absolute top-0 left-20 size-[300px] rounded-full border-[1.5px] border-white/[0.09]" />
      <span className="absolute top-[60px] left-[140px] size-[180px] rounded-full border-[1.5px] border-white/[0.12]" />

      {/* Figma rotation −3° (counter-clockwise positive) = 3° clockwise, around the top-left corner. */}
      <div className="absolute top-[70px] left-10 flex w-[260px] origin-top-left rotate-[3deg] flex-col gap-[10px] rounded-[14px] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
        <div className="flex items-center gap-2">
          <LetterAvatar letter="P" size={24} fontSize={9} lineHeight={12} />
          <div className="flex min-w-0 flex-1 flex-col gap-px">
            <span className="text-[13px] leading-[17px] font-semibold text-ink-strong">Priya Sharma</span>
            <span className="text-[11px] leading-[14px] whitespace-nowrap text-muted">
              Video · 30 min · Thu 4:00 PM
            </span>
          </div>
          <span className="text-[13px] leading-[17px] font-semibold text-ink-strong">₹1,500</span>
        </div>
        <div className="flex items-start gap-[6px]">
          <span className={`${btn.secondarySm} pointer-events-none w-[112px]`}>Decline</span>
          <span className={`${btn.primarySm} pointer-events-none w-[110px]`}>Accept</span>
        </div>
      </div>

      <div className="absolute top-[210px] left-[150px] flex h-[26px] items-center gap-[6px] rounded-full bg-white px-[10px] py-[6px] shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
        <HandshakeIcon size={12} color="#353241" aria-hidden />
        <span className="text-[11px] leading-[14px] font-semibold whitespace-nowrap text-ink-strong">
          Nike wants a collab call
        </span>
      </div>
    </div>
  )
}
