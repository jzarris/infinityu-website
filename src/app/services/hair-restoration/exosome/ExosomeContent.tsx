'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { BUSINESS } from '@/lib/constants';
import { Check, Zap } from 'lucide-react';
import { useSiteLanguage } from '@/i18n/site';

export default function ExosomeContent() {
  const { t } = useSiteLanguage();
  const p = t.exosomePage;

  const STEPS = [
    { n: 1, title: p.st1t, body: p.st1b },
    { n: 2, title: p.st2t, body: p.st2b },
    { n: 3, title: p.st3t, body: p.st3b },
    { n: 4, title: p.st4t, body: p.st4b },
  ];

  const COMPARISON = [
    { label: p.cr1l, prp: p.cr1prp, exo: p.cr1exo },
    { label: p.cr2l, prp: p.cr2prp, exo: p.cr2exo },
    { label: p.cr3l, prp: p.cr3prp, exo: p.cr3exo },
    { label: p.cr4l, prp: p.cr4prp, exo: p.cr4exo },
    { label: p.cr5l, prp: p.cr5prp, exo: p.cr5exo },
    { label: p.cr6l, prp: p.cr6prp, exo: p.cr6exo },
  ];

  const PROTOCOLS = [
    { title: p.p1t, badge: p.p1badge, badgeColor: 'bg-violet-100 text-violet-700', body: p.p1b },
    { title: p.p2t, badge: p.p2badge, badgeColor: 'bg-emerald-100 text-emerald-700', body: p.p2b },
    { title: p.p3t, badge: p.p3badge, badgeColor: 'bg-amber-100 text-amber-700', body: p.p3b },
  ];

  const FAQS = [
    { q: p.f1q, a: p.f1a },
    { q: p.f2q, a: p.f2a },
    { q: p.f3q, a: p.f3a },
    { q: p.f4q, a: p.f4a },
    { q: p.f5q, a: p.f5a },
  ];

  const goodCandidates = [p.gc1, p.gc2, p.gc3, p.gc4, p.gc5, p.gc6];
  const transplantItems = [p.tg1, p.tg2, p.tg3];

  return (
    <>
      <div className="gradient-primary text-white py-16 md:py-20">
        <div className="container-custom">
          <Link href="/services/hair-restoration" className="text-white/60 text-sm hover:text-white/90 transition-colors inline-block mb-6">
            {p.backLink}
          </Link>
          <span className="inline-block bg-violet-500/20 text-violet-300 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            {p.badge}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">{p.title}</h1>
          <p className="text-white/80 text-lg max-w-xl mb-8">{p.description}</p>
          <div className="flex flex-wrap gap-4 mb-8">
            {[
              { value: p.stat1v, label: p.stat1l },
              { value: p.stat2v, label: p.stat2l },
              { value: p.stat3v, label: p.stat3l },
              { value: p.stat4v, label: p.stat4l },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 rounded-xl px-5 py-3 text-center">
                <div className="text-lg font-bold">{s.value}</div>
                <div className="text-xs text-white/60">{s.label}</div>
              </div>
            ))}
          </div>
          {BUSINESS.bookingUrl && (
            <Button href={BUSINESS.bookingUrl} variant="accent">{p.bookFree}</Button>
          )}
        </div>
      </div>

      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.sciLabel}</p>
            <h2 className="font-heading text-3xl font-bold text-primary mb-4">{p.sciHeading}</h2>
            <p className="text-text-muted text-lg leading-relaxed mb-4">{p.sciBody1}</p>
            <p className="text-text-muted leading-relaxed mb-4">{p.sciBody2}</p>
            <p className="text-text-muted leading-relaxed mb-8">{p.sciBody3}</p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: '🔬', title: p.sciCard1t, body: p.sciCard1b },
                { icon: '⚡', title: p.sciCard2t, body: p.sciCard2b },
                { icon: '🧬', title: p.sciCard3t, body: p.sciCard3b },
              ].map((c) => (
                <div key={c.title} className="bg-surface-alt rounded-xl p-5 text-center">
                  <div className="text-2xl mb-2">{c.icon}</div>
                  <h4 className="font-semibold text-primary text-sm mb-1">{c.title}</h4>
                  <p className="text-text-muted text-xs leading-relaxed">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
            <Image
              src="/images/hair-results/7b3535e2-6386-4d1e-9252-0453c01644c7.jpg"
              alt={p.imgCaption}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent px-4 py-3">
              <p className="text-white text-xs font-medium">{p.imgCaption}</p>
              <p className="text-white/60 text-xs">{p.imgDisc}</p>
            </div>
          </div>
        </div>
      </Section>

      <Section background="surface-alt">
        <div className="max-w-2xl">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.cmpLabel}</p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-6">{p.cmpHeading}</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left py-2 pr-4 font-semibold text-primary w-1/3"></th>
                  <th className="text-center py-2 px-4 font-semibold text-emerald-700">PRP</th>
                  <th className="text-center py-2 px-4 font-semibold text-violet-700">Exosome</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? 'bg-white/60' : ''}>
                    <td className="py-2.5 pr-4 font-medium text-primary rounded-l-lg">{row.label}</td>
                    <td className="py-2.5 px-4 text-center text-text-muted">{row.prp}</td>
                    <td className="py-2.5 px-4 text-center text-text-muted font-medium">{row.exo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-text-muted text-sm mt-4">{p.cmpNote}</p>
        </div>
      </Section>

      <Section>
        <div className="max-w-2xl">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.stLabel}</p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-8">{p.stHeading}</h2>
          <div className="space-y-6">
            {STEPS.map((s) => (
              <div key={s.n} className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-accent text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">{s.n}</div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">{s.title}</h4>
                  <p className="text-text-muted text-sm leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section background="surface-alt">
        <div className="max-w-3xl">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.protLabel}</p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-6">{p.protHeading}</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {PROTOCOLS.map((pr) => (
              <div key={pr.title} className="bg-white rounded-2xl p-5 shadow-sm border border-border">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${pr.badgeColor} inline-block mb-3`}>{pr.badge}</span>
                <h4 className="font-semibold text-primary mb-2">{pr.title}</h4>
                <p className="text-text-muted text-sm leading-relaxed">{pr.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="max-w-3xl">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.candLabel}</p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-6">{p.candHeading}</h2>
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-primary mb-3 flex items-center gap-2">
                <Zap className="h-4 w-4 text-violet-600" /> {p.goodLabel}
              </h3>
              <ul className="space-y-2">
                {goodCandidates.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-muted">
                    <Check className="h-3.5 w-3.5 text-violet-600 shrink-0 mt-0.5" />{item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-3">{p.trLabel}</h3>
              <p className="text-text-muted text-sm leading-relaxed mb-3">{p.trIntro}</p>
              <ul className="space-y-2 mb-4">
                {transplantItems.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-muted">
                    <Check className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />{item}
                  </li>
                ))}
              </ul>
              <p className="text-text-muted text-sm leading-relaxed">{p.trNote}</p>
              <Link href="/services/hair-restoration/transplant" className="text-accent text-sm font-medium hover:underline mt-3 inline-block">
                {p.trLink}
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section background="surface-alt">
        <div className="max-w-2xl">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.faqLabel}</p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-8">{p.faqHeading}</h2>
          <div className="space-y-6">
            {FAQS.map((f) => (
              <div key={f.q} className="border-b border-border pb-6 last:border-0 last:pb-0">
                <h4 className="font-semibold text-primary mb-2">{f.q}</h4>
                <p className="text-text-muted text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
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
          <p className="text-sm text-text-muted mt-5">
            {p.finNote}{' '}
            <a href={BUSINESS.cherryUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-medium">
              {p.checkOpts}
            </a>
          </p>
        </div>
      </Section>
    </>
  );
}
