'use client';

import Link from 'next/link';
import { Section } from '@/components/ui/Section';
import { ServiceHero } from '@/components/services/ServiceHero';
import { ServiceCTA } from '@/components/services/ServiceCTA';
import { FAQSection } from '@/components/services/FAQSection';
import { TreatmentCard } from '@/components/services/TreatmentCard';
import { getCategoryInfo, getTreatmentsByCategory } from '@/data/services';
import { SERVICE_HERO_IMAGES } from '@/lib/media';
import { BUSINESS } from '@/lib/constants';
import { Check, Clock, Zap, Leaf, Scissors, Star, Shield, Droplets } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useSiteLanguage } from '@/i18n/site';

const category = getCategoryInfo('hair-restoration')!;

const HIGHLIGHT_ICONS = { prp: Droplets, exosome: Zap, transplant: Scissors };
const HIGHLIGHT_BADGE_COLORS = {
  prp: 'bg-emerald-100 text-emerald-700',
  exosome: 'bg-violet-100 text-violet-700',
  transplant: 'bg-amber-100 text-amber-700',
};
const HIGHLIGHT_KEYS = ['prp', 'exosome', 'transplant'] as const;
const HIGHLIGHT_HREFS = {
  prp: '/services/hair-restoration/prp',
  exosome: '/services/hair-restoration/exosome',
  transplant: '/services/hair-restoration/transplant',
};

type ComparisonKey = 'surgical' | 'downtime' | 'resultsAppear' | 'fullResults' | 'sessions' | 'permanence' | 'bestFor';

const COMPARISON_KEYS: { key: ComparisonKey; prp: string; exo: string; transplant: string }[] = [
  { key: 'surgical', prp: 'surgicalPrp', exo: 'surgicalExo', transplant: 'surgicalTransplant' },
  { key: 'downtime', prp: 'downtimePrp', exo: 'downtimeExo', transplant: 'downtimeTransplant' },
  { key: 'resultsAppear', prp: 'resultsAppearVal', exo: 'resultsAppearVal', transplant: 'resultsAppearVal' },
  { key: 'fullResults', prp: 'fullResultsVal', exo: 'fullResultsVal', transplant: 'fullResultsVal' },
  { key: 'sessions', prp: 'sessionsPrp', exo: 'sessionsExo', transplant: 'sessionsTransplant' },
  { key: 'permanence', prp: 'permanencePrp', exo: 'permanenceExo', transplant: 'permanenceTransplant' },
  { key: 'bestFor', prp: 'bestForPrp', exo: 'bestForExo', transplant: 'bestForTransplant' },
];

