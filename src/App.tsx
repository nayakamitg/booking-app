import { Navigate, createBrowserRouter } from 'react-router-dom'
import Landing from './pages/Landing'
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
import { Authenticate } from './components/auth/Authenticate'

// Data router is required for useBlocker (unsaved-changes modal).
export const router = createBrowserRouter([
  { path: '/', element: <Landing /> },

  { path: '/signin', element: <SignIn /> },
  { path: '/signin/password', element: <Password /> },
  { path: '/signin/create-password', element: <CreatePassword /> },
  { path: '/signin/verify', element: <VerifyCode /> },
  { path: '/signin/reset-password', element: <ResetPassword /> },
  { path: '/signin/check-inbox', element: <CheckInbox /> },
  { path: '/onboarding/profile', element: <Profile /> },
  { path: '/onboarding/website', element: <Website /> },

  { path: '/bookings', element: <Authenticate> <CallsPage /> </Authenticate>},
  { path: '/bookings/availability', element: <Authenticate> <AvailabilityPage />  </Authenticate>},

  

  { path: '*', element: <Navigate to="/" replace /> },
])
