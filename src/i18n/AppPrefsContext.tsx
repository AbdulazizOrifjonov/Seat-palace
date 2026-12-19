import React, { createContext, useContext, useEffect, useState } from 'react';
import { translateText, type Lang } from './translations';

export type ThemeMode = 'light' | 'dark';

interface AppPrefsContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  toggleTheme: () => void;
  tr: (uzText: string) => string;
}

const AppPrefsContext = createContext<AppPrefsContextValue>({
  lang: 'uz',
  setLang: () => {},
  theme: 'light',
  setTheme: () => {},
  toggleTheme: () => {},
  tr: (s) => s,
});

export const AppPrefsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem('ss_lang');
      if (saved === 'uz' || saved === 'en' || saved === 'ru') return saved;
    } catch {
      // ignore storage restrictions
    }
    return 'uz';
  });

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem('ss_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage restrictions
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('ss_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('ss_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);
  const setTheme = (next: ThemeMode) => setThemeState(next);
  const toggleTheme = () => setThemeState((t) => (t === 'light' ? 'dark' : 'light'));
  const tr = (uzText: string) => translateText(lang, uzText);

  return (
    <AppPrefsContext.Provider value={{ lang, setLang, theme, setTheme, toggleTheme, tr }}>
      {children}
    </AppPrefsContext.Provider>
  );
};

export const useAppPrefs = () => useContext(AppPrefsContext);
