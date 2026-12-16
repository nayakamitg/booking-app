import {
  CaretDownIcon,
  ImageIcon,
  LightningIcon,
  LockIcon,
  PaperPlaneTiltIcon,
  PlayIcon,
  PushPinIcon,
  SealCheckIcon,
  SparkleIcon,
  VideoCameraIcon,
} from '@phosphor-icons/react'
import type { CSSProperties, ReactNode } from 'react'
import instagram from '../../assets/icons/instagram.svg'
import tiktok from '../../assets/icons/tiktok.svg'
import youtube from '../../assets/icons/youtube.svg'
import checker from '../../assets/img/brand-mark.png'
import coffee from '../../assets/img/site-coffee.jpg'
import creator from '../../assets/img/site-creator.jpg'
import yoga from '../../assets/img/site-yoga.jpg'
import { LOCKED_DOTS, VIDEO_DOTS, type Dot } from './sparkles'

/**
 * "1a — Creator Website Home (Desktop)" — the sample creator site shown inside the
 * 3g browser mock. Built at its native 1440px width; the parent scales it to 791px
 * (Figma scale 0.549305), so every number here is the Figma value ÷ 0.549305.
 * Colour accent and font family come from the Customize panel.
 */
export const SITE_WIDTH = 1440
export const SITE_HEIGHT = 3704

const tint = (pct: number) => `color-mix(in srgb, var(--accent) ${pct}%, transparent)`

export function CreatorSite({ accent, fontFamily }: { accent: string; fontFamily: string }) {
  return (
    <div
      className="relative bg-white text-ink"
      style={{ width: SITE_WIDTH, height: SITE_HEIGHT, fontFamily, '--accent': accent } as CSSProperties}
    >
      <SiteHeader />
      <div className="absolute top-[72px] left-20 flex w-[1279px] items-start">
        <ProfileColumn />
        <FeedColumn />
        <SideColumn />
      </div>
      <SiteFooter />
    </div>
  )
}

/* ---------------------------------- header --------------------------------- */

function SiteHeader() {
  return (
    <header className="relative h-[72px] border-b border-line bg-white">
      <nav className="absolute top-6 left-10 flex gap-[31px] text-[16px] leading-5 font-semibold">
        <span className="relative">
          Home
          <span className="absolute top-6 left-0 h-[2px] w-[45px] bg-ink" />
        </span>
        <span className="text-muted">Exclusive</span>
      </nav>
      <span className="absolute top-[26px] left-[1196px] text-[16px] leading-5 font-semibold">Log In</span>
      <span className="absolute top-4 left-[1266px] flex h-[49.5px] items-center rounded-[8px] bg-[var(--accent)] px-6 text-[16px] leading-6 font-semibold text-white">
        Join
      </span>
      <span className="absolute top-[18px] left-[1364px] flex size-9 items-center justify-center rounded-full bg-soft">
        <PaperPlaneTiltIcon size={16} color="#353241" />
      </span>
    </header>
  )
}

/* ------------------------------ column 1: profile ----------------------------- */

