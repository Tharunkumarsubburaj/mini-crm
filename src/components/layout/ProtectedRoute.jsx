import { Navigate, Outlet, useLocation } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import LoadingIndicator from '../common/LoadingIndicator'

// Wraps every page that needs a logged-in user
export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  // Wait for the "am I still logged in?" check before deciding
  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center">
        <LoadingIndicator />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
