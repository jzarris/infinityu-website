'use client';

import { useState } from 'react';
import { Globe } from 'lucide-react';
import { useSiteLanguage, SITE_LANGUAGES } from '@/i18n/site';
import { cn } from '@/lib/utils';

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useSiteLanguage();
  const [open, setOpen] = useState(false);
  const current = SITE_LANGUAGES.find((l) => l.code === lang)!;

  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        aria-label={`Language: ${current.label}`}
        className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-sm font-medium text-primary hover:bg-surface transition-colors"
      >
        <Globe className="h-4 w-4 text-primary/70" />
        <span>{current.nativeLabel}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-lg border border-border py-1 min-w-[120px] z-50">
          {SITE_LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code); setOpen(false); }}
              className={cn(
                'w-full text-left px-4 py-2 text-sm transition-colors hover:bg-surface',
                l.code === lang ? 'text-accent font-semibold' : 'text-primary'
              )}
            >
              {l.nativeLabel} · {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
