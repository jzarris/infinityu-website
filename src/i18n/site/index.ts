'use client';

import { createContext, useContext } from 'react';
import { en } from './en';
import { th } from './th';
import { es } from './es';

export type LanguageCode = 'en' | 'th' | 'es';

export interface SiteDict {
  nav: Record<string, string>;
  hero: { tagline: string; body: string; bookCta: string; servicesCta: string; dealsCta: string };
  header: { bookNow: string; assistant: string };
  footer: {
    quickLinks: string; services: string; contact: string; followInstagram: string;
    allRightsReserved: string; financing: string; privacyPolicy: string; terms: string; smsPolicy: string;
  };
}

export const SITE_LANGUAGES: { code: LanguageCode; label: string; nativeLabel: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'EN' },
  { code: 'th', label: 'Thai', nativeLabel: 'ไทย' },
  { code: 'es', label: 'Spanish', nativeLabel: 'ES' },
];

export const DICTS: Record<LanguageCode, SiteDict> = { en, th, es };

export const STORAGE_KEY = 'infinityu.site.language';

export interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: SiteDict;
}

export const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: en,
});

export function useSiteLanguage() {
  return useContext(LanguageContext);
}

export { LanguageProvider } from './LanguageProvider';
