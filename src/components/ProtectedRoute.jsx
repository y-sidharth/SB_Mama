import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import MamaOrb from './MamaOrb'

export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}

export function LoginGate({ children }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (isAuthenticated) {
    const target = location.state?.from || '/career'
    return <Navigate to={target} replace />
  }

  return children
}

export function AuthLoading() {
  return (
    <div className="grid min-h-[100dvh] place-items-center bg-bg-warm">
      <div className="text-center">
        <MamaOrb size={120} hue={32} />
        <p className="mt-4 font-display text-lg text-ink-soft">Mama is getting ready…</p>
      </div>
    </div>
  )
}
