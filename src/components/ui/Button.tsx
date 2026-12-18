import type { ButtonHTMLAttributes } from 'react'

type Tone = 'dark' | 'brand' | 'muted'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: Tone
  font?: 'geist' | 'inter'
}

const TONES: Record<Tone, string> = {
  dark: 'bg-ink-strong hover:bg-[#2b2a32]',
  brand: 'bg-brand hover:bg-[#4b22ee]',
  muted: 'bg-[#8a8a94] hover:bg-[#7c7c86]',
}

export function PrimaryButton({ tone = 'dark', font = 'geist', className = '', disabled, children, ...rest }: Props) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={`flex h-12 w-full shrink-0 items-center justify-center rounded-[8px] px-6 py-2 text-[16px] leading-6 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ink-strong/25 focus-visible:ring-offset-2 ${
        font === 'geist' ? 'font-geist font-semibold' : 'font-inter font-medium'
      } ${disabled ? 'bg-disabled text-disabled-ink' : `${TONES[tone]} text-white`} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
