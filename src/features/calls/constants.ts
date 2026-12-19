import { PATHS } from '@/config/paths'
import type { CallKind } from './types'

export const AVAILABILITY_URL = `${PATHS.availability}?tab=availability`

export const KIND_LABEL: Record<CallKind, string> = { video: 'Video', voice: 'Voice' }
