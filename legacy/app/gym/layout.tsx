import type { Metadata, Viewport } from 'next';
import { Archivo, Barlow_Condensed, JetBrains_Mono } from 'next/font/google';
import { buildNicheSocialMeta } from '@/lib/seo';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-gv-display',
  display: 'swap',
});

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-gv-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-gv-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Iron Voltage — Strength & Performance Club',
    template: '%s — Iron Voltage',
  },
  description:
    'Calibrated power racks, oak platforms, 40m turf sled lanes, and capped coached strength blocks in Prahlad Nagar, Ahmedabad.',
  icons: { icon: [{ url: '/favicons/gym.svg', type: 'image/svg+xml' }] },
  ...buildNicheSocialMeta({
    route: '/gym',
    siteName: 'Iron Voltage',
    title: 'Iron Voltage — Strength & Performance Club',
    description: 'Acid-lime industrial strength gym with transparent fees and free trial booking.',
    image: '/assets/gym/warehouse-hero.jpg',
    imageAlt: 'Iron Voltage strength gym floor',
  }),
};

export const viewport: Viewport = { themeColor: '#0A0B0E' };

export default function GymLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${barlowCondensed.variable} ${archivo.variable} ${jetbrainsMono.variable}`}>
      {children}
    </div>
  );
}
