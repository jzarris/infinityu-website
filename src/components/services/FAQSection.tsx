'use client';

import { Section } from '@/components/ui/Section';
import { Accordion } from '@/components/ui/Accordion';
import { useSiteLanguage } from '@/i18n/site';

interface FAQSectionProps {
  title?: string;
  subtitle?: string;
  faqs: { question: string; answer: string }[];
}

export function FAQSection({ title, subtitle, faqs }: FAQSectionProps) {
  const { t } = useSiteLanguage();

  if (!faqs || faqs.length === 0) return null;

  const displayTitle = title ?? 'Frequently Asked Questions';
  const translatedFaqs = faqs.map((faq) => {
    const entry = t.faqs[faq.question];
    return { question: entry?.q ?? faq.question, answer: entry?.a ?? faq.answer };
  });

  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl mb-3">{displayTitle}</h2>
          {subtitle && (
            <p className="text-base md:text-lg" style={{ color: 'var(--color-text-muted)' }}>
              {subtitle}
            </p>
          )}
        </div>
        <Accordion items={translatedFaqs} />
      </div>
    </Section>
  );
}
