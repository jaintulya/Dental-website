import type { Metadata, Viewport } from 'next';
import { Italiana, Tenor_Sans } from 'next/font/google';
import { buildNicheSocialMeta } from '@/lib/seo';

const italiana = Italiana({ subsets: ['latin'], weight: ['400'], variable: '--font-lm-display', display: 'swap' });
const tenor = Tenor_Sans({ subsets: ['latin'], weight: ['400'], variable: '--font-lm-body', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Lotus Mist — Ayurvedic Bathhouse & Wellness', template: '%s — Lotus Mist' },
  description: 'Botanical jade & lotus-pink spa sanctuary featuring dawn stone basin courtyard and curated bodywork rituals.',
  icons: { icon: [{ url: '/favicons/spa.svg', type: 'image/svg+xml' }] },
  ...buildNicheSocialMeta({
    route: '/spa',
    siteName: 'Lotus Mist',
    title: 'Lotus Mist — Ayurvedic Bathhouse & Wellness',
    description: 'Calm botanical therapies and quiet session booking.',
    image: '/assets/spa/hero-reset.jpg',
    imageAlt: 'Lotus Mist stone water basin at dawn',
  }),
};

export const viewport: Viewport = { themeColor: '#1E4D3B' };

export default function SpaLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${italiana.variable} ${tenor.variable}`}>{children}</div>;
}
