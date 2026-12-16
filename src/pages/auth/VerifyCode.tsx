import { useEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AuthShell } from '../../components/auth/AuthShell'
import { BackButton, StepCard, StepHeading } from '../../components/auth/AuthCard'
import { PrimaryButton } from '../../components/ui/Button'
import { FieldError } from '../../components/ui/TextField'
import { WRONG_OTP, useAuthFlow } from '../../lib/authFlow'

const LENGTH = 6
const RESEND_SECONDS = 30
const DESIGN_CODE = '482916'

/**
 * 3e — OTP Verification (ACC-004).
 * Figma states: empty, filled, incorrect code. Deep links: ?state=filled | error.
 * Demo rule: 000000 is rejected, any other 6-digit code verifies.
 */
export default function VerifyCode() {
  const navigate = useNavigate()
  const flow = useAuthFlow()
  const [params] = useSearchParams()
  const demo = params.get('state')
  const phone = flow.phone || '+91 98765 43210'

  const [digits, setDigits] = useState<string[]>(() =>
    demo === 'filled' || demo === 'error' ? DESIGN_CODE.split('') : Array(LENGTH).fill(''),
  )
  const [error, setError] = useState(demo === 'error')
  const [seconds, setSeconds] = useState(RESEND_SECONDS)
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (!demo) inputs.current[0]?.focus()
  }, [demo])

  useEffect(() => {
    if (seconds <= 0 || demo) return
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds, demo])

  const code = digits.join('')
  const complete = code.length === LENGTH

  const setAt = (index: number, value: string) => {
    setDigits((prev) => {
      const next = [...prev]
      next[index] = value
      return next
    })
    setError(false)
  }

  const fillFrom = (start: number, text: string) => {
    const clean = text.replace(/\D/g, '').slice(0, LENGTH - start)
    if (!clean) return
    setDigits((prev) => {
      const next = [...prev]
      clean.split('').forEach((d, i) => (next[start + i] = d))
      return next
    })
    setError(false)
    inputs.current[Math.min(start + clean.length, LENGTH - 1)]?.focus()
  }

  const onKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault()
      if (digits[i]) setAt(i, '')
      else if (i > 0) {
        setAt(i - 1, '')
        inputs.current[i - 1]?.focus()
      }
    } else if (e.key === 'ArrowLeft' && i > 0) {
      inputs.current[i - 1]?.focus()
    } else if (e.key === 'ArrowRight' && i < LENGTH - 1) {
      inputs.current[i + 1]?.focus()
    }
  }

  const onPaste = (i: number, e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    fillFrom(i, e.clipboardData.getData('text'))
  }

  const submit = () => {
    if (!complete) return
    if (code === WRONG_OTP) {
      setError(true)
      return
    }
    navigate('/onboarding/profile')
  }

  const mmss = `00:${String(Math.max(seconds, 0)).padStart(2, '0')}`

  return (
    <AuthShell top={287}>
      <StepCard onSubmit={submit}>
        <BackButton onClick={() => navigate('/signin?mode=phone')} />
        <StepHeading title="Enter verification code">We sent a 6-digit code to {phone}.</StepHeading>

        <div className="flex justify-between max-sm:gap-2" role="group" aria-label="Verification code">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                inputs.current[i] = el
              }}
              value={d}
              inputMode="numeric"
              autoComplete={i === 0 ? 'one-time-code' : 'off'}
              aria-label={`Digit ${i + 1}`}
              aria-invalid={error || undefined}
              onKeyDown={(e) => onKeyDown(i, e)}
              onPaste={(e) => onPaste(i, e)}
              onFocus={(e) => e.target.select()}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, '')
                if (!v) return
                if (v.length > 1) return fillFrom(i, v)
                setAt(i, v)
                if (i < LENGTH - 1) inputs.current[i + 1]?.focus()
              }}
              className={`size-14 rounded-[8px] bg-white max-sm:h-12 max-sm:w-auto max-sm:min-w-0 max-sm:flex-1 text-center font-inter text-[20px] leading-6 font-medium caret-ink outline-none transition-[border-color,box-shadow] ${
                error
                  ? 'border-[1.5px] border-danger text-danger'
                  : 'border border-line text-ink-deep hover:border-[#cfcdd6] focus:border-[#a6a6ad] focus:shadow-[0_0_0_3px_rgba(53,50,65,0.06)]'
              }`}
            />
          ))}
        </div>

        {error ? <FieldError>That code didn&apos;t match. Try again.</FieldError> : null}

        <div className="flex items-start justify-center gap-1 font-geist text-[12px] leading-4">
          <span className="text-muted">Didn&apos;t get a code?</span>
          {seconds > 0 || demo ? (
            <span className="text-ink" aria-live="polite">
              Resend in {demo ? '00:30' : mmss}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => {
                setSeconds(RESEND_SECONDS)
                setDigits(Array(LENGTH).fill(''))
                setError(false)
                inputs.current[0]?.focus()
              }}
              className="rounded font-semibold text-ink-strong outline-none hover:underline focus-visible:underline"
            >
              Resend code
            </button>
          )}
        </div>

        <PrimaryButton type="submit" disabled={!complete}>
          Verify
        </PrimaryButton>
      </StepCard>
    </AuthShell>
  )
}
