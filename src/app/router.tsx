import { Navigate, createBrowserRouter } from 'react-router-dom'
import Landing from '@/features/landing/LandingPage'
import CheckInbox from '@/features/auth/pages/CheckInbox'
import CreatePassword from '@/features/auth/pages/CreatePassword'
import Password from '@/features/auth/pages/Password'
import ResetPassword from '@/features/auth/pages/ResetPassword'
import SignIn from '@/features/auth/pages/SignIn'
import VerifyCode from '@/features/auth/pages/VerifyCode'
import AvailabilityPage from '@/features/availability/pages/AvailabilityPage'
import CallsPage from '@/features/calls/pages/CallsPage'
import Profile from '@/features/onboarding/pages/Profile'
import Website from '@/features/onboarding/pages/Website'
import { Authenticate } from '@/features/auth/components/Authenticate'
import { PATHS } from '@/config/paths'

// Data router is required for useBlocker (unsaved-changes modal).
export const router = createBrowserRouter([
  { path: PATHS.home, element: <Landing /> },

  { path: PATHS.signIn, element: <SignIn /> },
  { path: PATHS.password, element: <Password /> },
  { path: PATHS.createPassword, element: <CreatePassword /> },
  { path: PATHS.verifyCode, element: <VerifyCode /> },
  { path: PATHS.resetPassword, element: <ResetPassword /> },
  { path: PATHS.checkInbox, element: <CheckInbox /> },
  { path: PATHS.profile, element: <Profile /> },
  { path: PATHS.website, element: <Website /> },

  {
    path: PATHS.bookings,
    element: (
      <Authenticate>
        <CallsPage />
      </Authenticate>
    ),
  },
  {
    path: PATHS.availability,
    element: (
      <Authenticate>
        <AvailabilityPage />
      </Authenticate>
    ),
  },

  { path: '*', element: <Navigate to={PATHS.home} replace /> },
])
