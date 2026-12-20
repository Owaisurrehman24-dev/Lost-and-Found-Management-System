import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import FullPageLoader from '../components/common/FullPageLoader';

// Login / Sign Up pages: logged-in users are sent on to where they were going (or the dashboard).
export default function PublicOnlyRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <FullPageLoader />;
  if (user) {
    const from = location.state?.from;
    const destination = from ? `${from.pathname}${from.search || ''}` : '/dashboard';
    return <Navigate to={destination} replace />;
  }
  return <Outlet />;
}
