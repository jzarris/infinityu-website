'use client';

import Link from 'next/link';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { BUSINESS } from '@/lib/constants';
import { Camera, Clock, Microscope } from 'lucide-react';
import { HairResultsGallery } from './HairResultsGallery';
import { useSiteLanguage } from '@/i18n/site';

export default function HairResultsPageContent() {
  const { t } = useSiteLanguage();
  const p = t.hairResultsPage;

  return (
    <>
      <div className="gradient-primary text-white py-16 md:py-20">
        <div className="container-custom">
          <Link href="/services/hair-restoration" className="text-white/60 text-sm hover:text-white/90 transition-colors inline-block mb-6">
            {p.backLink}
          </Link>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">{p.title}</h1>
          <p className="text-white/80 text-lg max-w-xl">{p.description}</p>
          <p className="text-white/50 text-xs mt-3">{p.disclaimer}</p>
        </div>
      </div>

      <Section>
        <HairResultsGallery />
      </Section>

      <Section background="surface-alt">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="flex gap-4">
            <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
              <Camera className="h-4 w-4 text-accent" />
            </div>
            <div>
              <h4 className="font-semibold text-primary mb-1">{p.lightT}</h4>
              <p className="text-text-muted text-sm leading-relaxed">{p.lightB}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
              <Clock className="h-4 w-4 text-accent" />
            </div>
            <div>
              <h4 className="font-semibold text-primary mb-1">{p.timeT}</h4>
              <p className="text-text-muted text-sm leading-relaxed">{p.timeB}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
              <Microscope className="h-4 w-4 text-accent" />
            </div>
            <div>
              <h4 className="font-semibold text-primary mb-1">{p.varyT}</h4>
              <p className="text-text-muted text-sm leading-relaxed">{p.varyB}</p>
            </div>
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
        </div>
      </Section>
    </>
  );
}
