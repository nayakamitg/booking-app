import { useSearchParams } from 'react-router-dom'
import { DashboardLayout } from '../../../components/dashboard/DashboardLayout'
import { CallsScreen } from './CallsScreen'
import { parseSlug } from './data'
import { IntroScreen } from './IntroScreen'

/**
 * /bookings — Calls (Figma section 3:3833).
 * `?state=<slug>` deep-links every frame for review, e.g. /bookings?state=details.
 * See SLUGS in ./data.ts for the full list; plain /bookings is C1.
 */
export default function CallsPage() {
  const [params] = useSearchParams()
  const slug = parseSlug(params.get('state'))

  return (
    <DashboardLayout>{slug === 'intro' ? <IntroScreen /> : <CallsScreen key={slug} slug={slug} />}</DashboardLayout>
  )
}
