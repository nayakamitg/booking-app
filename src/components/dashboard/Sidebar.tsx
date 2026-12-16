import {
  BookOpenIcon,
  CalendarIcon,
  CaretDownIcon,
  CaretRightIcon,
  CaretUpIcon,
  ChartBarIcon,
  ChatCircleDotsIcon,
  HandshakeIcon,
  HouseIcon,
  ImagesIcon,
  LightningIcon,
  WalletIcon,
  type Icon,
} from '@phosphor-icons/react'
import { Link, useLocation } from 'react-router-dom'
import { InitialAvatar } from '../ui/Avatar'

type NavItem = {
  label: string
  icon: Icon
  to?: string
  badge?: number
}

const SECTIONS: { title: string; items: NavItem[] }[] = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Home', icon: HouseIcon },
      { label: 'Bookings', icon: CalendarIcon, to: '/bookings' },
      { label: 'Messages', icon: ChatCircleDotsIcon },
      { label: 'Analytics', icon: ChartBarIcon },
    ],
  },
  {
    title: 'MAIN',
    items: [
      { label: 'Brands & Work', icon: HandshakeIcon, badge: 3 },
      { label: 'DM Automation', icon: LightningIcon },
      { label: 'Scheduling Posts', icon: ImagesIcon },
    ],
  },
  {
    title: 'MORE',
    items: [
      { label: 'Wallet & Earnings', icon: WalletIcon },
      { label: 'Learn & Earn', icon: BookOpenIcon },
    ],
  },
]

function SectionLabel({ children, inset = true }: { children: string; inset?: boolean }) {
  return (
    <div className={`pt-1 pb-[6px] ${inset ? 'pl-[10px]' : ''}`}>
      <p className="font-geist text-[12px] leading-4 text-subtle">{children}</p>
    </div>
  )
}

/** Items missing from the older sidebar drawn in C25, C26, C26b, C40 and C40b. */
const LEGACY_HIDDEN = new Set(['DM Automation', 'Learn & Earn'])

export type SidebarVariant = 'current' | 'legacy'

function NavRow({
  item,
  active,
  legacy,
  onNavigate,
}: {
  item: NavItem
  active: boolean
  legacy: boolean
  onNavigate?: () => void
}) {
  const Icon = item.icon
  const body = (
    <>
      <span className="flex items-center gap-[10px]">
        <Icon size={16} color="#353241" />
        <span className="font-geist text-[16px] leading-6 text-ink">{item.label}</span>
      </span>
      {item.badge ? (
        <span className="flex size-[18px] items-center justify-center rounded-full bg-danger-soft font-geist text-[12px] leading-4 text-white">
          {item.badge}
        </span>
      ) : null}
    </>
  )
  const cls = `flex w-full items-center justify-between rounded-[8px] px-[10px] py-[9px] text-left transition-colors ${
    legacy
      ? active
        ? 'bg-line-soft'
        : 'hover:bg-soft'
      : active
        ? 'border border-line bg-white'
        : 'border border-transparent hover:bg-white/70'
  }`
  return item.to ? (
    <Link to={item.to} className={cls} aria-current={active ? 'page' : undefined} onClick={onNavigate}>
      {body}
    </Link>
  ) : (
    <button type="button" className={cls}>
      {body}
    </button>
  )
}

/**
 * Creator dashboard sidebar (Figma "Sidebar", 266 × 1024).
 * `legacy` is the earlier version some availability frames still use: white background,
 * #fafaf8 / #e3e0db pills, a filled #f0eeeb active row, and no DM Automation / Learn & Earn.
 */
export function Sidebar({
  variant = 'current',
  mode = 'docked',
  onNavigate,
}: {
  variant?: SidebarVariant
  /** `docked`: the desktop column (hidden below 1024px). `drawer`: the slide-in menu on tablet/phone. */
  mode?: 'docked' | 'drawer'
  /** Called when a nav link is followed, so the drawer can close. */
  onNavigate?: () => void
}) {
  const { pathname } = useLocation()
  const legacy = variant === 'legacy'
  const pill = legacy ? 'border-[#e3e0db] bg-soft' : 'border-line bg-white'
  const frame =
    mode === 'docked'
      ? 'sticky top-0 h-screen min-h-[720px] max-lg:hidden'
      : 'h-full min-h-0 shadow-[8px_0_32px_rgba(0,0,0,0.16)]'

  return (
    <aside
      className={`flex w-[266px] shrink-0 flex-col gap-5 overflow-y-auto border-r border-[#c0bebc] px-5 py-6 scrollbar-none ${frame} ${legacy ? 'bg-white' : 'bg-canvas'}`}
    >
      <Link to="/" className="flex items-center gap-2 self-start">
        <span className="size-6 rounded-[6px] bg-ink-strong" />
        <span className="font-geist text-[16px] leading-6 font-semibold text-ink">Creators.app</span>
      </Link>

      <div className="flex flex-col gap-2">
        <SectionLabel inset={false}>YOUR WEBSITE</SectionLabel>
        <button
          type="button"
          className={`relative flex h-14 w-[224px] items-center rounded-[12px] border pl-3 text-left transition-colors hover:bg-soft ${pill}`}
        >
          <InitialAvatar initials="AK" size={32} />
          <span className="ml-[10px] font-manrope text-[13px] font-medium text-ink">creators.app/aanya</span>
          <CaretRightIcon size={16} color="#353241" className="absolute top-[19px] right-3" />
        </button>
      </div>

      {SECTIONS.map((section) => (
        <nav key={section.title} className="flex w-[224px] flex-col gap-[2px]">
          <SectionLabel>{section.title}</SectionLabel>
          {section.items
            .filter((item) => !legacy || !LEGACY_HIDDEN.has(item.label))
            .map((item) => (
              <NavRow
                key={item.label}
                item={item}
                legacy={legacy}
                onNavigate={onNavigate}
                active={!!item.to && pathname.startsWith(item.to)}
              />
            ))}
        </nav>
      ))}

      <div className="flex-1" />

      <button
        type="button"
        className={`flex h-[63px] w-[224px] shrink-0 items-center justify-between rounded-[12px] border px-[10px] py-[9px] text-left transition-colors hover:bg-soft ${pill}`}
      >
        <InitialAvatar initials="KD" size={32} />
        <span className="ml-3 flex w-[130px] flex-col">
          <span className="truncate font-manrope text-[14px] leading-6 font-semibold text-ink">Karina Dang</span>
          <span className="truncate font-manrope text-[11px] leading-4 text-subtle">karinadang.design@gmail.com</span>
        </span>
        <span className="flex flex-col items-center gap-px">
          <CaretUpIcon size={16} color="#353241" className="-mb-[8px]" />
          <CaretDownIcon size={16} color="#353241" />
        </span>
      </button>
    </aside>
  )
}
