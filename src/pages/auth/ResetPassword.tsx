import { useNavigate } from 'react-router-dom'
import { AuthShell } from '../../components/auth/AuthShell'
import { BackButton, EmailChip, StepCard, StepHeading } from '../../components/auth/AuthCard'
import { PrimaryButton } from '../../components/ui/Button'
import { EXISTING_EMAIL, useAuthFlow } from '../../lib/authFlow'

export default function ResetPassword() {
  const navigate = useNavigate()
  const flow = useAuthFlow()
  const email = flow.email || EXISTING_EMAIL

  return (
    <AuthShell top={251}>
      <StepCard onSubmit={() => navigate('/signin/check-inbox')}>
        <BackButton onClick={() => navigate('/signin/password')} />
        <EmailChip email={email} onEdit={() => navigate('/signin')} />
        <StepHeading title="Reset your password">We&apos;ll send a reset link to the email above.</StepHeading>
        <PrimaryButton type="submit">Send Reset Link</PrimaryButton>
      </StepCard>
    </AuthShell>
  )
}
