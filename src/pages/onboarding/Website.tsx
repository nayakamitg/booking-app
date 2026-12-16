import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/dm-sans/600.css'
import '@fontsource/figtree/400.css'
import '@fontsource/figtree/500.css'
import '@fontsource/figtree/600.css'
import '@fontsource/urbanist/400.css'
import '@fontsource/urbanist/500.css'
import '@fontsource/urbanist/600.css'
import { CreditCardIcon, ImageIcon, LinkSimpleIcon } from '@phosphor-icons/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../../lib/authFlow'
import { CreatorSite, SITE_HEIGHT, SITE_WIDTH, StickyBadge } from './CreatorSite'

const COLORS = [
  { name: 'Purple', value: '#592eff' },
  { name: 'Charcoal', value: '#000100' },
  { name: 'Orange', value: '#ff4d00' },
  { name: 'Red', value: '#e9281f' },
]

const FONTS = [
  { name: 'Geist', family: "'Geist Variable', 'Geist', sans-serif" },
  { name: 'Figtree', family: "'Figtree', sans-serif" },
  { name: 'DM Sans', family: "'DM Sans', sans-serif" },
  { name: 'Urbanist', family: "'Urbanist', sans-serif" },
]

// Figma mock: 800px window, 791 × 719 site viewport (+9px scrollbar), site scaled by 791/1440.
// Narrower screens keep the same proportions and derive the scale from the measured width.
const VIEW_W = 791
const VIEW_H = 719
const CHROME_H = 44
const TRACK_W = 9
const THUMB_H = 51

