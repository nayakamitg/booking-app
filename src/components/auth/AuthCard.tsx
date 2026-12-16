import { ArrowLeftIcon } from '@phosphor-icons/react'
import type { FormEvent, ReactNode } from 'react'

const CARD = 'w-[560px] max-w-full rounded-[24px] border border-line bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)]'

/** Bare Figma "Auth Card" (560 wide, radius 24) — used by 3a which has its own sections. */
export function AuthCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`${CARD} animate-pop-in ${className}`}>{children}</div>
}

/** Auth Card with the step layout (padding 48, gap 24) used by 3b, 3c, 3e and recovery. */
export function StepCard({ children, onSubmit }: { children: ReactNode; onSubmit?: (e: FormEvent) => void }) {
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit?.(e)
      }}
      className={`${CARD} animate-pop-in flex flex-col gap-6 p-12 max-sm:gap-5 max-sm:p-6`}
    >
      {children}
    </form>
  )
}

export function BackButton({ onClick, label = 'Back' }: { onClick: () => void; label?: string }) {
  return (
    <div className="flex h-4 items-center">
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className="-m-1 rounded p-1 outline-none hover:bg-chip focus-visible:ring-2 focus-visible:ring-ink/20"
      >
        <ArrowLeftIcon size={16} color="#353241" className="block" />
      </button>
    </div>
  )
}

/** Grey chip showing the email being used, with an "Edit" action. */
export function EmailChip({ email, onEdit }: { email: string; onEdit: () => void }) {
  return (
    <div className="flex h-14 items-center justify-between gap-4 rounded-[8px] bg-chip px-4">
      <span className="truncate font-geist text-[16px] leading-6 text-ink">{email}</span>
      <button
        type="button"
        onClick={onEdit}
        className="shrink-0 rounded font-geist text-[16px] leading-6 font-semibold text-ink-strong outline-none hover:underline focus-visible:underline"
      >
        Edit
      </button>
    </div>
  )
}

export function StepHeading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="font-geist text-[18px] leading-7 font-medium text-ink">{title}</h1>
      <p className="font-geist text-[16px] leading-6 text-muted">{children}</p>
    </div>
  )
}
