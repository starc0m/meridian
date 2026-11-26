import { useEffect, useMemo, useState } from 'react';
import { LangContext } from './LangContext';
import ru from '../i18n/ru.json';
import en from '../i18n/en.json';

const DICT = { ru, en };
const SUPPORTED_LANGS = Object.keys(DICT);
const DEFAULT_LANG = 'ru';
const STORAGE_KEY = 'lang';

function getInitialLang() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return SUPPORTED_LANGS.includes(stored) ? stored : DEFAULT_LANG;
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    const t = (key) =>
      key.split('.').reduce((acc, k) => acc?.[k], DICT[lang]) ?? key;
    return { lang, setLang, t };
  }, [lang]);

  return (
    <LangContext.Provider value={value}>{children}</LangContext.Provider>
  );
}
