import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { PreferencesProvider } from './context/PreferencesContext';
import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/common/ScrollToTop';

// The root component: sets up routing and the shared "providers" (toasts, settings, login state).
export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <PreferencesProvider>
          <AuthProvider>
            <ScrollToTop />
            <AppRoutes />
          </AuthProvider>
        </PreferencesProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
