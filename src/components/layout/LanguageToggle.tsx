'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useSiteLanguage, SITE_LANGUAGES, type LanguageCode } from '@/i18n/site';
import { cn } from '@/lib/utils';

function Flag({ code, className }: { code: LanguageCode; className?: string }) {
  const cls = cn('h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/10', className);
  if (code === 'th') {
    return (
      <svg viewBox="0 0 30 20" className={cls} aria-hidden="true">
        <rect width="30" height="20" fill="#A51931" />
        <rect y="3.33" width="30" height="13.34" fill="#F4F5F8" />
        <rect y="6.67" width="30" height="6.66" fill="#2D2A4A" />
      </svg>
    );
  }
  if (code === 'es') {
    return (
      <svg viewBox="0 0 30 20" className={cls} aria-hidden="true">
        <rect width="30" height="20" fill="#AA151B" />
        <rect y="5" width="30" height="10" fill="#F1BF00" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 30 20" className={cls} aria-hidden="true">
      <rect width="30" height="20" fill="#B22234" />
      {[1, 3, 5, 7, 9, 11].map((i) => (
        <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#fff" />
      ))}
      <rect width="12" height={(7 * 20) / 13} fill="#3C3B6E" />
    </svg>
  );
}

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
        aria-expanded={open}
        className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-sm font-medium text-primary hover:bg-surface transition-colors"
      >
        <Flag code={current.code} />
        <span>{current.nativeLabel}</span>
        <ChevronDown className="h-3.5 w-3.5 text-primary/60" />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-lg border border-border py-1 min-w-[150px] z-50">
          {SITE_LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code); setOpen(false); }}
              className={cn(
                'w-full flex items-center gap-2.5 text-left px-4 py-2 text-sm transition-colors hover:bg-surface',
                l.code === lang ? 'text-accent font-semibold' : 'text-primary'
              )}
            >
              <Flag code={l.code} />
              {l.nativeLabel} · {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
