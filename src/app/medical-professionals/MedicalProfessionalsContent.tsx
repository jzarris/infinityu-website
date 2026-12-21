'use client';

import Image from 'next/image';
import { Section } from '@/components/ui/Section';
import { Badge } from '@/components/ui/Badge';
import { doctors } from '@/data/doctors';
import { User, Award } from 'lucide-react';
import { useSiteLanguage } from '@/i18n/site';

export function MedicalProfessionalsContent() {
  const { t } = useSiteLanguage();
  const s = t.doctorsPage;
  const doctor = doctors[0];

  return (
    <>
      <section className="gradient-primary py-20">
        <div className="container-custom text-center">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{s.label}</p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">{s.heading}</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">{s.description}</p>
        </div>
      </section>

      {doctor && (
        <Section background="white">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="shrink-0">
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-2xl bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center overflow-hidden">
                {doctor.headshotUrl ? (
                  <Image
                    src={doctor.headshotUrl}
                    alt={doctor.name}
                    width={320}
                    height={320}
                    sizes="(min-width: 1024px) 320px, 256px"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="h-24 w-24 text-accent/40" />
                )}
              </div>
            </div>

            <div className="flex-1">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-2">{doctor.name}</h2>
              <p className="text-accent font-medium text-lg mb-4">{doctor.title}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {doctor.credentials.map((cred) => (
                  <Badge key={cred} variant="accent">
                    <Award className="h-3.5 w-3.5 mr-1" />
                    {cred}
                  </Badge>
                ))}
              </div>

              <p className="text-text-muted leading-relaxed mb-6">
                {t.doctorBio[doctor.slug] ?? doctor.bio}
              </p>

              <div className="mb-8">
                <h3 className="font-semibold text-sm mb-3">{s.specializations}</h3>
                <div className="flex flex-wrap gap-2">
                  {doctor.specializations.map((spec) => (
                    <Badge key={spec} variant="outline">{spec}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>
      )}
    </>
  );
}
