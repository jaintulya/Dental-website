import type { Metadata, Viewport } from 'next';
import { Cinzel, Crimson_Pro, Mulish } from 'next/font/google';
import { buildNicheSocialMeta } from '@/lib/seo';

const cinzel = Cinzel({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-sc-display', display: 'swap' });
const crimson = Crimson_Pro({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-sc-serif', display: 'swap' });
const mulish = Mulish({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-sc-ui', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Surya Courtyard — Heritage Sanctuary & Pool Suites', template: '%s — Surya Courtyard' },
  description: 'Blue-hour reflection pool courtyard, carved sandstone suites, and direct reservation desk.',
  icons: { icon: [{ url: '/favicons/hotel-resort.svg', type: 'image/svg+xml' }] },
  ...buildNicheSocialMeta({
    route: '/hotel-resort',
    siteName: 'Surya Courtyard',
    title: 'Surya Courtyard — Heritage Sanctuary & Pool Suites',
    description: 'Lagoon teal & marigold boutique heritage resort.',
    image: '/assets/hotel-resort/hero-reset.jpg',
    imageAlt: 'Surya Courtyard reflection pool at twilight',
  }),
};

export const viewport: Viewport = { themeColor: '#0A4F5A' };

export default function HotelResortLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${cinzel.variable} ${crimson.variable} ${mulish.variable}`}>{children}</div>;
}
