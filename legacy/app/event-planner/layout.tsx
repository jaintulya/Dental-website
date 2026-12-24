import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Jost } from 'next/font/google';
import { buildNicheSocialMeta } from '@/lib/seo';

const bodoni = Bodoni_Moda({ subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--font-vm-display', display: 'swap' });
const jost = Jost({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-vm-body', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Velvet Marigold — Heritage Weddings & Events', template: '%s — Velvet Marigold' },
  description: 'Royal magenta & marigold wedding production house crafting architectural mandaps, sangeet stages, and galas.',
  icons: { icon: [{ url: '/favicons/event-planner.svg', type: 'image/svg+xml' }] },
  ...buildNicheSocialMeta({
    route: '/event-planner',
    siteName: 'Velvet Marigold',
    title: 'Velvet Marigold — Heritage Weddings & Events',
    description: 'Bespoke Indian wedding production & celebration monographs.',
    image: '/assets/event-planner/hero.jpg',
    imageAlt: 'Velvet Marigold twilight palace courtyard',
  }),
};

export const viewport: Viewport = { themeColor: '#6E1437' };

export default function EventPlannerLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${bodoni.variable} ${jost.variable}`}>{children}</div>;
}
