'use client';

import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { BUSINESS } from '@/lib/constants';
import { useSiteLanguage } from '@/i18n/site';

interface ServiceCTAProps {
  serviceName: string;
  showFinancing?: boolean;
}

export function ServiceCTA({ serviceName, showFinancing }: ServiceCTAProps) {
  const { t } = useSiteLanguage();
  const ui = t.serviceUI;

  return (
    <Section background="surface">
      <div className="text-center max-w-xl mx-auto">
        <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">
          {ui.interestedIn} {serviceName}?
        </h2>
        <p className="text-text-muted mb-6">{ui.ctaDesc}</p>
        <div className="flex flex-wrap justify-center gap-4">
          {BUSINESS.bookingUrl && (
            <Button href={BUSINESS.bookingUrl} variant="accent">{ui.bookNow}</Button>
          )}
          <Button href="/contact" variant="outline">{ui.askQuestion}</Button>
        </div>
        {showFinancing && (
          <p className="text-sm text-text-muted mt-5">
            {ui.financingNote}{' '}
            <a
              href={BUSINESS.cherryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline font-medium"
            >
              {ui.financingLink}
            </a>
          </p>
        )}
      </div>
    </Section>
  );
}
