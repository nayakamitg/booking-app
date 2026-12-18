import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'

export type USERDATA = {
  name: string | null
  email: string | null
  phone: number | null
  isAuthenticated: boolean
  photo:string | null
}

function readUserData(): USERDATA | null {
  const raw = localStorage.getItem('userData')
  if (!raw) return null
  try {
    return JSON.parse(raw) as USERDATA
  } catch {
    return null
  }
}

export const Authenticate = ({ children }: { children: ReactNode }) => {
  const userData = readUserData()

  if (userData?.isAuthenticated) {
    return <>{children}</>
  }

  return <Navigate to="/signin" replace />
}
