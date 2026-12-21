'use client';

import { createContext, useContext } from 'react';
import { en } from './en';
import { th } from './th';
import { es } from './es';

export type LanguageCode = 'en' | 'th' | 'es';

type Str = string;
type StrRecord = Record<string, Str>;

interface FaqEntry { q: Str; a: Str }
interface StepEntry { title: Str; description: Str }
interface StepBodyEntry { title: Str; body: Str }

export interface SiteDict {
  nav: StrRecord;
  navChildren: StrRecord;
  hero: {
    tagline: Str; body: Str; bookCta: Str; servicesCta: Str; dealsCta: Str;
    headlines: Record<string, { lead: Str; accent: Str }>;
  };
  header: { bookNow: Str; assistant: Str };
  hairRestoration: {
    whyUs: Str; whyUsHeading: Str; whyUsBody: Str;
    statProven: Str; statNonSurgical: Str; statResults: Str; statPermanent: Str;
    notSureHeading: Str; notSureBody: Str;
    bookFree: Str; callUs: Str; treatmentDetails: Str;
    beforeAfter: Str; seeResults: Str; seeResultsBody: Str; viewGallery: Str;
    idealFor: Str;
    combinationTitle: Str; combinationBody: Str;
    personalizedTitle: Str; personalizedBody: Str;
    supervisedTitle: Str; supervisedBody: Str;
    highlights: Record<string, { badge: Str; tagline: Str; headline: Str; hook: Str; idealFor: Str[]; cta: Str }>;
    comparison: Record<string, Str>;
  };
  footer: {
    quickLinks: Str; services: Str; contact: Str; followInstagram: Str;
    allRightsReserved: Str; financing: Str; privacyPolicy: Str; terms: Str; smsPolicy: Str;
  };

  servicesSection: { label: Str; heading: Str; description: Str; learnMore: Str };
  serviceCards: Record<string, { name: Str; description: Str }>;
  doctorsSection: { label: Str; heading: Str; description: Str; viewProfile: Str };
  whyUs: {
    label: Str; heading: Str; description: Str;
    reasons: Record<string, { title: Str; description: Str }>;
  };
  newsletter: { heading: Str; description: Str; placeholder: Str; submit: Str; success: Str; error: Str };
  cta: { heading: Str; description: Str; bookBtn: Str; contactBtn: Str };

  doctorsPage: { label: Str; heading: Str; description: Str; specializations: Str };
  doctorBio: Record<string, Str>;

  servicesPage: {
    label: Str; heading: Str; description: Str;
    weightLossHeading: Str; weightLossDesc: Str; weightLossBtn: Str;
  };

  serviceCategories: Record<string, { name: Str; headline: Str; description: Str }>;

  serviceUI: {
    duration: Str; downtime: Str; benefits: Str; whatToExpect: Str; targetAreas: Str;
    bookNow: Str; askQuestion: Str; interestedIn: Str; ctaDesc: Str;
    financingNote: Str; financingLink: Str; showDetails: Str; hideDetails: Str;
  };

  faqs: Record<string, FaqEntry>;

  contact: {
    label: Str; heading: Str; description: Str; sendMessage: Str; visitUs: Str;
    form: {
      name: Str; namePlaceholder: Str; email: Str; emailPlaceholder: Str;
      phone: Str; phonePlaceholder: Str; service: Str;
      message: Str; messagePlaceholder: Str; submit: Str; sending: Str;
      smsTitle: Str; smsTransactional: Str; smsMarketing: Str;
    };
    success: { heading: Str; body: Str };
    error: Str;
    info: { address: Str; phone: Str; email: Str; hours: Str; byAppt: Str };
  };
  serviceOptions: StrRecord;

  weightLoss: {
    label: Str; heading: Str; subheadline: Str; description: Str;
    ourApproach: Str; startJourney: Str; howItWorks: Str;
    methodology: Record<string, { title: Str; description: Str }>;
    steps: Record<string, StepEntry>;
  };

  prpPage: StrRecord;
  exosomePage: StrRecord;
  transplantPage: StrRecord;
  hairResultsPage: StrRecord;
  hairLossGuide: StrRecord;
  partner: StrRecord;

  financing: {
    label: Str; heading: Str; description: Str; checkOptions: Str;
    howItWorks: Str; popularTreatments: Str; popularDesc: Str;
    commonQuestions: Str; ctaHeading: Str; ctaDesc: Str; disclaimer: Str;
    steps: Record<string, StepBodyEntry>;
    faq: Record<string, FaqEntry>;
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
