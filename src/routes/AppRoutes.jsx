import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import PublicOnlyRoute from './PublicOnlyRoute';
import PublicLayout from '../components/layout/PublicLayout';
import AdaptiveLayout from '../components/layout/AdaptiveLayout';
import DashboardLayout from '../components/layout/DashboardLayout';

import LandingPage from '../pages/public/LandingPage';
import AboutPage from '../pages/public/AboutPage';
import ContactPage from '../pages/public/ContactPage';
import NotFoundPage from '../pages/public/NotFoundPage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage';
import HomePage from '../pages/dashboard/HomePage';
import BrowsePage from '../pages/items/BrowsePage';
import ItemDetailsPage from '../pages/items/ItemDetailsPage';
import CreatePostPage from '../pages/items/CreatePostPage';
import EditPostPage from '../pages/items/EditPostPage';
import MyPostsPage from '../pages/items/MyPostsPage';
import ProfilePage from '../pages/profile/ProfilePage';

// The map of every address (URL) in the app and which page it shows.
export default function AppRoutes() {
  return (
    <Routes>
      {/* Visitors */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      {/* Visitors AND members (layout adapts) */}
      <Route element={<AdaptiveLayout />}>
        <Route path="/browse" element={<BrowsePage />} />
        <Route path="/items/:id" element={<ItemDetailsPage />} />
      </Route>

      {/* Only for people who are NOT logged in */}
      <Route element={<PublicOnlyRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Route>
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Only for logged-in members */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<HomePage />} />
          <Route path="/post/new" element={<CreatePostPage />} />
          <Route path="/my-posts" element={<MyPostsPage />} />
          <Route path="/posts/:id/edit" element={<EditPostPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
