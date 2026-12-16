import { useNavigate } from 'react-router-dom'
import { AuthShell } from '../../components/auth/AuthShell'
import { BackButton, EmailChip, StepCard, StepHeading } from '../../components/auth/AuthCard'
import { PrimaryButton } from '../../components/ui/Button'
import { EXISTING_EMAIL, useAuthFlow } from '../../lib/authFlow'

/** 3b-recovery-2 — Check Your Inbox, ACC-006. */
export default function CheckInbox() {
  const navigate = useNavigate()
  const flow = useAuthFlow()
  const email = flow.email || EXISTING_EMAIL

  return (
    <AuthShell top={251}>
      <StepCard onSubmit={() => navigate('/signin/password')}>
        <BackButton onClick={() => navigate('/signin/reset-password')} />
        <EmailChip email={email} onEdit={() => navigate('/signin')} />
        <StepHeading title="Check your inbox">We&apos;ve sent a password reset link to {email}.</StepHeading>
        <PrimaryButton type="submit">Back to Log In</PrimaryButton>
        <p className="font-inter text-[13px] leading-4 text-subtle">
          Didn&apos;t get it?{' '}
          <button
            type="button"
            onClick={() => navigate('/signin/reset-password')}
            className="rounded outline-none hover:text-ink hover:underline focus-visible:underline"
          >
            Resend link
          </button>
        </p>
      </StepCard>
    </AuthShell>
  )
}
