import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { L, Lang } from '../data/types';

export type ThemeChoice = 'system' | 'light' | 'dark';

export interface Settings {
  lang: Lang;
  theme: ThemeChoice;
  /** Allow reversed cards in digital draws. */
  reversals: boolean;
  /** Local preview only: treat the device as subscribed, so every screen can be seen. */
  previewUnlock: boolean;
  dailyReminder: boolean;
}

const KEY = 'ta.settings';

function detectLang(): Lang {
  const nav = (typeof navigator !== 'undefined' ? navigator.language : 'he').toLowerCase();
  return nav.startsWith('he') || nav.startsWith('iw') ? 'he' : 'en';
}

function load(): Settings {
  const defaults: Settings = {
    lang: detectLang(),
    theme: 'system',
    reversals: true,
    previewUnlock: true,
    dailyReminder: false,
  };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return defaults;
  }
}

interface Ctx {
  settings: Settings;
  update: (patch: Partial<Settings>) => void;
  lang: Lang;
  dir: 'rtl' | 'ltr';
  /** Resolved theme after applying the system preference. */
  theme: 'light' | 'dark';
  /** Pick the string for the current language. */
  t: (he: string, en: string) => string;
  /** Pick from a bilingual object. */
  tl: (value: L) => string;
}

const SettingsContext = createContext<Ctx | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(load);
  const [systemLight, setSystemLight] = useState(
    () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: light)').matches,
  );

  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: light)');
    const on = (e: MediaQueryListEvent) => setSystemLight(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const theme: 'light' | 'dark' = settings.theme === 'system' ? (systemLight ? 'light' : 'dark') : settings.theme;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.lang = settings.lang;
    root.dir = settings.lang === 'he' ? 'rtl' : 'ltr';
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', theme === 'dark' ? '#0b0c1c' : '#f3ead8');
  }, [theme, settings.lang]);

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo<Ctx>(() => {
    const lang = settings.lang;
    return {
      settings,
      update,
      lang,
      dir: lang === 'he' ? 'rtl' : 'ltr',
      theme,
      t: (he, en) => (lang === 'he' ? he : en),
      tl: (v) => v[lang],
    };
  }, [settings, update, theme]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): Ctx {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider');
  return ctx;
}
