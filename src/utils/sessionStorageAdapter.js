// Makes the "Remember me" checkbox real.
// - Checked:   the login session is saved in localStorage (survives closing the browser).
// - Unchecked: the session is saved in sessionStorage (cleared when the tab/browser closes).
// Supabase (and our demo mode) use this adapter to store the session.

export const REMEMBER_KEY = 'laf_remember_me';

function safe(fn, fallback = null) {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

export function setRememberMe(remember) {
  safe(() => localStorage.setItem(REMEMBER_KEY, remember ? 'true' : 'false'));
}

export const rememberMeStorage = {
  getItem(key) {
    return safe(() => localStorage.getItem(key)) ?? safe(() => sessionStorage.getItem(key));
  },
  setItem(key, value) {
    const remember = safe(() => localStorage.getItem(REMEMBER_KEY)) !== 'false';
    const target = remember ? localStorage : sessionStorage;
    const other = remember ? sessionStorage : localStorage;
    safe(() => target.setItem(key, value));
    safe(() => other.removeItem(key));
  },
  removeItem(key) {
    safe(() => localStorage.removeItem(key));
    safe(() => sessionStorage.removeItem(key));
  },
};
