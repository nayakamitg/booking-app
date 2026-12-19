import { useSearchParams } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { CallsScreen } from '@/features/calls/components/CallsScreen'
import { parseSlug } from '@/features/calls/data/screenStates'
import { IntroScreen } from '@/features/calls/components/IntroScreen'

export default function CallsPage() {
  const [params] = useSearchParams()
  const slug = parseSlug(params.get('state'))

  return (
    <DashboardLayout>
      {slug === 'intro' ? (
        <IntroScreen />
      ) : (
        <CallsScreen key={params.get('state') ?? 'live'} slug={slug} live={!params.has('state')} />
      )}
    </DashboardLayout>
  )
}
