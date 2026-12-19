import React, { useEffect, useRef, useState } from 'react';
import { Check, Globe, Moon, Sun } from 'lucide-react';
import { useAppPrefs } from '../i18n/AppPrefsContext';
import type { Lang } from '../i18n/translations';

const LANG_OPTIONS: { id: Lang; short: string; name: string }[] = [
  { id: 'uz', short: 'O‘Z', name: 'O‘zbekcha' },
  { id: 'en', short: 'EN', name: 'English' },
  { id: 'ru', short: 'RU', name: 'Русский' },
];

export const LanguageDropdown: React.FC<{ variant?: 'light' | 'admin' }> = ({ variant = 'light' }) => {
  const { lang, setLang, tr } = useAppPrefs();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOut = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOut);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOut);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const current = LANG_OPTIONS.find((l) => l.id === lang) || LANG_OPTIONS[0];
  const isAdmin = variant === 'admin';

  return (
    <div ref={boxRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`h-8 sm:h-9 px-2 sm:px-2.5 rounded-full flex items-center gap-1 text-[11px] sm:text-[11.5px] font-extrabold transition active:scale-95 ${
          isAdmin
            ? 'bg-[#362016] hover:bg-[#492B1E] text-[#F5E6D9] border border-[#4E3123]'
            : 'bg-[#F3E4D7] hover:bg-[#EAD6C5] text-[#241008]'
        }`}
        title={tr('Til')}
        aria-label={tr('Til')}
      >
        <Globe className="w-3.5 h-3.5 shrink-0" />
        <span>{current.short}</span>
      </button>

      {open && (
        <div
          className={`absolute right-0 mt-1.5 w-36 rounded-2xl border shadow-xl p-1.5 space-y-1 z-50 animate-scale-in ${
            isAdmin
              ? 'bg-[#2B170E] border-[#4E3123] text-[#F5E6D9]'
              : 'bg-[#FFFDF9] border-[#EADBD0] text-[#241008]'
          }`}
        >
          {LANG_OPTIONS.map((opt) => {
            const active = lang === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setLang(opt.id);
                  setOpen(false);
                }}
                className={`w-full px-2.5 py-1.5 rounded-xl text-[12px] font-bold flex items-center justify-between transition ${
                  active
                    ? 'bg-[#A54B23] text-white'
                    : isAdmin
                    ? 'hover:bg-[#3B2216] text-[#EFE3DA]'
                    : 'hover:bg-[#F3E4D7] text-[#241008]'
                }`}
              >
                <span>{opt.name}</span>
                {active && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const ThemeToggleButton: React.FC<{ variant?: 'light' | 'admin' }> = ({ variant = 'light' }) => {
  const { theme, toggleTheme, tr } = useAppPrefs();
  const isDark = theme === 'dark';
  const isAdmin = variant === 'admin';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition active:scale-90 shrink-0 ${
        isAdmin
          ? 'bg-[#362016] hover:bg-[#492B1E] text-[#F5E6D9] border border-[#4E3123]'
          : 'bg-[#F3E4D7] hover:bg-[#EAD6C5] text-[#241008]'
      }`}
      title={isDark ? tr('Yorug‘ rejim') : tr('Tungi rejim')}
      aria-label={isDark ? tr('Yorug‘ rejim') : tr('Tungi rejim')}
    >
      {isDark ? <Sun className="w-4 h-4 text-[#FBBF24]" /> : <Moon className="w-4 h-4" />}
    </button>
  );
};

export const SegmentedLangThemeControls: React.FC = () => {
  const { lang, setLang, theme, toggleTheme, tr } = useAppPrefs();
  const isDark = theme === 'dark';

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-1 bg-[#F3E4D7] p-1 rounded-xl">
        {LANG_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setLang(opt.id)}
            className={`py-1.5 rounded-lg text-[11.5px] font-bold transition ${
              lang === opt.id ? 'bg-[#A54B23] text-white shadow-sm' : 'text-[#241008]'
            }`}
          >
            {opt.short}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={toggleTheme}
        className="w-full py-2 px-3 rounded-xl bg-[#FFFDF9] border border-[#EADBD0] text-[12.5px] font-bold flex items-center justify-between"
      >
        <span className="flex items-center gap-2">
          {isDark ? <Sun className="w-4 h-4 text-[#FBBF24]" /> : <Moon className="w-4 h-4" />}
          <span>{isDark ? tr('Yorug‘ rejim') : tr('Tungi rejim')}</span>
        </span>
        <span className="text-[11px] font-extrabold text-[#A54B23]">{isDark ? tr('Tun') : tr('Kun')}</span>
      </button>
    </div>
  );
};
