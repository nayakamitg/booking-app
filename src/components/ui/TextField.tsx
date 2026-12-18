import { EyeIcon, EyeSlashIcon, WarningIcon } from '@phosphor-icons/react'
import { forwardRef, useState, type InputHTMLAttributes, type ReactNode } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & {
  error?: boolean
  errorWidth?: 1 | 1.5
  font?: 'geist' | 'inter'
  revealable?: boolean
  defaultShown?: boolean
}

export const TextField = forwardRef<HTMLInputElement, Props>(function TextField(
  { error, errorWidth = 1.5, font = 'geist', revealable, defaultShown = false, className = '', type = 'text', ...rest },
  ref,
) {
  const [shown, setShown] = useState(defaultShown)
  const inputType = revealable ? (shown ? 'text' : 'password') : type

  return (
    <div className={`relative w-full ${className}`}>
      <input
        ref={ref}
        type={inputType}
        aria-invalid={error || undefined}
        className={`block h-14 w-full rounded-[8px] bg-white px-4 text-[16px] leading-6 text-ink transition-[border-color,box-shadow] outline-none ${
          font === 'geist' ? 'font-geist' : 'font-inter'
        } ${revealable ? 'pr-12' : ''} ${
          error
            ? errorWidth === 1.5
              ? 'border-[1.5px] border-danger'
              : 'border border-danger'
            : 'border border-line hover:border-[#cfcdd6] focus:border-[#a6a6ad] focus:shadow-[0_0_0_3px_rgba(53,50,65,0.06)]'
        }`}
        {...rest}
      />
      {revealable ? (
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          aria-label={shown ? 'Hide password' : 'Show password'}
          className="absolute top-[18px] right-4 flex size-5 items-center justify-center rounded-sm text-ink outline-none hover:opacity-70 focus-visible:ring-2 focus-visible:ring-ink/20"
        >
          {shown ? <EyeSlashIcon size={20} color="#353241" /> : <EyeIcon size={20} color="#353241" />}
        </button>
      ) : null}
    </div>
  )
})

export function FieldError({
  children,
  color = '#db332e',
  iconSize = 14,
  className = '',
  id,
  nowrap,
}: {
  children: ReactNode
  nowrap?: boolean
  color?: string
  iconSize?: number
  className?: string
  id?: string
}) {
  return (
    <p
      id={id}
      role="alert"
      className={`flex items-center gap-[6px] font-inter text-[12px] leading-[15px] ${className}`}
      style={{ color }}
    >
      <WarningIcon size={iconSize} color={color} className="shrink-0" />
      <span className={nowrap ? 'sm:whitespace-nowrap' : undefined}>{children}</span>
    </p>
  )
}
