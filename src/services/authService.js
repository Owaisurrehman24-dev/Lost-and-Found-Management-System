// Everything related to accounts and login.
// If Supabase is configured we call Supabase Auth; otherwise we use the demo store.
// Components never talk to Supabase directly - they only use this file (via AuthContext).

import supabase from './supabaseClient';
import { isSupabaseConfigured } from '../utils/config';
import { setRememberMe } from '../utils/sessionStorageAdapter';
import * as mock from './mock/mockStore';

// ---------- helpers ----------
function mapSupabaseUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    email: user.email || '',
    fullName: user.user_metadata?.full_name || '',
    avatarUrl: user.user_metadata?.avatar_url || '',
  };
}

function mapMockUser(user) {
  if (!user) return null;
  return { id: user.id, email: user.email, fullName: user.fullName, avatarUrl: '' };
}

function friendlyAuthError(error) {
  const message = (error?.message || '').toLowerCase();
  if (message.includes('invalid login credentials')) return 'Incorrect email or password.';
  if (message.includes('already registered') || message.includes('already exists')) {
    return 'An account with this email already exists. Try logging in instead.';
  }
  if (message.includes('email not confirmed')) return 'Please confirm your email address before logging in.';
  if (message.includes('rate limit') || message.includes('too many')) {
    return 'Too many attempts. Please wait a moment and try again.';
  }
  if (message.includes('failed to fetch') || message.includes('network')) {
    return 'Network problem. Please check your internet connection and try again.';
  }
  if (message.includes('password')) return error.message;
  return error?.message || 'Something went wrong. Please try again.';
}

// ---------- current user ----------
export async function getCurrentUser() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.auth.getSession();
    if (error) return null;
    return mapSupabaseUser(data.session?.user);
  }
  const userId = mock.getSessionUserId();
  const user = mock.getUsers().find((u) => u.id === userId);
  return mapMockUser(user);
}

// Calls `callback(user)` whenever the user logs in/out or their profile changes.
// Returns a function that stops listening.
export function onAuthChange(callback) {
  if (isSupabaseConfigured) {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      callback(mapSupabaseUser(session?.user));
    });
    return () => data.subscription.unsubscribe();
  }
  return mock.subscribeToAuth(callback);
}

// ---------- sign up ----------
// Returns { user, needsEmailConfirmation }
export async function signUp({ fullName, email, password }) {
  const cleanEmail = email.trim().toLowerCase();
  const cleanName = fullName.trim();

  if (isSupabaseConfigured) {
    setRememberMe(true);
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        data: { full_name: cleanName },
        emailRedirectTo: `${window.location.origin}/login`,
      },
    });
    if (error) throw new Error(friendlyAuthError(error));
    // Supabase hides "email already used" by returning a user with no identities.
    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      throw new Error('An account with this email already exists. Try logging in instead.');
    }
    return { user: mapSupabaseUser(data.user), needsEmailConfirmation: !data.session };
  }

  const users = mock.getUsers();
  if (users.some((u) => u.email === cleanEmail)) {
    throw new Error('An account with this email already exists. Try logging in instead.');
  }
  const newUser = { id: mock.makeId(), email: cleanEmail, password, fullName: cleanName };
  mock.saveUsers([...users, newUser]);
  setRememberMe(true);
  mock.setSessionUserId(newUser.id);
  const user = mapMockUser(newUser);
  mock.notifyAuth(user);
  return { user, needsEmailConfirmation: false };
}

// ---------- sign in ----------
export async function signIn({ email, password, remember }) {
  const cleanEmail = email.trim().toLowerCase();
  setRememberMe(remember);

  if (isSupabaseConfigured) {
    const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
    if (error) throw new Error(friendlyAuthError(error));
    return mapSupabaseUser(data.user);
  }

  const found = mock.getUsers().find((u) => u.email === cleanEmail && u.password === password);
  if (!found) throw new Error('Incorrect email or password.');
  mock.setSessionUserId(found.id);
  const user = mapMockUser(found);
  mock.notifyAuth(user);
  return user;
}

export async function signInWithProvider(provider) {
  if (!isSupabaseConfigured) throw new Error('Social login is not configured.');
  const { error } = await supabase.auth.signInWithOAuth({
    provider,
    options: { redirectTo: `${window.location.origin}/dashboard` },
  });
  if (error) throw new Error(friendlyAuthError(error));
}

// ---------- sign out ----------
export async function signOut() {
  if (isSupabaseConfigured) {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(friendlyAuthError(error));
    return;
  }
  mock.clearSession();
  mock.notifyAuth(null);
}

// ---------- password reset ----------
export async function requestPasswordReset(email) {
  const cleanEmail = email.trim().toLowerCase();
  if (isSupabaseConfigured) {
    const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) throw new Error(friendlyAuthError(error));
    return { simulated: false };
  }
  // Demo mode: no email is really sent.
  return { simulated: true };
}

export async function updatePassword(newPassword) {
  if (!isSupabaseConfigured) {
    throw new Error('Password reset needs a real Supabase backend. It is not available in demo mode.');
  }
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw new Error(friendlyAuthError(error));
}

// ---------- profile ----------
export async function updateProfile({ fullName }) {
  const cleanName = fullName.trim();

  if (isSupabaseConfigured) {
    const { data, error } = await supabase.auth.updateUser({ data: { full_name: cleanName } });
    if (error) throw new Error(friendlyAuthError(error));
    const { error: profileError } = await supabase
      .from('profiles')
      .update({ full_name: cleanName })
      .eq('id', data.user.id);
    if (profileError) throw new Error('Your name was saved on your account but not on your public profile.');
    return mapSupabaseUser(data.user);
  }

  const userId = mock.getSessionUserId();
  const users = mock.getUsers();
  const index = users.findIndex((u) => u.id === userId);
  if (index === -1) throw new Error('You must be logged in.');
  const updated = users.map((u, i) => (i === index ? { ...u, fullName: cleanName } : u));
  mock.saveUsers(updated);
  const user = mapMockUser(updated[index]);
  mock.notifyAuth(user);
  return user;
}
