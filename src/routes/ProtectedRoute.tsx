import { Navigate, Outlet } from 'react-router-dom'
import { useAuth, homeFor } from '../contexts/AuthContext'
import type { Role } from '../types'

export default function ProtectedRoute({ roles }: { roles: Role[] }) {
  const { session, profile, loading } = useAuth()
  if (loading) return <p className="p-10 text-center">Loading…</p>
  if (!session) return <Navigate to="/login" replace />
  if (!profile) return <p className="p-10 text-center">Your profile could not be loaded. Log out and log in again.</p>
if (!profile.is_active) return <p className="p-10 text-center">This account is deactivated. Contact support.</p>
  if (!roles.includes(profile.role)) return <Navigate to={homeFor(profile.role)} replace />
  return <Outlet />
}
