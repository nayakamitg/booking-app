import { useNavigate } from 'react-router-dom'
import { AuthShell } from '@/features/auth/components/AuthShell'
import { BackButton, EmailChip, StepCard, StepHeading } from '@/features/auth/components/AuthCard'
import { PrimaryButton } from '@/components/ui/Button'
import { EXISTING_EMAIL, useAuthFlow } from '@/features/auth/authFlow'
import { PATHS } from '@/config/paths'

export default function ResetPassword() {
  const navigate = useNavigate()
  const flow = useAuthFlow()
  const email = flow.email || EXISTING_EMAIL

  return (
    <AuthShell top={251}>
      <StepCard onSubmit={() => navigate(PATHS.checkInbox)}>
        <BackButton onClick={() => navigate(PATHS.password)} />
        <EmailChip email={email} onEdit={() => navigate(PATHS.signIn)} />
        <StepHeading title="Reset your password">We&apos;ll send a reset link to the email above.</StepHeading>
        <PrimaryButton type="submit">Send Reset Link</PrimaryButton>
      </StepCard>
    </AuthShell>
  )
}
