import { Navigate, Outlet } from 'react-router-dom';
import { FullPageLoader } from '@/components/FullPageLoader';
import { useAuth } from '@/contexts/AuthContext';
import { homePathForRole } from '@/lib/auth-helpers';
import type { UserRole } from '@/types/profile';

// Client-side guards improve navigation only. Data access is still enforced by Supabase RLS.
export function ProtectedRoute({ role }: { role?: UserRole }) {
  const { session, profile, isLoading } = useAuth();

  if (isLoading) {
    return <FullPageLoader />;
  }
  if (!session) {
    return <Navigate to="/login" replace />;
  }
  if (role && profile?.role !== role) {
    return <Navigate to={homePathForRole(profile?.role)} replace />;
  }
  return <Outlet />;
}

export function GuestRoute() {
  const { session, profile, isLoading } = useAuth();

  if (isLoading) {
    return <FullPageLoader />;
  }
  if (session) {
    return <Navigate to={homePathForRole(profile?.role)} replace />;
  }
  return <Outlet />;
}
