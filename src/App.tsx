import { Navigate, createBrowserRouter } from 'react-router-dom'
import Landing from './pages/Landing'
import Screens from './pages/Screens'
import CheckInbox from './pages/auth/CheckInbox'
import CreatePassword from './pages/auth/CreatePassword'
import Password from './pages/auth/Password'
import ResetPassword from './pages/auth/ResetPassword'
import SignIn from './pages/auth/SignIn'
import VerifyCode from './pages/auth/VerifyCode'
import AvailabilityPage from './pages/bookings/availability/AvailabilityPage'
import CallsPage from './pages/bookings/calls/CallsPage'
import Profile from './pages/onboarding/Profile'
import Website from './pages/onboarding/Website'

/**
 * A data router is used (not <BrowserRouter>) so pages can call useBlocker,
 * e.g. the availability editor's "Unsaved changes" modal.
 */
export const router = createBrowserRouter([
  { path: '/', element: <Landing /> },

  // Login flow (Figma section 1:1526)
  { path: '/signin', element: <SignIn /> },
  { path: '/signin/password', element: <Password /> },
  { path: '/signin/create-password', element: <CreatePassword /> },
  { path: '/signin/verify', element: <VerifyCode /> },
  { path: '/signin/reset-password', element: <ResetPassword /> },
  { path: '/signin/check-inbox', element: <CheckInbox /> },
  { path: '/onboarding/profile', element: <Profile /> },
  { path: '/onboarding/website', element: <Website /> },

  // Booking flow (Figma section 3:3833)
  { path: '/bookings', element: <CallsPage /> },
  { path: '/bookings/availability', element: <AvailabilityPage /> },

  // Reviewer index of every Figma frame
  { path: '/screens', element: <Screens /> },

  { path: '*', element: <Navigate to="/" replace /> },
])
