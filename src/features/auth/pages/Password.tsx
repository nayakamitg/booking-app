import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AuthShell } from '@/features/auth/components/AuthShell'
import { BackButton, EmailChip, StepCard, StepHeading } from '@/features/auth/components/AuthCard'
import { PrimaryButton } from '@/components/ui/Button'
import { FieldError, TextField } from '@/components/ui/TextField'
import { EXISTING_EMAIL, useAuthFlow } from '@/features/auth/authFlow'
import { PEOPLE } from '@/assets/people'
import { PATHS } from '@/config/paths'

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
    localStorage.setItem(
      'userData',
      JSON.stringify({
        name: `Ananya Rao`,
        photo: PEOPLE.ananya.src,
        email: 'aanya@example.com',
        isAuthenticated: true,
      }),
    )
    navigate(PATHS.bookings)
  }

  return (
    <AuthShell top={251}>
      <StepCard onSubmit={submit}>
        <BackButton onClick={() => navigate(PATHS.signIn)} />
        <EmailChip email={email} onEdit={() => navigate(PATHS.signIn)} />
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
              to={PATHS.resetPassword}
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
