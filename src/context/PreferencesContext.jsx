import { createContext, useCallback, useMemo, useState } from 'react';

export const PreferencesContext = createContext(null);

const KEY = 'laf_prefs';

function loadPrefs() {
  try {
    return { realtimeEnabled: true, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return { realtimeEnabled: true };
  }
}

// Stores settings that are saved on this device only.
// Currently: whether live feed updates are on.
export function PreferencesProvider({ children }) {
  const [prefs, setPrefs] = useState(loadPrefs);

  const setRealtimeEnabled = useCallback((value) => {
    setPrefs((current) => {
      const next = { ...current, realtimeEnabled: value };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // ignore: the setting still works for this session
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ realtimeEnabled: prefs.realtimeEnabled, setRealtimeEnabled }),
    [prefs.realtimeEnabled, setRealtimeEnabled]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}
