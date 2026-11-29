import { Button } from '@/components/ui/Button';
import { BUSINESS } from '@/lib/constants';
import { HeroHeadline } from '@/components/home/HeroHeadline';
import { InteractivePuzzle } from '@/components/home/InteractivePuzzle';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft themed backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, var(--color-surface) 0%, var(--color-background) 100%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(60% 50% at 85% 20%, var(--color-accent-light) 0%, transparent 70%)',
        }}
      />

      <div className="container-custom relative z-10 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          {/* Copy */}
          <div className="max-w-xl">
            {/* Christmas promo button */}
            <style>{`
              .xmas-btn{display:inline-flex;align-items:center;gap:20px;padding:22px 44px;background:#8b0a1a;border:3px solid #ffd54a;border-radius:999px;color:#ffd54a;text-decoration:none;font-family:Inter,system-ui,sans-serif;box-shadow:0 0 18px rgba(255,213,74,.55),0 0 42px rgba(255,213,74,.3);transition:transform .15s ease,box-shadow .15s ease;animation:xmas-pulse 2.4s ease-in-out infinite;margin-bottom:1.5rem;}
              .xmas-btn:hover{transform:translateY(-3px) scale(1.03);box-shadow:0 0 26px rgba(255,213,74,.8),0 0 64px rgba(255,213,74,.45);}
              .xmas-icon{font-size:44px;line-height:1}
              .xmas-title{display:block;font-size:34px;font-weight:800;letter-spacing:-.5px;line-height:1.05;color:#ffd54a}
              .xmas-sub{display:block;font-size:16px;font-weight:700;color:#fff4d6;margin-top:6px;letter-spacing:1px;text-transform:uppercase}
              .xmas-arrow{font-size:34px;transition:transform .15s;color:#ffd54a}
              .xmas-btn:hover .xmas-arrow{transform:translateX(5px)}
              @keyframes xmas-pulse{0%,100%{box-shadow:0 0 18px rgba(255,213,74,.55),0 0 42px rgba(255,213,74,.3)}50%{box-shadow:0 0 28px rgba(255,213,74,.85),0 0 70px rgba(255,213,74,.45)}}
              @media(prefers-reduced-motion:reduce){.xmas-btn{animation:none}}
              @media(max-width:600px){.xmas-btn{padding:16px 28px;gap:14px}.xmas-icon{font-size:32px}.xmas-title{font-size:24px}.xmas-sub{font-size:13px}.xmas-arrow{font-size:24px}}
            `}</style>
            <a className="xmas-btn animate-fade-in" href="https://shop.infinity-u.com/" target="_blank" rel="noopener noreferrer" aria-label="12 Days of Xmas Sale – Coming Soon">
              <span className="xmas-icon" aria-hidden="true">🎁</span>
              <span>
                <span className="xmas-title">12 Days of Xmas Sale</span>
                <span className="xmas-sub">Coming Soon</span>
              </span>
              <span className="xmas-arrow" aria-hidden="true">→</span>
            </a>
            <p
              className="text-sm font-medium uppercase tracking-wider mb-4 animate-fade-in"
              style={{ color: 'var(--color-accent-dark)' }}
            >
              Huntington Beach Premier Med Spa
            </p>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl mb-6 leading-[1.05] animate-fade-in">
              <HeroHeadline />
            </h1>
            <p
              className="text-lg md:text-xl mb-10 leading-relaxed max-w-lg animate-fade-in"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Advanced aesthetic treatments and personalized care — from injectables and
              HiFu to body contouring and medical weight loss.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in">
              {BUSINESS.bookingUrl && (
                <Button href={BUSINESS.bookingUrl} variant="accent" size="lg">
                  Book a Consultation
                </Button>
              )}
              <Button href="/services" variant="outline" size="lg">
                Explore Services
              </Button>
              <a
                href={BUSINESS.shopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:opacity-70 transition-opacity self-center"
                style={{ color: 'var(--color-accent-dark)' }}
              >
                See our latest deals →
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md lg:ml-auto lg:mr-0">
            <InteractivePuzzle
              imageSrc="/images/tilepuzzle.jpg"
              cols={3}
              rows={4}
              alt="InfinityU feature image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
