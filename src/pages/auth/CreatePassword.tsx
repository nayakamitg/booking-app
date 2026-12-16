import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AuthShell } from '../../components/auth/AuthShell'
import { BackButton, EmailChip, StepCard, StepHeading } from '../../components/auth/AuthCard'
import { PrimaryButton } from '../../components/ui/Button'
import { FieldError, TextField } from '../../components/ui/TextField'
import { isStrongPassword, useAuthFlow } from '../../lib/authFlow'

/**
 * 3c — Continue with Email (New Account).
 * Figma states: default, filled (valid), weak password. Deep links: ?state=filled | error.
 * The button only enables for a strong password; the weak-password message shows once the
 * field loses focus (or Enter is pressed) with an invalid value.
 */
export default function CreatePassword() {
  const navigate = useNavigate()
  const flow = useAuthFlow()
  const [params] = useSearchParams()
  const demo = params.get('state')
  const email = flow.email || 'new.creator@example.com'

  const [password, setPassword] = useState(demo === 'filled' ? 'Creator@26' : demo === 'error' ? 'weak123' : '')
  const [touched, setTouched] = useState(demo === 'error')
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!demo) ref.current?.focus()
  }, [demo])

  const strong = isStrongPassword(password)
  const showError = touched && password.length > 0 && !strong

  const submit = () => {
    if (!strong) {
      setTouched(true)
      return
    }
    navigate('/onboarding/profile')
  }

  return (
    <AuthShell top={267}>
      <StepCard onSubmit={submit}>
        <BackButton onClick={() => navigate('/signin')} />
        <EmailChip email={email} onEdit={() => navigate('/signin')} />
        <StepHeading title="Create a password">You&apos;re creating a new Creators.app account.</StepHeading>

        <div className="flex flex-col gap-3">
          <TextField
            ref={ref}
            revealable
            defaultShown={demo === 'error'}
            autoComplete="new-password"
            placeholder="Create a password"
            aria-label="Password"
            value={password}
            error={showError}
            errorWidth={1}
            aria-describedby="password-rules"
            onBlur={() => setTouched(true)}
            onChange={(e) => {
              setPassword(e.target.value)
              setTouched(false)
            }}
          />
          {showError ? (
            <FieldError id="password-rules" nowrap>
              Password must be 8+ characters and include a letter, a number, and a symbol.
            </FieldError>
          ) : (
            <p id="password-rules" className="font-inter text-[12px] leading-[15px] text-subtle">
              Use 8+ characters with a mix of letters, numbers &amp; symbols.
            </p>
          )}
        </div>

        <PrimaryButton type="submit" disabled={!strong}>
          Create Account
        </PrimaryButton>
      </StepCard>
    </AuthShell>
  )
}
