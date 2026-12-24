import type { Metadata, Viewport } from 'next';
import { Courier_Prime, Instrument_Serif, Karla } from 'next/font/google';
import { buildNicheSocialMeta } from '@/lib/seo';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-ss-display',
  display: 'swap',
});

const karla = Karla({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ss-body',
  display: 'swap',
});

const courierPrime = Courier_Prime({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-ss-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Saffron Smoke — Wood-Fire Hearth & Courtyard Dining',
    template: '%s — Saffron Smoke',
  },
  description: 'Bold oxblood-and-saffron open-fire dining room with seafood, kebabs, brass handi dal, and courtyard seating.',
  icons: { icon: [{ url: '/favicons/restaurant.svg', type: 'image/svg+xml' }] },
  ...buildNicheSocialMeta({
    route: '/restaurant',
    siteName: 'Saffron Smoke',
    title: 'Saffron Smoke — Wood-Fire Hearth & Courtyard Dining',
    description: 'Live coal dishes, brass handis, and lantern-lit courtyard tables.',
    image: '/assets/restaurant/hero.jpg',
    imageAlt: 'Saffron Smoke candlelit wood-fire dining table',
  }),
};

export const viewport: Viewport = { themeColor: '#2A0B0E' };

export default function RestaurantLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${instrumentSerif.variable} ${karla.variable} ${courierPrime.variable}`}>{children}</div>;
}
