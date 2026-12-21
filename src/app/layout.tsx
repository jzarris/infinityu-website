import type { Metadata } from 'next';
import Script from 'next/script';
import {
  Playfair_Display,
  Inter,
  Cormorant_Garamond,
  Manrope,
  DM_Serif_Display,
  DM_Sans,
} from 'next/font/google';
import { generateSiteMetadata, generateLocalBusinessSchema } from '@/lib/seo';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { DEFAULT_HEADLINE } from '@/lib/headlines';
import { FaviconProvider } from '@/components/providers/FaviconProvider';
import { LanguageProvider } from '@/i18n/site';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-dm-serif',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = generateSiteMetadata();

// Inline script: apply saved headline variant before first paint to prevent FOUC
const headlineInitScript = `
(function() {
  try {
    var h = localStorage.getItem('infinityu-headline') || '${DEFAULT_HEADLINE}';
    document.documentElement.setAttribute('data-headline', h);
  } catch (e) {
    document.documentElement.setAttribute('data-headline', '${DEFAULT_HEADLINE}');
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const businessSchema = generateLocalBusinessSchema();

  const fontClasses = [
    playfair.variable,
    inter.variable,
    cormorant.variable,
    manrope.variable,
    dmSerif.variable,
    dmSans.variable,
  ].join(' ');

  return (
    <html lang="en" className={`theme-spa ${fontClasses}`}>
      <head>
        <meta name="theme-color" content="#FDF9FB" />
        {/* Preload puzzle image early — it's a CSS background-image so browsers discover it late */}
        <link rel="preload" as="image" href="/images/tilepuzzle.jpg" fetchPriority="high" />
        <script dangerouslySetInnerHTML={{ __html: headlineInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: businessSchema }}
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>
          <FaviconProvider />
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          {process.env.NEXT_PUBLIC_AESTHETICIQ_WIDGET === 'true' && (
            <Script src="https://app-staging.aestheticiq.app/api/v1/public/growth/chat/widget.js" data-aiq-chat="infinityu" strategy="afterInteractive" />
          )}
        </LanguageProvider>
      </body>
    </html>
  );
}
