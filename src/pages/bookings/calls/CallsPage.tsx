import { useSearchParams } from 'react-router-dom'
import { DashboardLayout } from '../../../components/dashboard/DashboardLayout'
import { CallsScreen } from './CallsScreen'
import { parseSlug } from './data'
import { IntroScreen } from './IntroScreen'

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
