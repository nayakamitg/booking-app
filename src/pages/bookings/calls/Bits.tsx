import { PhoneIcon, VideoCameraIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { PhotoAvatar } from '../../../components/ui/Avatar'
import type { PersonKey } from '../../../assets/people'
import type { CallKind } from './data'

type LetterAvatarProps = {
  letter: string
  size: number
  fontSize: number
  lineHeight: number
  /** Dark variant used on the "Next call" card. */
  dark?: boolean
}

/** Initial bubble (Figma "Avatar" frames: #f5f6f9 circle, SemiBold initial). */
export function LetterAvatar({ letter, size, fontSize, lineHeight, dark = false }: LetterAvatarProps) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold ${
        dark ? 'bg-[#2e2d34] text-white' : 'bg-[#f5f6f9] text-ink'
      }`}
      style={{ width: size, height: size, fontSize, lineHeight: `${lineHeight}px` }}
    >
      {letter}
    </span>
  )
}

/** 24px avatar in lists: photo in C1, initial bubble in the other frames. */
export function ListAvatar({ photo, person, initial }: { photo: boolean; person: PersonKey; initial: string }) {
  return photo ? (
    <PhotoAvatar person={person} size={24} />
  ) : (
    <LetterAvatar letter={initial} size={24} fontSize={13} lineHeight={17} />
  )
}

type KindIconProps = { kind: CallKind; size: number; color?: string; className?: string }

export function KindIcon({ kind, size, color = '#353241', className = '' }: KindIconProps) {
  const Icon = kind === 'video' ? VideoCameraIcon : PhoneIcon
  return <Icon size={size} color={color} className={`shrink-0 ${className}`} aria-hidden />
}

type SectionHeadProps = { id: string; title: string; count: number; hint?: string }

/** "NEEDS YOUR RESPONSE  [2]  ……  hint" row. */
export function SectionHead({ id, title, count, hint }: SectionHeadProps) {
  return (
    <div className="flex h-[18px] items-center gap-2 max-sm:h-auto max-sm:flex-wrap max-sm:gap-y-1">
      <h2 id={id} className="text-[11px] leading-[14px] font-semibold tracking-[0.6px] whitespace-nowrap text-muted">
        {title}
      </h2>
      <span className="flex h-[18px] shrink-0 items-center rounded-full bg-[#f5f6f9] px-[7px] text-[11px] leading-[14px] font-semibold text-ink-strong">
        {count}
      </span>
      {hint ? (
        <>
          <span className="min-w-0 flex-1 max-sm:hidden" />
          <p className="truncate text-[12px] leading-4 text-faint max-sm:basis-full max-sm:whitespace-normal">{hint}</p>
        </>
      ) : null}
    </div>
  )
}

/** Quiet empty state used when a list has been cleared. */
export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="animate-fade-in flex flex-col gap-1 px-5 py-6">
      <p className="text-[14px] leading-[18px] font-semibold text-ink-strong">{title}</p>
      <p className="text-[13px] leading-[17px] text-muted">{children}</p>
    </div>
  )
}
