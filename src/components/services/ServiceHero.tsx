'use client';

import Image from 'next/image';
import { useSiteLanguage } from '@/i18n/site';

interface ServiceHeroProps {
  category: string;
  headline: string;
  description: string;
  image?: { src: string; alt: string };
  slug?: string;
}

export function ServiceHero({ category, headline, description, image, slug }: ServiceHeroProps) {
  const { t } = useSiteLanguage();
  const cat = slug ? t.serviceCategories[slug] : undefined;
  const displayCategory = cat?.name ?? category;
  const displayHeadline = cat?.headline ?? headline;
  const displayDesc = cat?.description ?? description;

  return (
    <section className="relative overflow-hidden gradient-primary">
      {image && (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(58,27,48,0.5) 0%, rgba(58,27,48,0.65) 100%)' }}
          />
        </>
      )}
      <div className="container-custom relative z-10 py-20 text-center">
        <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{displayCategory}</p>
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">{displayHeadline}</h1>
        <p className="text-white/80 text-lg max-w-2xl mx-auto">{displayDesc}</p>
      </div>
    </section>
  );
}
