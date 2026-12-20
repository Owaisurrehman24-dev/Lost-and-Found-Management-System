import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import * as authService from '../services/authService';

export const AuthContext = createContext(null);

// Keeps track of the logged-in user for the whole app.
// Wrap the app in <AuthProvider> (see main.jsx), then use the useAuth() hook anywhere.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true while we check for an existing session

  useEffect(() => {
    let active = true;
    authService.getCurrentUser().then((current) => {
      if (active) {
        setUser(current);
        setLoading(false);
      }
    });
    const stopListening = authService.onAuthChange((current) => {
      if (active) {
        setUser(current);
        setLoading(false);
      }
    });
    return () => {
      active = false;
      stopListening();
    };
  }, []);

  const signIn = useCallback((details) => authService.signIn(details), []);
  const signUp = useCallback((details) => authService.signUp(details), []);
  const signOut = useCallback(() => authService.signOut(), []);
  const updateProfile = useCallback(async (details) => {
    const updated = await authService.updateProfile(details);
    setUser(updated);
    return updated;
  }, []);

  const value = useMemo(
    () => ({ user, loading, signIn, signUp, signOut, updateProfile }),
    [user, loading, signIn, signUp, signOut, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