function ProfileColumn() {
  return (
    <div className="flex w-[384px] shrink-0 flex-col gap-[25px] pt-[50px] pb-5">
      <div className="relative h-[622px] overflow-hidden rounded-t-[24px] rounded-b-[16px] bg-chip">
        <div className="relative h-[400px] overflow-hidden rounded-[24px]">
          <img src={yoga} alt="" className="size-full object-cover" />
          <div
            className="absolute inset-x-0 top-[205px] h-[346px]"
            style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%)' }}
          />
        </div>

        <div className="absolute top-[347px] left-[22px] flex w-[340px] flex-col items-center gap-[15px]">
          <div className="flex flex-col items-center gap-[6px]">
            <div className="size-[108px] overflow-hidden rounded-full border-[3px] border-[var(--accent)] bg-cover">
              <img src={creator} alt="Maya Chen" className="size-full object-cover" />
            </div>
            <div className="flex items-center gap-[6px]">
              <span className="text-[22px] leading-[29px] font-semibold">Maya Chen</span>
              <SealCheckIcon size={19} color="var(--accent)" weight="fill" />
            </div>
          </div>
          <p className="text-center text-[14px] leading-[18px] text-muted">
            Yoga teacher &amp; wellness coach · slow living advocate. Sharing what’s helping me build a life that feels
            good, one mindful step at a time{' '}
            <span className="text-[13px] font-semibold text-[var(--accent)]">see more</span>
          </p>
          <div className="flex gap-[10px]">
            <span className="flex h-[49.5px] w-[165px] items-center justify-center rounded-[8px] bg-[var(--accent)] text-[16px] leading-6 font-semibold text-white">
              Send Enquiry
            </span>
            <span className="flex h-12 w-[165px] items-center justify-center gap-[5px] rounded-[12px] border border-line bg-white text-[16px] leading-5 font-semibold">
              Connect <CaretDownIcon size={14} color="#353241" />
            </span>
          </div>
        </div>
      </div>

      <div className="flex h-[144px] flex-col gap-[18px] overflow-hidden rounded-[16px] bg-chip p-3">
        <span className="text-[18px] leading-6 font-semibold">Highlights</span>
        <div className="flex gap-2">
          {['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips'].map((h) => (
            <div key={h} className="flex w-[60px] shrink-0 flex-col items-center gap-[6px]">
              <img src={checker} alt="" className="size-[60px] rounded-[12px] object-cover" />
              <span className="text-[10px] leading-[13px] font-medium text-muted">{h}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------- column 2: feed ------------------------------- */

const Divider = () => <div className="h-px w-full shrink-0 bg-line-soft" />

function Meta({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex h-[22px] items-center justify-between text-[13px] leading-[17px] text-subtle">
      <div className="flex items-center gap-[5px]">{children}</div>
      {right}
    </div>
  )
}

function Badge({ bg, color, icon, children }: { bg: string; color: string; icon?: ReactNode; children: ReactNode }) {
  return (
    <span
      className="flex h-[22.5px] items-center gap-1 rounded-[7px] px-[9px] text-[11px] leading-[14px] font-semibold"
      style={{ background: bg, color }}
    >
      {icon}
      {children}
    </span>
  )
}

function Caption({ children }: { children: ReactNode }) {
  return <p className="text-[16px] leading-5 font-medium">{children}</p>
}

function Cell({ className = '', icon = 24, children }: { className?: string; icon?: number; children?: ReactNode }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-[#d0cecb] ${className}`}>
      <ImageIcon size={icon} color="#6c6c77" />
      {children}
    </div>
  )
}

function Dots({ dots }: { dots: Dot[] }) {
  return (
    <>
      {dots.map(([x, y, s, c, o], i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, background: c, opacity: o }}
        />
      ))}
    </>
  )
}

function UnlockPill({ withIcon }: { withIcon?: boolean }) {
  return (
    <span className="flex h-[38px] items-center gap-[6px] rounded-[10px] bg-white px-4 text-[14px] leading-[18px] font-semibold text-ink">
      {withIcon ? <LockIcon size={14} color="#353241" /> : null}
      Unlock · ₹99
    </span>
  )
}

function DurationChip({ children, className }: { children: ReactNode; className: string }) {
  return (
    <span
      className={`absolute flex h-[24.4px] items-center rounded-[7px] bg-black/55 px-[9px] text-[12px] leading-4 font-semibold text-white ${className}`}
    >
      {children}
    </span>
  )
}

function FeedColumn() {
  return (
    <div className="ml-[23px] flex w-[550px] shrink-0 flex-col gap-[14px] pt-[50px]">
      <div className="flex gap-[10px]">
        <span className="flex h-[38px] items-center rounded-[18px] bg-ink px-4 text-[14px] leading-[18px] font-semibold text-white">
          All
        </span>
        {['Members Only', 'Public'].map((c) => (
          <span
            key={c}
            className="flex h-[38px] items-center rounded-[18px] border border-line bg-white px-4 text-[14px] leading-[18px] font-semibold text-muted"
          >
            {c}
          </span>
        ))}
      </div>
      <span className="text-[15px] leading-6 font-semibold">Recent</span>

      {/* Carousel · 7 images · pinned */}
      <article className="flex flex-col gap-3">
        <Meta>
          <PushPinIcon size={13} color="#6c6c77" />
          <span className="font-semibold">Pinned</span>
          <span className="ml-[5px]">1h ago</span>
        </Meta>
        <div className="flex h-[340px] gap-[3px] overflow-hidden rounded-[16px]">
          <Cell className="w-[319px]" />
          <div className="grid flex-1 grid-cols-2 gap-[3px]">
            <Cell icon={20} />
            <Cell icon={20} />
            <Cell icon={20} />
            <Cell icon={20}>
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-[24px] leading-[31px] font-semibold text-white">
                +3
              </div>
            </Cell>
          </div>
        </div>
        <Caption>Sunday market haul + what’s in my studio bag this week</Caption>
      </article>
      <Divider />

      {/* Text post */}
      <article className="flex flex-col gap-2">
        <Meta>2h ago</Meta>
        <p className="text-[16px] leading-5 font-medium">
          Three things I wish someone told me before my first year of teaching yoga: your body will not look like your
          students’ bodies, rest is a practice not a reward, and the...
        </p>
        <span className="text-[13px] leading-[17px] font-semibold text-ink-strong">see more</span>
      </article>
      <Divider />

      {/* Photo · 3 images */}
      <article className="flex flex-col gap-[6px]">
        <Meta>5h ago</Meta>
        <div className="flex h-[340px] gap-[3px] overflow-hidden rounded-[16px]">
          <Cell className="w-[319px]" />
          <div className="flex flex-1 flex-col gap-[3px]">
            <Cell className="flex-1" />
            <Cell className="flex-1" />
          </div>
        </div>
        <Caption>Studio shoot</Caption>
      </article>
      <Divider />

      {/* Reel · 9:16 */}
      <article className="flex flex-col gap-[6px]">
        <Meta>18h ago</Meta>
        <div className="flex justify-center">
          <div className="relative flex h-[440px] w-[248px] items-center justify-center rounded-[16px] bg-[#242429]">
            <VideoCameraIcon size={26} color="#6c6c77" className="absolute" />
            <span className="relative flex size-[52px] items-center justify-center rounded-full bg-white/92">
              <PlayIcon size={18} color="#353241" weight="fill" />
            </span>
            <DurationChip className="right-[9px] bottom-[11px]">0:48</DurationChip>
          </div>
        </div>
        <Caption>Quick tip: reset your breath before a hard set</Caption>
      </article>
      <Divider />

      {/* Text · new post */}
      <article className="flex flex-col gap-2">
        <Meta
          right={
            <Badge bg="#e6ecff" color="#3753ca">
              New Post
            </Badge>
          }
        >
          20h ago
        </Meta>
        <Caption>“Zone 2 cardio this week — who’s in?”</Caption>
      </article>
      <Divider />

      {/* Video · 16:9 · pay-per-view */}
      <article className="flex flex-col gap-[6px]">
        <Meta
          right={
            <Badge bg="#fce9e9" color="#9c2227" icon={<LockIcon size={11} color="#9c2227" />}>
              PPV
            </Badge>
          }
        >
          2 days ago
        </Meta>
        <div className="relative h-[309px] overflow-hidden rounded-[16px] bg-[#242429]">
          <VideoCameraIcon size={30} color="#6c6c77" className="absolute top-[139.5px] left-[260px]" />
          <div className="absolute inset-0 bg-black/42" />
          <Dots dots={VIDEO_DOTS} />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-[13px]">
            <LockIcon size={24} color="#ffffff" />
            <UnlockPill />
          </div>
          <DurationChip className="top-4 left-4">16:9</DurationChip>
          <DurationChip className="right-[19px] bottom-[11px]">0:32</DurationChip>
        </div>
        <Caption>Full studio walkthrough + gear list (members bonus cut)</Caption>
      </article>
      <Divider />

      {/* Poll */}
      <article className="flex flex-col gap-[10px]">
        <Meta>2d ago</Meta>
        {[
          ['HIIT', 62, 360],
          ['Yoga Flow', 38, 220],
        ].map(([label, pct, w]) => (
          <div
            key={label}
            className="relative flex h-10 items-center justify-between overflow-hidden rounded-[10px] bg-line-soft px-[14px]"
          >
            <div className="absolute inset-y-0 left-0 rounded-[10px]" style={{ width: w, background: tint(14) }} />
            <span className="relative text-[14px] leading-[18px] font-medium">{label}</span>
            <span className="relative text-[13px] leading-[17px] font-semibold text-muted">{pct}%</span>
          </div>
        ))}
        <Caption>Which workout style should I cover next week?</Caption>
      </article>
      <Divider />

      {/* Photo · members · locked */}
      <article className="flex flex-col gap-[6px]">
        <Meta
          right={
            <Badge bg="#fcf2e0" color="#8a5b0a">
              Members
            </Badge>
          }
        >
          4 days ago
        </Meta>
        <div className="flex h-[340px] gap-[3px] overflow-hidden rounded-[16px]">
          <Cell className="w-[319px]">
            <div className="absolute inset-0 bg-black/42" />
            <Dots dots={LOCKED_DOTS} />
            <div className="absolute inset-0 flex items-center justify-center">
              <UnlockPill withIcon />
            </div>
          </Cell>
          <div className="grid flex-1 grid-cols-2 gap-[3px]">
            {[0, 1, 2, 3].map((i) => (
              <Cell key={i} icon={20}>
                <div className="absolute inset-0 bg-black/42" />
              </Cell>
            ))}
          </div>
        </div>
        <Caption>Behind the scenes prepping for next month’s workshop</Caption>
      </article>
      <Divider />

      {/* Audio */}
      <article className="flex flex-col gap-[6px]">
        <Meta>4d ago</Meta>
        <div className="flex h-[60px] items-center gap-[14px] rounded-[14px] bg-line-soft pr-[24px] pl-[11px]">
          <span className="flex size-[38px] shrink-0 items-center justify-center rounded-full bg-ink">
            <PlayIcon size={14} color="#ffffff" weight="fill" />
          </span>
          <div className="flex h-[28px] flex-1 items-center gap-[5px]">
            {WAVE.map((h, i) => (
              <span key={i} className="w-[3px] shrink-0 rounded-[1.5px] bg-subtle" style={{ height: h }} />
            ))}
          </div>
          <span className="text-[13px] leading-[17px] font-semibold text-muted">1:12</span>
        </div>
        <Caption>Voice note: staying consistent when motivation dips</Caption>
      </article>
      <Divider />

      {/* Photo */}
      <article className="flex flex-col gap-[6px]">
        <Meta>6d ago</Meta>
        <img src={coffee} alt="" className="h-[280px] w-full rounded-[16px] object-cover" />
        <Caption>Morning routine flatlay</Caption>
      </article>
      <Divider />
    </div>
  )
}

const WAVE = [
  6, 20, 28, 25, 13, 14, 25, 28, 20, 6, 20, 28, 25, 13, 14, 25, 28, 20, 7, 21, 28, 25, 13, 14, 26, 28, 20, 7, 21, 28,
  24, 12, 15, 26,
]

/* ------------------------- column 3: announcements & plans ------------------------- */

function SideColumn() {
  return (
    <div className="ml-[23px] flex w-[300px] shrink-0 flex-col pt-[30px]">
      <div className="flex flex-col items-center gap-2">
        <div className="pt-5">
          <div
            className="relative h-[280px] w-[300px] overflow-hidden rounded-[24px] text-white"
            style={{ background: 'linear-gradient(180deg, var(--accent) 0%, #1f192f 100%)' }}
          >
            <span className="absolute top-[-80px] left-[160px] size-[220px] rounded-full bg-white/8" />
            <span className="absolute top-5 left-5 flex h-[24.5px] items-center rounded-[8px] bg-white/16 px-[10px] text-[11px] leading-[14px] font-semibold">
              UPCOMING EVENT
            </span>
            <p className="absolute top-[152px] left-5 w-[260px] text-[20px] leading-[25px] font-semibold">
              Live Q&amp;A: Building a
              <br />
              Slow Morning Routine
            </p>
            {/* Figma stacks the date at y218 and the button at y225, so the button overlaps the date's lower half */}
            <span className="absolute top-[218px] left-5 text-[13px] leading-[17px] text-white/75">
              Sun, Aug 24 · 7:00 PM
            </span>
            <span className="absolute top-[225px] left-5 flex h-[34px] items-center rounded-[10px] bg-white px-4 text-[13px] leading-[17px] font-semibold text-ink">
              Set Reminder
            </span>
          </div>
        </div>
        <div className="flex items-center gap-[6px]">
          <span className="h-[6px] w-4 rounded-full bg-ink" />
          <span className="size-[6px] rounded-full bg-line" />
          <span className="size-[6px] rounded-full bg-line" />
        </div>
      </div>

      <div className="mt-[17px] flex flex-col gap-[13px]">
        <div className="flex items-center justify-between">
          <span className="text-[18px] leading-6 font-semibold">Subscriptions</span>
          <span className="text-[13px] leading-[17px] font-semibold text-ink-strong">View all ›</span>
        </div>
        <Plan name="Community" price="₹199" desc="Community posts & Lives" />
        <Plan name="Inner Circle" price="₹599" desc="Everything + 1:1 access" />
      </div>
    </div>
  )
}

function Plan({ name, price, desc }: { name: string; price: string; desc: string }) {
  return (
    <div className="flex flex-col gap-[9px] rounded-[16px] border border-line bg-chip p-5">
      <div className="flex flex-col gap-[5px]">
        <span className="text-[16px] leading-5 font-semibold">{name}</span>
        <span className="flex items-baseline gap-[2px]">
          <span className="text-[22px] leading-[29px] font-semibold">{price}</span>
          <span className="text-[13px] leading-[17px] text-subtle">/mo</span>
        </span>
      </div>
      <span className="text-[13px] leading-[17px] text-muted">{desc}</span>
      <span className="flex h-[49.5px] items-center justify-center rounded-[8px] bg-[var(--accent)] text-[16px] leading-6 font-semibold text-white">
        Subscribe
      </span>
    </div>
  )
}

/* ---------------------------------- footer --------------------------------- */

function SiteFooter() {
  return (
    <footer className="absolute top-[3532px] left-0 h-[172px] w-full border-t border-line bg-white px-20">
      <div className="mt-8 flex h-8 items-center justify-between">
        <span className="flex items-center gap-2 text-[14px] leading-[18px] font-semibold text-muted">
          <LightningIcon size={16} color="#5f5f69" /> Powered by Creator-O
        </span>
        <span className="flex items-center gap-3">
          {[instagram, youtube, tiktok].map((src) => (
            <img key={src} src={src} alt="" className="size-5" />
          ))}
          <span className="ml-1 text-[14px] leading-[18px] font-semibold">2.4K Subscribers</span>
        </span>
      </div>
      <div className="mt-6 h-px bg-line-soft" />
      <div className="mt-[17px] flex items-center justify-between">
        <span className="text-[13px] leading-[17px] text-subtle">© 2026 Maya Chen · creators.app/mayachen</span>
        <span className="flex h-[42px] items-center rounded-[10px] border border-line bg-chip px-5 text-[14px] leading-[18px] font-semibold">
          Create your own website
        </span>
      </div>
    </footer>
  )
}

/** The dark "Create your own website" badge that floats over the preview. */
export function StickyBadge() {
  return (
    <span className="flex h-11 items-center gap-2 rounded-full bg-ink px-[18px] text-[14px] leading-[18px] font-semibold whitespace-nowrap text-white shadow-[0_6px_16px_rgba(0,0,0,0.18)]">
      <SparkleIcon size={15} color="#ffffff" /> Create your own website
    </span>
  )
}
