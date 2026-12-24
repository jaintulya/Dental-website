import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, JetBrains_Mono, Unbounded } from 'next/font/google';
import { buildNicheSocialMeta } from '@/lib/seo';

const unbounded = Unbounded({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-sa-display', display: 'swap' });
const hanken = Hanken_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sa-body', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-sa-mono', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Skyline Atelier — Luxury Residences & Advisory', template: '%s — Skyline Atelier' },
  description: 'Architectural villas, sky penthouses, live EMI planner, and private site visits in West Ahmedabad.',
  icons: { icon: [{ url: '/favicons/real-estate.svg', type: 'image/svg+xml' }] },
  ...buildNicheSocialMeta({
    route: '/real-estate',
    siteName: 'Skyline Atelier',
    title: 'Skyline Atelier — Luxury Residences & Advisory',
    description: 'Terracotta & midnight-ink luxury property portfolio.',
    image: '/assets/real-estate/villa-exterior.jpg',
    imageAlt: 'Skyline Atelier luxury villa',
  }),
};

export const viewport: Viewport = { themeColor: '#0B1220' };

export default function RealEstateLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${unbounded.variable} ${hanken.variable} ${mono.variable}`}>{children}</div>;
}
