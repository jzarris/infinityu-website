'use client';

import Link from 'next/link';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { BUSINESS } from '@/lib/constants';
import { useSiteLanguage } from '@/i18n/site';

const ELIGIBLE_TREATMENTS = [
  { name: 'Hair Restoration', href: '/services/hair-restoration' },
  { name: 'PRP Therapy', href: '/services/hair-restoration/prp' },
  { name: 'Exosome Therapy', href: '/services/hair-restoration/exosome' },
  { name: 'Hair Transplant (FUE)', href: '/services/hair-restoration/transplant' },
  { name: 'Body Contouring', href: '/services/body-contouring' },
  { name: 'HIFU', href: '/services/hifu' },
  { name: 'Hormone & Wellness', href: '/services/hormone-wellness' },
  { name: 'Medical Weight Loss', href: '/weight-loss' },
];

const STEP_KEYS = ['01', '02', '03'] as const;
const FAQ_KEYS = ['What is Cherry?', 'Will applying affect my credit score?', "What if I'm not approved?", 'Which treatments qualify for financing?'] as const;

export function FinancingContent() {
  const { t } = useSiteLanguage();
  const f = t.financing;

  return (
    <>
      <Section background="white" className="pt-16 pb-12">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-4">{f.label}</p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6">{f.heading}</h1>
          <p className="text-text-muted text-lg mb-8 max-w-xl mx-auto">{f.description}</p>
          <a
            href={BUSINESS.cherryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-accent text-white font-semibold px-8 py-3.5 rounded-full hover:opacity-90 transition-opacity text-base"
          >
            {f.checkOptions}
          </a>
        </div>
      </Section>

      <Section background="surface">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-center mb-10">{f.howItWorks}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {STEP_KEYS.map((key) => {
              const step = f.steps[key];
              return (
                <div key={key} className="text-center">
                  <span className="inline-block text-xs font-semibold text-accent tracking-widest mb-3">{key}</span>
                  <h3 className="font-heading text-lg font-semibold mb-2">{step?.title ?? key}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{step?.body ?? ''}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      <Section background="white">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-center mb-3">{f.popularTreatments}</h2>
          <p className="text-text-muted text-center mb-8">{f.popularDesc}</p>
          <ul className="grid sm:grid-cols-2 gap-3">
            {ELIGIBLE_TREATMENTS.map(({ name, href }) => (
              <li key={name}>
                <Link
                  href={href}
                  className="flex items-center gap-3 p-4 rounded-xl border border-border hover:border-accent hover:bg-surface transition-colors group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span className="font-medium text-sm group-hover:text-accent transition-colors">{name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section background="surface">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-center mb-8">{f.commonQuestions}</h2>
          <div className="space-y-1">
            {FAQ_KEYS.map((key) => {
              const entry = f.faq[key];
              const q = entry?.q ?? key;
              const a = entry?.a ?? '';
              return (
                <details key={key} className="group border-b border-border py-5 first:border-t">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-medium text-sm md:text-base select-none">
                    {q}
                    <span className="text-accent text-xl leading-none shrink-0 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-text-muted text-sm leading-relaxed mt-3 max-w-prose">{a}</p>
                </details>
              );
            })}
          </div>
        </div>
      </Section>

      <Section background="white">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">{f.ctaHeading}</h2>
          <p className="text-text-muted mb-8">{f.ctaDesc}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={BUSINESS.cherryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-accent text-white font-semibold px-7 py-3 rounded-full hover:opacity-90 transition-opacity text-sm"
            >
              {f.checkOptions}
            </a>
            {BUSINESS.bookingUrl && (
              <Button href={BUSINESS.bookingUrl} variant="outline">{t.serviceUI.bookNow}</Button>
            )}
          </div>
          <p className="text-xs text-text-muted mt-6">{f.disclaimer}</p>
        </div>
      </Section>
    </>
  );
}
