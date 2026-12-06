import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import type { Theme } from '@/types';

const KEY = 'cahri-theme';
const QUERY = '(prefers-color-scheme: dark)';

const readSaved = (): Theme | null => {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
};

function useSystemTheme(): Theme {
  return useSyncExternalStore(
    (cb) => {
      const mq = matchMedia(QUERY);
      mq.addEventListener('change', cb);
      return () => mq.removeEventListener('change', cb);
    },
    () => (matchMedia(QUERY).matches ? 'dark' : 'light'),
    () => 'light',
  );
}

/** Follows the system theme until the visitor picks one with the toggle. */
export function useTheme() {
  const system = useSystemTheme();
  const [saved, setSaved] = useState<Theme | null>(readSaved);
  const theme: Theme = saved ?? system;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setSaved(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage unavailable: choice lasts for this visit only */
    }
  }, [theme]);

  return { theme, toggle };
}