export function HairRestorationContent() {
  const { t } = useSiteLanguage();
  const hr = t.hairRestoration;
  const cmp = hr.comparison;
  const treatments = getTreatmentsByCategory('hair-restoration');

  return (
    <>
      <ServiceHero
        category={category.name}
        headline={category.headline}
        description={category.description}
        image={SERVICE_HERO_IMAGES['hair-restoration']}
        slug="hair-restoration"
      />

      {/* Stats bar */}
      <div className="bg-accent text-white py-4">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { value: '3', label: hr.statProven },
              { value: 'Non-surgical', label: hr.statNonSurgical },
              { value: '3–6 mo', label: hr.statResults },
              { value: 'Permanent', label: hr.statPermanent },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-xl font-bold leading-tight">{stat.value}</div>
                <div className="text-xs text-white/80 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Intro */}
      <Section className="pb-0">
        <div className="max-w-2xl">
          <p className="text-text-muted text-sm uppercase tracking-widest font-semibold mb-3">{hr.whyUs}</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4 leading-tight">
            {hr.whyUsHeading}
          </h2>
          <p className="text-text-muted text-lg leading-relaxed">{hr.whyUsBody}</p>
        </div>
      </Section>

      {/* Treatment Highlights */}
      <Section>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {HIGHLIGHT_KEYS.map((key) => {
            const Icon = HIGHLIGHT_ICONS[key];
            const badgeColor = HIGHLIGHT_BADGE_COLORS[key];
            const h = hr.highlights[key];
            return (
              <div
                key={key}
                className="bg-white border border-border rounded-2xl p-6 flex flex-col shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${badgeColor}`}>
                    {h.badge}
                  </span>
                </div>

                <p className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-1">{h.tagline}</p>
                <h3 className="font-heading text-xl font-bold text-primary mb-3">{h.headline}</h3>
                <p className="text-text-muted text-sm leading-relaxed mb-5 flex-1">{h.hook}</p>

                <div className="mb-5">
                  <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">{hr.idealFor}</p>
                  <ul className="space-y-1.5">
                    {h.idealFor.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-text-muted">
                        <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-accent font-semibold flex items-center gap-1 mt-auto">
                  <Star className="h-3 w-3" />
                  {h.cta}
                </p>
              </div>
            );
          })}
        </div>

        {/* Comparison table */}
        <div className="bg-surface rounded-2xl p-6 md:p-8 mb-10">
          <div className="mb-6">
            <h2 className="font-heading text-2xl font-bold text-primary mb-2">{hr.notSureHeading}</h2>
            <p className="text-text-muted text-sm">{hr.notSureBody}</p>
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left py-2 pr-4 font-semibold text-primary w-1/4"></th>
                  <th className="text-center py-2 px-4 font-semibold text-primary">
                    <Droplets className="h-4 w-4 text-emerald-600 mx-auto mb-1" />PRP
                  </th>
                  <th className="text-center py-2 px-4 font-semibold text-primary">
                    <Zap className="h-4 w-4 text-violet-600 mx-auto mb-1" />Exosome
                  </th>
                  <th className="text-center py-2 px-4 font-semibold text-primary">
                    <Scissors className="h-4 w-4 text-amber-600 mx-auto mb-1" />Transplant
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_KEYS.map(({ key, prp, exo, transplant }, i) => (
                  <tr key={key} className={i % 2 === 0 ? 'bg-white/60' : ''}>
                    <td className="py-2.5 pr-4 font-medium text-primary rounded-l-lg">{cmp[key]}</td>
                    <td className="py-2.5 px-4 text-center text-text-muted">{cmp[prp as keyof typeof cmp]}</td>
                    <td className="py-2.5 px-4 text-center text-text-muted">{cmp[exo as keyof typeof cmp]}</td>
                    <td className="py-2.5 px-4 text-center text-text-muted rounded-r-lg">{cmp[transplant as keyof typeof cmp]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-4">
            {COMPARISON_KEYS.map(({ key, prp, exo, transplant }) => (
              <div key={key}>
                <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-1">{cmp[key]}</p>
                <div className="grid grid-cols-3 gap-2 text-xs text-text-muted">
                  <div className="bg-white rounded-lg p-2 text-center">
                    <div className="text-emerald-600 font-medium mb-0.5">PRP</div>
                    {cmp[prp as keyof typeof cmp]}
                  </div>
                  <div className="bg-white rounded-lg p-2 text-center">
                    <div className="text-violet-600 font-medium mb-0.5">Exosome</div>
                    {cmp[exo as keyof typeof cmp]}
                  </div>
                  <div className="bg-white rounded-lg p-2 text-center">
                    <div className="text-amber-600 font-medium mb-0.5">Transplant</div>
                    {cmp[transplant as keyof typeof cmp]}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            {BUSINESS.bookingUrl && (
              <Button href={BUSINESS.bookingUrl} variant="accent">{hr.bookFree}</Button>
            )}
            <Button href={BUSINESS.phone ? `tel:${BUSINESS.phone.replace(/\D/g, '')}` : '#'} variant="outline">
              {hr.callUs}
            </Button>
          </div>
        </div>

        {/* What makes our approach different */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {[
            { icon: Shield, titleKey: 'combinationTitle', bodyKey: 'combinationBody' },
            { icon: Leaf, titleKey: 'personalizedTitle', bodyKey: 'personalizedBody' },
            { icon: Star, titleKey: 'supervisedTitle', bodyKey: 'supervisedBody' },
          ].map(({ icon: Icon, titleKey, bodyKey }) => (
            <div key={titleKey} className="flex gap-4">
              <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="h-4 w-4 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-1">{hr[titleKey as keyof typeof hr] as string}</h4>
                <p className="text-text-muted text-sm leading-relaxed">{hr[bodyKey as keyof typeof hr] as string}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Full treatment detail cards */}
      <Section className="pt-0">
        <h2 className="font-heading text-2xl font-bold text-primary mb-6">{hr.treatmentDetails}</h2>
        <div className="space-y-6">
          {treatments.map((treatment) => (
            <TreatmentCard key={treatment.slug} treatment={treatment} />
          ))}
        </div>
      </Section>

      {/* Results gallery link */}
      <Section background="surface-alt">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-accent font-medium tracking-wider uppercase text-sm mb-2">{hr.beforeAfter}</p>
            <h2 className="font-heading text-2xl font-bold text-primary mb-2">{hr.seeResults}</h2>
            <p className="text-text-muted text-sm max-w-lg">{hr.seeResultsBody}</p>
          </div>
          <Button href="/services/hair-restoration/results" variant="accent" className="shrink-0">
            {hr.viewGallery}
          </Button>
        </div>
      </Section>

      <FAQSection
        subtitle={`Common questions about ${category.name.toLowerCase()} at InfinityU.`}
        faqs={category.faqs}
      />
      <ServiceCTA serviceName={category.name} showFinancing />
    </>
  );
}
