import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { PATHS } from '@/config/paths'
import { readUserData } from '../session'

export function Authenticate({ children }: { children: ReactNode }) {
  if (readUserData()?.isAuthenticated) return children
  return <Navigate to={PATHS.signIn} replace />
}
