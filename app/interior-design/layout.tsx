import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Work_Sans } from 'next/font/google';
import { buildNicheSocialMeta } from '@/lib/seo';

const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--font-tf-display', display: 'swap' });
const workSans = Work_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-tf-body', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Terra Form Studio — Interior Architecture & Design', template: '%s — Terra Form Studio' },
  description: 'Ultramarine, clay & limewash architectural interiors with live palette shifter and turnkey sq.ft. estimator.',
  icons: { icon: [{ url: '/favicons/interior-design.svg', type: 'image/svg+xml' }] },
  ...buildNicheSocialMeta({
    route: '/interior-design',
    siteName: 'Terra Form Studio',
    title: 'Terra Form Studio — Interior Architecture & Design',
    description: 'Curved plaster interiors, material craft, and turnkey execution.',
    image: '/assets/interior-design/hero-reset.jpg',
    imageAlt: 'Terra Form Studio living room with ultramarine art',
  }),
};

export const viewport: Viewport = { themeColor: '#1E40AF' };

export default function InteriorDesignLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${cormorant.variable} ${workSans.variable}`}>{children}</div>;
}
