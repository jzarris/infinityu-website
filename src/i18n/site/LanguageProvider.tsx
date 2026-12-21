'use client';

import { useState, useEffect, type ReactNode } from 'react';
import { LanguageContext, DICTS, STORAGE_KEY, type LanguageCode } from './index';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>('en');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
      if (saved && saved in DICTS) setLangState(saved);
    } catch {}
  }, []);

  function setLang(code: LanguageCode) {
    setLangState(code);
    try { localStorage.setItem(STORAGE_KEY, code); } catch {}
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: DICTS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}
