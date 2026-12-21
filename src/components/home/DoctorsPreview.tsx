'use client';

import Image from 'next/image';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { doctors } from '@/data/doctors';
import { User } from 'lucide-react';
import { useSiteLanguage } from '@/i18n/site';

export function DoctorsPreview() {
  const { t } = useSiteLanguage();
  const s = t.doctorsSection;

  return (
    <Section>
      <div className="text-center mb-12">
        <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">{s.label}</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">{s.heading}</h2>
        <p className="text-text-muted max-w-2xl mx-auto">{s.description}</p>
      </div>

      <div className="max-w-sm mx-auto">
        {doctors.slice(0, 1).map((doctor) => (
          <Card key={doctor.slug} hover className="text-center">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent/20 to-secondary/20 mx-auto mb-6 flex items-center justify-center">
              {doctor.headshotUrl ? (
                <Image
                  src={doctor.headshotUrl}
                  alt={doctor.name}
                  width={128}
                  height={128}
                  sizes="128px"
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <User className="h-16 w-16 text-accent/50" />
              )}
            </div>
            <h3 className="font-heading text-2xl font-semibold mb-1">{doctor.name}</h3>
            <p className="text-text-muted mb-4">{doctor.title}</p>
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {doctor.credentials.map((cred) => (
                <Badge key={cred} variant="accent">{cred}</Badge>
              ))}
            </div>
            <p className="text-text-muted text-sm line-clamp-3 mb-6">
              {t.doctorBio[doctor.slug] ?? doctor.bio}
            </p>
            <Button href="/medical-professionals" variant="outline" size="sm">
              {s.viewProfile}
            </Button>
          </Card>
        ))}
      </div>
    </Section>
  );
}
