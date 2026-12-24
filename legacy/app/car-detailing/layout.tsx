import type { Metadata, Viewport } from 'next';
import { Barlow, Chakra_Petch, JetBrains_Mono } from 'next/font/google';
import { buildNicheSocialMeta } from '@/lib/seo';

const chakra = Chakra_Petch({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-ag-display', display: 'swap' });
const barlow = Barlow({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-ag-body', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-ag-mono', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Apex Gloss Lab — PPF, Ceramic & Paint Correction', template: '%s — Apex Gloss Lab' },
  description: 'Dark hex-LED detailing studio with real optical paint comparison and instant bay booking.',
  icons: { icon: [{ url: '/favicons/car-detailing.svg', type: 'image/svg+xml' }] },
  ...buildNicheSocialMeta({
    route: '/car-detailing',
    siteName: 'Apex Gloss Lab',
    title: 'Apex Gloss Lab — PPF, Ceramic & Paint Correction',
    description: 'Hyper cyan & carbon automotive protection studio.',
    image: '/assets/car-detailing/led-tunnel-hero.jpg',
    imageAlt: 'Apex Gloss Lab black coupe in LED tunnel',
  }),
};

export const viewport: Viewport = { themeColor: '#07090D' };

export default function CarDetailingLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${chakra.variable} ${barlow.variable} ${mono.variable}`}>{children}</div>;
}
