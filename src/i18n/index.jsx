import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import en from './en';
import es from './es';

// Interface language (Spanish / English). The first visit follows the browser
// (the first of its languages that we have; Spanish otherwise, for a
// Spanish-speaking audience); a choice in the switch is remembered on the device.
// Question banks and guides provide their own translations.
export const DICTIONARIES = { en, es };
export const LANGUAGES = ['en', 'es'];
const STORAGE_KEY = 'bisectriz-lang';

const LanguageContext = createContext(null);

// The browser's preferred interface language: 'es-VE' -> 'es', 'en-US' -> 'en'.
export function browserLanguage(nav = typeof navigator === 'undefined' ? undefined : navigator) {
  const wanted = nav?.languages?.length ? nav.languages : [nav?.language];
  for (const tag of wanted) {
    const base = String(tag ?? '').toLowerCase().split('-')[0];
    if (LANGUAGES.includes(base)) return base;
  }
  return 'es';
}

function readLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(saved)) return saved;
  } catch { /* private mode: fall through to the browser */ }
  return browserLanguage();
}

function lookup(dict, key) {
  return key.split('.').reduce((node, part) => (node && typeof node === 'object' ? node[part] : undefined), dict);
}

// Translate `key` in `lang`, falling back to English and then to the key itself,
// and fill {placeholders} from `vars`.
export function translate(lang, key, vars) {
  const raw = lookup(DICTIONARIES[lang], key) ?? lookup(en, key) ?? key;
  if (typeof raw !== 'string' || !vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (match, name) => (vars[name] !== undefined ? String(vars[name]) : match));
}

export function LanguageProvider({ children, initial }) {
  const [lang, setLangState] = useState(() => (LANGUAGES.includes(initial) ? initial : readLanguage()));

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next) => {
    if (!LANGUAGES.includes(next)) return;
    setLangState(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* private mode: keep it for this visit */ }
  }, []);

  const value = useMemo(() => ({
    lang,
    setLang,
    t: (key, vars) => translate(lang, key, vars),
  }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

export function useT() {
  return useLanguage().t;
}
