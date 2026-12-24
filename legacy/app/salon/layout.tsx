import type { Metadata, Viewport } from 'next';
import { Jost, Playfair_Display } from 'next/font/google';
import { buildNicheSocialMeta } from '@/lib/seo';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-vv-display',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-vv-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Verve & Velvet — Hair, Colour & Bridal Studio',
    template: '%s — Verve & Velvet',
  },
  description: 'Editorial vermilion-and-silk hair studio offering dry cuts, dimensional gloss, and bridal hair trials.',
  icons: { icon: [{ url: '/favicons/salon.svg', type: 'image/svg+xml' }] },
  ...buildNicheSocialMeta({
    route: '/salon',
    siteName: 'Verve & Velvet',
    title: 'Verve & Velvet — Hair, Colour & Bridal Studio',
    description: 'Private sunlit chairs, bridal lookbook, and direct chair booking.',
    image: '/assets/salon/hero.jpg',
    imageAlt: 'Verve & Velvet hair studio',
  }),
};

export const viewport: Viewport = { themeColor: '#D92B4B' };

export default function SalonLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${playfair.variable} ${jost.variable}`}>{children}</div>;
}
