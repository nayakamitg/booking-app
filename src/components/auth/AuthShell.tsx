import type { CSSProperties, ReactNode } from 'react'
import landingShot from '../../assets/img/auth-bg.png'

type Props = {
  children: ReactNode
  /**
   * `entry`  – first screen (3a): landing screenshot under white 80% + blur (Figma BB r4).
   * `step`   – later steps: landing screenshot under white 50% + blur (Figma "Desktop - 2", BB r18.6).
   * Figma background-blur radii render softer than CSS blur(), so the CSS values are tuned by eye.
   */
  variant?: 'entry' | 'step'
  /**
   * Card top offset (px) in the 1440×960 Figma frame. Figma keeps the card at a fixed y across
   * a screen's states (e.g. the error variant grows downwards), so we anchor it the same way and
   * shift by half the extra viewport height on taller/shorter screens. Phones use a fixed 24px.
   */
  top: number
}

/** Full-screen blurred backdrop used by every login / onboarding screen. */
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
