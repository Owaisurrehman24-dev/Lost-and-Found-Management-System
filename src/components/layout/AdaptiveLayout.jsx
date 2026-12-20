import { Navigate, useLocation } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import PublicLayout from './PublicLayout';
import FullPageLoader from '../common/FullPageLoader';
import useAuth from '../../hooks/useAuth';
import { PUBLIC_BROWSING } from '../../utils/config';

// Browse and Item Details are used by BOTH visitors and members:
//  - logged in  -> dashboard layout (sidebar)
//  - visitor    -> public layout (navbar), if public browsing is enabled in .env
//  - otherwise  -> redirected to Login
export default function AdaptiveLayout() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <FullPageLoader />;
  if (user) return <DashboardLayout />;
  if (PUBLIC_BROWSING) return <PublicLayout contained />;
  return <Navigate to="/login" replace state={{ from: location }} />;
}
