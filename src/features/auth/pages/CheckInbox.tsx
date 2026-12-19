import { useNavigate } from 'react-router-dom'
import { AuthShell } from '@/features/auth/components/AuthShell'
import { BackButton, EmailChip, StepCard, StepHeading } from '@/features/auth/components/AuthCard'
import { PrimaryButton } from '@/components/ui/Button'
import { EXISTING_EMAIL, useAuthFlow } from '@/features/auth/authFlow'
import { PATHS } from '@/config/paths'

export default function CheckInbox() {
  const navigate = useNavigate()
  const flow = useAuthFlow()
  const email = flow.email || EXISTING_EMAIL

  return (
    <AuthShell top={251}>
      <StepCard onSubmit={() => navigate(PATHS.password)}>
        <BackButton onClick={() => navigate(PATHS.resetPassword)} />
        <EmailChip email={email} onEdit={() => navigate(PATHS.signIn)} />
        <StepHeading title="Check your inbox">We&apos;ve sent a password reset link to {email}.</StepHeading>
        <PrimaryButton type="submit">Back to Log In</PrimaryButton>
        <p className="font-inter text-[13px] leading-4 text-subtle">
          Didn&apos;t get it?{' '}
          <button
            type="button"
            onClick={() => navigate(PATHS.resetPassword)}
            className="rounded outline-none hover:text-ink hover:underline focus-visible:underline"
          >
            Resend link
          </button>
        </p>
      </StepCard>
    </AuthShell>
  )
}