/** 3g — Your Website (Preview + Customize). */
export default function Website() {
  const navigate = useNavigate()
  const flow = useAuthFlow()
  const [color, setColor] = useState(COLORS[0].value)
  const [font, setFont] = useState(FONTS[0].family)

  return (
    <div className="min-h-screen bg-white pt-10 pb-[159px] font-inter max-xl:pb-12 max-sm:pt-8">
      <h1 className="px-4 text-center text-[30px] leading-9 font-bold text-ink max-sm:text-[24px] max-sm:leading-[30px]">
        Here&apos;s your website
      </h1>
      <p className="mt-1 px-4 text-center text-[15px] leading-[18px] text-muted max-sm:text-[14px]">
        Preview and customize the look — you can always change this later.
      </p>

      {/* ≥1280: preview + buttons on the left, 512px panel on the right (Figma).
          Below: one 800px column — preview, customize panel, features, then the buttons. */}
      <div className="mx-auto mt-[42px] flex w-[1335px] max-w-[calc(100%-48px)] items-start gap-[23px] max-xl:w-[800px] max-xl:flex-col max-xl:items-stretch max-xl:gap-6 max-sm:mt-6 max-sm:max-w-[calc(100%-32px)]">
        <div className="flex min-w-0 flex-1 flex-col gap-[42px] max-xl:contents">
          <BrowserMock url={`creators.app/${flow.username || 'aanya'}`} accent={color} font={font} />
          <div className="flex gap-[17px] max-xl:order-3 max-sm:flex-col max-sm:gap-3">
            <button
              type="button"
              onClick={() => navigate('/bookings')}
              className="flex h-16 w-[278px] items-center justify-center rounded-[8px] bg-brand px-6 text-[16px] leading-[19px] font-medium text-white transition-colors hover:bg-[#4b22ee] max-sm:h-14 max-sm:w-full"
            >
              Complete Building the Website
            </button>
            <button
              type="button"
              onClick={() => navigate('/bookings')}
              className="flex h-16 w-[217px] items-center justify-center rounded-[8px] border border-line bg-soft px-6 text-[16px] leading-[19px] text-ink transition-colors hover:bg-[#f2f2ef] max-sm:h-14 max-sm:w-full"
            >
              Skip to Dashboard
            </button>
          </div>
        </div>

        <div className="mt-1 flex w-[512px] shrink-0 flex-col gap-[13px] max-xl:order-2 max-xl:mt-0 max-xl:w-full">
          <section className="flex h-[574px] flex-col gap-6 rounded-[16px] border border-line bg-white p-7 shadow-[0_4px_16px_rgba(0,0,0,0.06)] max-xl:h-auto max-sm:gap-5 max-sm:p-5">
            <h2 className="text-[20px] leading-6 font-bold text-ink">Make it yours</h2>
            <p className="text-[13px] leading-4 text-muted">Pick a look for your site. You can change this anytime.</p>

            <h3 className="text-[13px] leading-4 font-medium text-muted">Color</h3>
            <div className="flex gap-4" role="radiogroup" aria-label="Color">
              {COLORS.map((c) => {
                const active = c.value === color
                return (
                  <button
                    key={c.name}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setColor(c.value)}
                    className="group flex w-12 flex-col items-center gap-[6px] outline-none"
                  >
                    <span
                      className={`flex size-12 items-center justify-center rounded-full border-2 transition-colors ${
                        active
                          ? 'border-ink-deep'
                          : 'border-transparent group-hover:border-line group-focus-visible:border-line'
                      }`}
                    >
                      <span className="size-9 rounded-full" style={{ background: c.value }} />
                    </span>
                    <span className="text-[11px] leading-[13px] whitespace-nowrap text-subtle">{c.name}</span>
                  </button>
                )
              })}
            </div>

            <h3 className="text-[13px] leading-4 font-medium text-muted">Font</h3>
            <div className="flex flex-col gap-[10px]" role="radiogroup" aria-label="Font">
              {FONTS.map((f) => {
                const active = f.family === font
                return (
                  <button
                    key={f.name}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setFont(f.family)}
                    className={`flex h-[45px] items-center gap-3 rounded-[10px] bg-chip px-[14px] text-left transition-colors outline-none ${
                      active
                        ? 'border-[1.5px] border-ink-deep'
                        : 'border border-line hover:border-[#c9c7cf] focus-visible:border-[#c9c7cf]'
                    }`}
                  >
                    <span className="w-[22px] text-[18px] leading-[23px] text-ink" style={{ fontFamily: f.family }}>
                      Aa
                    </span>
                    <span className="text-[13px] leading-4 text-ink">{f.name}</span>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="flex h-[172px] flex-col gap-6 rounded-[16px] border border-line bg-white p-7 shadow-[0_4px_16px_rgba(0,0,0,0.06)] max-xl:h-auto max-sm:gap-4 max-sm:p-5">
            {[
              { icon: ImageIcon, text: 'Post exclusive content for your subscribers' },
              { icon: CreditCardIcon, text: 'Sell memberships & one-off unlocks' },
              { icon: LinkSimpleIcon, text: 'Replace every other bio link with this one' },
            ].map(({ icon: Icon, text }) => (
              <p
                key={text}
                className="flex items-center gap-3 text-[16px] leading-[19px] text-muted max-sm:text-[15px]"
              >
                <Icon size={19} color="#353241" className="shrink-0" />
                {text}
              </p>
            ))}
          </section>
        </div>
      </div>
    </div>
  )
}

/** Browser window mock (800 × 763 in Figma) with a scrollable, scaled preview of the creator site. */
function BrowserMock({ url, accent, font }: { url: string; accent: string; font: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [viewW, setViewW] = useState(VIEW_W)

  useLayoutEffect(() => {
    const el = frame.current
    if (!el) return
    const update = () => setViewW(Math.max(160, el.offsetWidth - TRACK_W))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const scale = viewW / SITE_WIDTH // 0.549305 at 800px — same as the Figma mock
  const viewH = Math.round((viewW * VIEW_H) / VIEW_W)
  const thumbH = Math.min(THUMB_H, Math.round(viewH / 6))

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const onScroll = () => setProgress(el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight))
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      ref={frame}
      className="w-full overflow-hidden rounded-[16px] border border-line bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)] max-xl:order-1 max-sm:rounded-[12px]"
      style={{ height: CHROME_H + viewH }}
    >
      <div className="flex h-11 items-center gap-2 bg-chip pl-4">
        <span className="size-2 rounded-full bg-[#d1d1d1]" />
        <span className="size-2 rounded-full bg-[#d1d1d1]" />
        <span className="size-2 rounded-full bg-[#d1d1d1]" />
        <span className="ml-0 min-w-0 truncate rounded-full bg-white px-3 py-[5px] font-inter text-[12px] leading-[15px] text-subtle">
          {url}
        </span>
      </div>

      <div className="relative" style={{ height: viewH }}>
        <div
          ref={scroller}
          className="h-full overflow-x-hidden overflow-y-auto scrollbar-none"
          style={{ width: viewW }}
          tabIndex={0}
          aria-label="Website preview"
        >
          <div className="relative" style={{ height: SITE_HEIGHT * scale }}>
            <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
              <CreatorSite accent={accent} fontFamily={font} />
            </div>
          </div>
        </div>

        {/* Sticky "Create your own website" badge: off-canvas in the Figma mock, so it only floats in once the visitor scrolls */}
        <div
          className={`pointer-events-none absolute right-[52px] bottom-4 origin-bottom-right transition-opacity duration-300 ${
            progress > 0.08 ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transform: `scale(${scale})` }}
          aria-hidden
        >
          <StickyBadge />
        </div>

        {/* Custom scrollbar, as drawn in the mock */}
        <div className="absolute top-0 right-0 h-full w-[9px] rounded-[100px] bg-[#d9d9d9]" aria-hidden>
          <div
            className="absolute right-px w-[7px] rounded-[100px] bg-[#8a8a94]"
            style={{ height: thumbH, top: 5 + progress * (viewH - thumbH - 10) }}
          />
        </div>
      </div>
    </div>
  )
}
