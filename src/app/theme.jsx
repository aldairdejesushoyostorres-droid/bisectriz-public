import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

// Cuaderno has two themes: light paper and dark slate.
// "system" follows the device; light/dark pin a choice by setting data-theme on <html>,
// which the token CSS (src/styles/brand-tokens.css) reads.
const STORAGE_KEY = 'bisectriz-theme';
const PREFERENCES = ['system', 'light', 'dark'];

const ThemeContext = createContext(null);

function readPreference() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return PREFERENCES.includes(saved) ? saved : 'system';
  } catch {
    return 'system';
  }
}

function systemIsDark() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;
}

export function ThemeProvider({ children }) {
  const [preference, setPreferenceState] = useState(readPreference);
  const [deviceDark, setDeviceDark] = useState(systemIsDark);

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!media) return undefined;
    const onChange = (e) => setDeviceDark(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (preference === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', preference);
  }, [preference]);

  const setPreference = useCallback((next) => {
    if (!PREFERENCES.includes(next)) return;
    setPreferenceState(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* private mode: keep it for this visit */ }
  }, []);

  const value = useMemo(() => ({
    preference,
    setPreference,
    resolved: preference === 'system' ? (deviceDark ? 'dark' : 'light') : preference,
  }), [preference, setPreference, deviceDark]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
