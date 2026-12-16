import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AuthShell } from '../../components/auth/AuthShell'
import { BackButton, EmailChip, StepCard, StepHeading } from '../../components/auth/AuthCard'
import { PrimaryButton } from '../../components/ui/Button'
import { FieldError, TextField } from '../../components/ui/TextField'
import { EXISTING_EMAIL, useAuthFlow } from '../../lib/authFlow'

/**
 * 3b — Continue with Email (Existing Account).
 * Figma states: default, filled, incorrect password. Deep links: ?state=filled | error.
 * Demo rule: any password of 8+ characters signs in; shorter ones are "incorrect".
 */
export default function Password() {
  const navigate = useNavigate()
  const flow = useAuthFlow()
  const [params] = useSearchParams()
  const demo = params.get('state')
  const email = flow.email || EXISTING_EMAIL

  const [password, setPassword] = useState(demo === 'filled' || demo === 'error' ? 'secret12' : '')
  const [error, setError] = useState(demo === 'error')
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!demo) ref.current?.focus()
  }, [demo])

  const submit = () => {
    if (!password) return
    if (password.length < 8) {
      setError(true)
      ref.current?.focus()
      return
    }
    navigate('/bookings')
  }

  return (
    <AuthShell top={251}>
      <StepCard onSubmit={submit}>
        <BackButton onClick={() => navigate('/signin')} />
        <EmailChip email={email} onEdit={() => navigate('/signin')} />
        <StepHeading title="Enter your password">Welcome back! Enter your password to continue.</StepHeading>

        <div className="flex flex-col gap-2">
          <TextField
            ref={ref}
            revealable
            autoComplete="current-password"
            placeholder="Enter your password"
            aria-label="Password"
            value={password}
            error={error}
            onChange={(e) => {
              setPassword(e.target.value)
              setError(false)
            }}
          />
          {error ? <FieldError>Incorrect password. Try again or reset it.</FieldError> : null}
          <div className="flex justify-end">
            <Link
              to="/signin/reset-password"
              className="font-geist text-[16px] leading-6 font-semibold text-ink-strong outline-none hover:underline focus-visible:underline"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <PrimaryButton type="submit" disabled={!password}>
          Log In
        </PrimaryButton>
      </StepCard>
    </AuthShell>
  )
}
