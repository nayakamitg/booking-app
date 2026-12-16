import { DeviceMobileIcon, EnvelopeIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import appleIcon from '../../assets/icons/apple.svg'
import googleIcon from '../../assets/icons/google.svg'
import brandMark from '../../assets/img/brand-mark.png'
import { AuthCard } from '../../components/auth/AuthCard'
import { AuthShell } from '../../components/auth/AuthShell'
import { PrimaryButton } from '../../components/ui/Button'
import { FieldError, TextField } from '../../components/ui/TextField'
import { EXISTING_EMAIL, formatIndianPhone, isValidEmail, updateFlow, useAuthFlow } from '../../lib/authFlow'

type Mode = 'email' | 'phone'

/**
 * 3a — Sign In or Sign Up (ACC-001 / ACC-001a).
 * Figma states: default, filled, invalid-email error, phone default, phone filled.
 * Deep links: ?mode=phone, ?state=filled | error.
 */
export default function SignIn() {
  const navigate = useNavigate()
  const flow = useAuthFlow()
  const [params] = useSearchParams()
  const demo = params.get('state')

  const [mode, setMode] = useState<Mode>(params.get('mode') === 'phone' ? 'phone' : 'email')
  const [email, setEmail] = useState(() =>
    demo === 'filled' ? EXISTING_EMAIL : demo === 'error' ? 'aanya.kapoor' : flow.email,
  )
  const [phoneDigits, setPhoneDigits] = useState(() =>
    demo === 'filled' ? '9876543210' : flow.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, ''),
  )
  const [emailError, setEmailError] = useState(demo === 'error')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!demo) inputRef.current?.focus()
  }, [mode, demo])

  const switchMode = () => {
    setMode((m) => (m === 'email' ? 'phone' : 'email'))
    setEmailError(false)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (mode === 'email') {
      if (!email.trim()) return
      if (!isValidEmail(email)) {
        setEmailError(true)
        inputRef.current?.focus()
        return
      }
      const value = email.trim().toLowerCase()
      updateFlow({ email: value })
      navigate(value === EXISTING_EMAIL ? '/signin/password' : '/signin/create-password')
    } else {
      if (phoneDigits.length !== 10) return
      updateFlow({ phone: formatIndianPhone(phoneDigits) })
      navigate('/signin/verify')
    }
  }

  const canSubmit = mode === 'email' ? email.trim().length > 0 : phoneDigits.length === 10

  return (
    <AuthShell variant="entry" top={mode === 'email' ? 174.5 : 262}>
      <AuthCard className="flex flex-col">
        <form
          noValidate
          onSubmit={submit}
          className="flex flex-col items-center gap-6 px-12 pt-12 pb-8 max-sm:gap-5 max-sm:px-6 max-sm:pt-8 max-sm:pb-6"
        >
          <img
            src={brandMark}
            alt="Creators.app"
            width={72}
            height={72}
            className="size-[72px] rounded-full object-cover"
          />

          <div className="flex w-full flex-col gap-1 text-center">
            <h1 className="font-geist text-[20px] leading-7 font-semibold text-ink">Welcome to Creators.app</h1>
            <p className="font-geist text-[16px] leading-6 text-muted">Please sign in or sign up below.</p>
          </div>

          <div className="flex w-full items-center justify-between">
            <label htmlFor="signin-field" className="font-geist text-[16px] leading-6 font-semibold text-ink">
              {mode === 'email' ? 'Email' : 'Mobile number'}
            </label>
            <button
              type="button"
              onClick={switchMode}
              className="flex items-center gap-[6px] rounded font-geist text-[16px] leading-6 font-semibold text-muted outline-none hover:text-ink focus-visible:text-ink"
            >
              {mode === 'email' ? (
                <DeviceMobileIcon size={16} color="#353241" />
              ) : (
                <EnvelopeIcon size={16} color="#353241" />
              )}
              {mode === 'email' ? 'Use Mobile Number' : 'Use Email'}
            </button>
          </div>

          {mode === 'email' ? (
            <TextField
              key="email"
              id="signin-field"
              ref={inputRef}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@email.com"
              value={email}
              error={emailError}
              aria-describedby={emailError ? 'email-error' : undefined}
              className={emailError ? '[&_input]:text-ink-deep' : ''}
              onChange={(e) => {
                setEmail(e.target.value)
                setEmailError(false)
              }}
            />
          ) : (
            <TextField
              key="phone"
              id="signin-field"
              ref={inputRef}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="+91 00000 00000"
              value={formatIndianPhone(phoneDigits)}
              onChange={(e) => {
                const raw = e.target.value.replace(/^\+91\s?/, '')
                setPhoneDigits(raw.replace(/\D/g, '').slice(0, 10))
              }}
            />
          )}

          {mode === 'email' && emailError ? (
            <FieldError id="email-error" className="w-full">
              Please enter a valid email address.
            </FieldError>
          ) : null}

          <PrimaryButton type="submit" disabled={!canSubmit}>
            {mode === 'email' ? 'Continue with Email' : 'Send Code'}
          </PrimaryButton>
        </form>

        <div className="h-px w-full bg-line-soft" />

        {mode === 'email' ? (
          <div className="flex flex-col gap-3 px-12 pt-8 pb-12 max-sm:px-6 max-sm:pt-6 max-sm:pb-8">
            <SocialButton
              icon={googleIcon}
              label="Sign in with Google"
              onClick={() => navigate('/onboarding/profile')}
            />
            <SocialButton icon={appleIcon} label="Sign in with Apple" onClick={() => navigate('/onboarding/profile')} />
          </div>
        ) : null}
      </AuthCard>
    </AuthShell>
  )
}

function SocialButton({ icon, label, onClick }: { icon: string; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-[42px] w-full items-center justify-center gap-[10px] rounded-[12px] border border-line bg-soft px-6 font-geist text-[16px] leading-6 font-semibold text-ink transition-colors outline-none hover:bg-[#f3f3f0] focus-visible:ring-2 focus-visible:ring-ink/15"
    >
      <img src={icon} alt="" width={20} height={20} className="size-5" />
      {label}
    </button>
  )
}
