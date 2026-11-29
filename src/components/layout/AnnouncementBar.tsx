'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const STORAGE_KEY = 'infinityu-announcement-dismissed-html';

export function AnnouncementBar() {
  const [html, setHtml] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    fetch('/api/announcement')
      .then((r) => r.json())
      .then(({ enabled, html: content }: { enabled: boolean; html: string }) => {
        if (!enabled || !content) return;
        try {
          const dismissed = localStorage.getItem(STORAGE_KEY);
          if (dismissed === content) return;
        } catch { /* private window */ }
        setHtml(content);
      })
      .catch(() => {});
  }, []);

  function handleDismiss() {
    setDismissed(true);
    if (html) {
      try { localStorage.setItem(STORAGE_KEY, html); } catch { /* private window */ }
    }
  }

  if (!html || dismissed) return null;

  return (
    <div className="text-sm py-2.5 px-4 relative" style={{ background: '#8b0a1a', color: '#fff4d6' }}>
      <div className="container-custom flex items-center justify-center">
        <div
          className="font-medium text-center [&_a]:underline [&_a]:font-semibold [&_a:hover]:no-underline"
          style={{ color: '#fff4d6' }}
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <button
          onClick={handleDismiss}
          className="absolute right-4 p-1 rounded opacity-70 hover:opacity-100"
          style={{ color: '#ffd54a' }}
          aria-label="Dismiss announcement"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
