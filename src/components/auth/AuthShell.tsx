import type { CSSProperties, ReactNode } from 'react'
import landingShot from '../../assets/img/auth-bg.png'

type Props = {
  children: ReactNode
  variant?: 'entry' | 'step'
  /** Card top in the 1440×960 frame; kept fixed across states so error messages grow the card downwards. */
  top: number
}

export function AuthShell({ children, variant = 'step', top }: Props) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-white">
      <img
        src={landingShot}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full object-cover select-none"
      />
      <div
        aria-hidden
        className={`absolute inset-0 ${
          variant === 'entry' ? 'bg-white/80 backdrop-blur-[2px]' : 'bg-white/50 backdrop-blur-[7px]'
        }`}
      />
      <div
        className="relative z-10 flex min-h-screen items-start justify-center px-6 pt-(--card-top) pb-10 max-sm:px-4 max-sm:pt-6"
        style={{ '--card-top': `max(24px, calc(${top}px + (100vh - 960px) / 2))` } as CSSProperties}
      >
        {children}
      </div>
    </div>
  )
}
