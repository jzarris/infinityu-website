'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { BUSINESS } from '@/lib/constants';
import { Check, Scissors } from 'lucide-react';
import { useSiteLanguage } from '@/i18n/site';

export default function TransplantContent() {
  const { t } = useSiteLanguage();
  const p = t.transplantPage;

  const STEPS = [
    { n: 1, title: p.st1t, body: p.st1b },
    { n: 2, title: p.st2t, body: p.st2b },
    { n: 3, title: p.st3t, body: p.st3b },
    { n: 4, title: p.st4t, body: p.st4b },
    { n: 5, title: p.st5t, body: p.st5b },
    { n: 6, title: p.st6t, body: p.st6b },
  ];

  const FUE_VS_FUT = [
    { label: p.cr1l, fue: p.cr1fue, fut: p.cr1fut },
    { label: p.cr2l, fue: p.cr2fue, fut: p.cr2fut },
    { label: p.cr3l, fue: p.cr3fue, fut: p.cr3fut },
    { label: p.cr4l, fue: p.cr4fue, fut: p.cr4fut },
    { label: p.cr5l, fue: p.cr5fue, fut: p.cr5fut },
    { label: p.cr6l, fue: p.cr6fue, fut: p.cr6fut },
  ];

  const TIMELINE = [
    { phase: p.tl1p, title: p.tl1t, body: p.tl1b },
    { phase: p.tl2p, title: p.tl2t, body: p.tl2b },
    { phase: p.tl3p, title: p.tl3t, body: p.tl3b },
    { phase: p.tl4p, title: p.tl4t, body: p.tl4b },
  ];

  const FAQS = [
    { q: p.f1q, a: p.f1a },
    { q: p.f2q, a: p.f2a },
    { q: p.f3q, a: p.f3a },
    { q: p.f4q, a: p.f4a },
    { q: p.f5q, a: p.f5a },
  ];

  const goodCandidates = [p.gc1, p.gc2, p.gc3, p.gc4, p.gc5];

  return (
    <>
      <div className="gradient-primary text-white py-16 md:py-20">
        <div className="container-custom">
          <Link href="/services/hair-restoration" className="text-white/60 text-sm hover:text-white/90 transition-colors inline-block mb-6">
            {p.backLink}
          </Link>
          <span className="inline-block bg-amber-500/20 text-amber-300 text-xs font-semibold px-3 py-1 rounded-full mb-4">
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
            <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.procLabel}</p>
            <h2 className="font-heading text-3xl font-bold text-primary mb-4">{p.procHeading}</h2>
            <p className="text-text-muted text-lg leading-relaxed mb-4">{p.procBody1}</p>
            <p className="text-text-muted leading-relaxed mb-8">{p.procBody2}</p>
            <blockquote className="border-l-4 border-accent pl-6 py-2 mb-8">
              <p className="text-primary text-lg leading-relaxed mb-3 italic">&ldquo;{p.quote}&rdquo;</p>
              <cite className="text-text-muted text-sm not-italic">{p.quoteCite}</cite>
            </blockquote>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: '💉', title: p.sciCard1t, body: p.sciCard1b },
                { icon: '🎯', title: p.sciCard2t, body: p.sciCard2b },
                { icon: '🔬', title: p.sciCard3t, body: p.sciCard3b },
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
              src="/images/hair-results/81db1074-4ae5-44d5-80ba-2c85a4931f2c.jpg"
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

      <Section>
        <div className="max-w-2xl">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.cmpLabel}</p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-6">{p.cmpHeading}</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left py-2 pr-4 font-semibold text-primary w-1/3"></th>
                  <th className="text-center py-2 px-4 font-semibold text-amber-700">FUE</th>
                  <th className="text-center py-2 px-4 font-semibold text-text-muted">FUT (Strip)</th>
                </tr>
              </thead>
              <tbody>
                {FUE_VS_FUT.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? 'bg-surface-alt/50' : ''}>
                    <td className="py-2.5 pr-4 font-medium text-primary rounded-l-lg">{row.label}</td>
                    <td className="py-2.5 px-4 text-center text-primary font-medium">{row.fue}</td>
                    <td className="py-2.5 px-4 text-center text-text-muted">{row.fut}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section background="surface-alt">
        <div className="max-w-2xl">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.tlLabel}</p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-8">{p.tlHeading}</h2>
          <div className="space-y-0">
            {TIMELINE.map((tl, i) => (
              <div key={tl.phase} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-accent shrink-0 mt-1.5" />
                  {i < TIMELINE.length - 1 && <div className="w-0.5 bg-border flex-1 mt-1" />}
                </div>
                <div className="pb-6">
                  <div className="text-xs font-semibold text-accent uppercase tracking-wider mb-1">{tl.phase}</div>
                  <h4 className="font-semibold text-primary mb-1">{tl.title}</h4>
                  <p className="text-text-muted text-sm leading-relaxed">{tl.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-xl p-5 border border-border mt-2">
            <div className="flex items-start gap-3">
              <Scissors className="h-4 w-4 text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-primary text-sm mb-1">{p.exoTipT}</h4>
                <p className="text-text-muted text-xs leading-relaxed">{p.exoTipB}</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="max-w-2xl">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{p.candLabel}</p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-6">{p.candHeading}</h2>
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-primary mb-3">{p.goodLabel}</h3>
              <ul className="space-y-2">
                {goodCandidates.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-muted">
                    <Check className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />{item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-3">{p.nsLabel}</h3>
              <p className="text-text-muted text-sm leading-relaxed mb-3">{p.nsBody}</p>
              <Link href="/services/hair-restoration/prp" className="text-accent text-sm font-medium hover:underline">{p.prpLink}</Link>
              <span className="text-text-muted text-sm mx-2">·</span>
              <Link href="/services/hair-restoration/exosome" className="text-accent text-sm font-medium hover:underline">{p.exoLink}</Link>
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
