'use client';

import Link from 'next/link';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { BUSINESS } from '@/lib/constants';
import { useSiteLanguage } from '@/i18n/site';

export default function HairLossGuideContent() {
  const { t } = useSiteLanguage();
  const p = t.hairLossGuide;

  const TYPES = [
    {
      name: p.t1name, badge: p.t1badge, badgeColor: 'bg-amber-100 text-amber-700', who: p.t1who,
      body: p.t1body, treatments: [p.t1tr1, p.t1tr2, p.t1tr3],
    },
    {
      name: p.t2name, badge: p.t2badge, badgeColor: 'bg-blue-100 text-blue-700', who: p.t2who,
      body: p.t2body, treatments: [p.t2tr1, p.t2tr2],
    },
    {
      name: p.t3name, badge: p.t3badge, badgeColor: 'bg-violet-100 text-violet-700', who: p.t3who,
      body: p.t3body, treatments: [p.t3tr1],
    },
    {
      name: p.t4name, badge: p.t4badge, badgeColor: 'bg-red-100 text-red-700', who: p.t4who,
      body: p.t4body, treatments: [p.t4tr1, p.t4tr2],
    },
    {
      name: p.t5name, badge: p.t5badge, badgeColor: 'bg-emerald-100 text-emerald-700', who: p.t5who,
      body: p.t5body, treatments: [p.t5tr1, p.t5tr2, p.t5tr3],
    },
    {
      name: p.t6name, badge: p.t6badge, badgeColor: 'bg-gray-100 text-gray-700', who: p.t6who,
      body: p.t6body, treatments: [p.t6tr1, p.t6tr2],
    },
  ];

  const NORWOOD = [
    { stage: 'I', desc: p.n1desc },
    { stage: 'II', desc: p.n2desc },
    { stage: 'III', desc: p.n3desc },
    { stage: 'IIIv', desc: p.n3vdesc },
    { stage: 'IV', desc: p.n4desc },
    { stage: 'V', desc: p.n5desc },
    { stage: 'VI', desc: p.n6desc },
    { stage: 'VII', desc: p.n7desc },
  ];

  const LUDWIG = [
    { stage: 'I', desc: p.l1desc },
    { stage: 'II', desc: p.l2desc },
    { stage: 'III', desc: p.l3desc },
  ];

  const TREATMENTS = [
    {
      href: '/services/hair-restoration/prp',
      label: 'PRP Therapy',
      badge: 'Non-Surgical',
      badgeColor: 'bg-emerald-100 text-emerald-700',
      forItems: ['Early–moderate thinning', 'Active shedding', 'Post-partum loss', 'Maintenance after transplant'],
    },
    {
      href: '/services/hair-restoration/exosome',
      label: 'Exosome Therapy',
      badge: 'Non-Surgical · Advanced',
      badgeColor: 'bg-violet-100 text-violet-700',
      forItems: ['Moderate–advanced thinning', 'Plateaued PRP results', 'Maximum non-surgical potency', 'Post-transplant support'],
    },
    {
      href: '/services/hair-restoration/transplant',
      label: 'Hair Transplant',
      badge: 'Surgical · Permanent',
      badgeColor: 'bg-amber-100 text-amber-700',
      forItems: ['Significant / patterned loss', 'Bald or near-bald areas', 'Permanent one-time solution', 'Norwood 4–7 / Ludwig 2–3'],
    },
  ];

  const navLinks = [p.nav1, p.nav2, p.nav3, p.nav4];

  return (
    <>
      <div className="gradient-primary text-white py-16 md:py-20">
        <div className="container-custom">
          <Link href="/services/hair-restoration" className="text-white/60 text-sm hover:text-white/90 transition-colors inline-block mb-6">
            {p.backLink}
          </Link>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">{p.title}</h1>
          <p className="text-white/80 text-lg max-w-xl mb-6">{p.description}</p>
          <nav className="flex flex-wrap gap-3">
            {navLinks.map((label) => (
              <a key={label} href={`#${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="text-white/70 text-sm hover:text-white transition-colors underline underline-offset-2">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <Section id="types-of-hair-loss">
        <div className="max-w-3xl">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.causesLabel}</p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-8">{p.typesHeading}</h2>
          <div className="space-y-8">
            {TYPES.map((ty) => (
              <div key={ty.name} className="border border-border rounded-2xl p-6">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <h3 className="font-heading text-xl font-bold text-primary">{ty.name}</h3>
                  <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${ty.badgeColor}`}>{ty.badge}</span>
                  <span className="text-xs text-text-muted">· {ty.who}</span>
                </div>
                <p className="text-text-muted leading-relaxed mb-4">{ty.body}</p>
                <div>
                  <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">{p.treatOpts}</p>
                  <div className="flex flex-wrap gap-2">
                    {ty.treatments.filter(Boolean).map((tr) => (
                      <span key={tr} className="text-xs bg-surface-alt text-text-muted px-3 py-1 rounded-full">{tr}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section background="surface-alt" id="norwood-scale-men-">
        <div className="max-w-2xl">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.norwoodLabel}</p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-2">{p.norwoodHeading}</h2>
          <p className="text-text-muted mb-8">{p.norwoodDesc}</p>
          <div className="space-y-3">
            {NORWOOD.map((n) => (
              <div key={n.stage} className="flex gap-4 bg-white rounded-xl p-4 border border-border">
                <div className="w-10 h-10 rounded-full bg-accent/10 text-accent font-bold text-sm flex items-center justify-center shrink-0">
                  {n.stage}
                </div>
                <div>
                  <p className="font-semibold text-primary text-sm mb-0.5">{p.norStage} {n.stage}</p>
                  <p className="text-text-muted text-sm leading-relaxed">{n.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="text-amber-800 text-sm leading-relaxed">{p.norwoodNote}</p>
          </div>
        </div>
      </Section>

      <Section id="ludwig-scale-women-">
        <div className="max-w-2xl">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.ludwigLabel}</p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-2">{p.ludwigHeading}</h2>
          <p className="text-text-muted mb-8">{p.ludwigDesc}</p>
          <div className="space-y-3">
            {LUDWIG.map((l) => (
              <div key={l.stage} className="flex gap-4 bg-surface-alt rounded-xl p-4 border border-border">
                <div className="w-10 h-10 rounded-full bg-accent/10 text-accent font-bold text-sm flex items-center justify-center shrink-0">
                  {l.stage}
                </div>
                <div>
                  <p className="font-semibold text-primary text-sm mb-0.5">{p.norStage} {l.stage}</p>
                  <p className="text-text-muted text-sm leading-relaxed">{l.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-violet-50 border border-violet-200 rounded-xl p-4">
            <p className="text-violet-800 text-sm leading-relaxed">{p.ludwigNote}</p>
          </div>
        </div>
      </Section>

      <Section background="surface-alt" id="which-treatment-is-right-for-me">
        <div className="max-w-3xl">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.choosingLabel}</p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-6">{p.choosingHeading}</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {TREATMENTS.map((c) => (
              <Link key={c.href} href={c.href} className="bg-white rounded-2xl p-5 border border-border hover:shadow-md transition-shadow block">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.badgeColor} inline-block mb-3`}>{c.badge}</span>
                <h4 className="font-semibold text-primary mb-3">{c.label}</h4>
                <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">{p.bestFor}</p>
                <ul className="space-y-1">
                  {c.forItems.map((item) => (
                    <li key={item} className="text-xs text-text-muted leading-relaxed">· {item}</li>
                  ))}
                </ul>
                <p className="text-accent text-xs font-medium mt-3">{p.learnMore}</p>
              </Link>
            ))}
          </div>
          <p className="text-text-muted text-sm mt-6">{p.choosingNote}</p>
        </div>
      </Section>

      <Section background="surface">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">{p.ctaHeading}</h2>
          <p className="text-text-muted mb-6">{p.ctaBody}</p>
          <div className="flex flex-wrap justify-center gap-4">
            {BUSINESS.bookingUrl && <Button href={BUSINESS.bookingUrl} variant="accent">{p.bookConsult}</Button>}
            <Button href={`tel:${BUSINESS.phoneRaw}`} variant="outline">Call {BUSINESS.phone}</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
