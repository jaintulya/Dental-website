import type { Metadata, Viewport } from 'next';
import { Karla, Space_Mono, Syne } from 'next/font/google';
import { buildNicheSocialMeta } from '@/lib/seo';

const syne = Syne({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-bd-display', display: 'swap' });
const karla = Karla({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-bd-body', display: 'swap' });
const mono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-bd-mono', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Bunk & Desk — Student Residences & PG', template: '%s — Bunk & Desk' },
  description: 'Sunny marigold & cobalt modern student hostel with bright photo-led rooms and instant rent calculator.',
  icons: { icon: [{ url: '/favicons/hostel-pg.svg', type: 'image/svg+xml' }] },
  ...buildNicheSocialMeta({
    route: '/hostel-pg',
    siteName: 'Bunk & Desk',
    title: 'Bunk & Desk — Student Residences & PG',
    description: 'Zero-brokerage sunlit student rooms with meals and safety.',
    image: '/assets/hostel-pg/indian-twin-room.jpg',
    imageAlt: 'Bunk & Desk student twin room',
  }),
};

export const viewport: Viewport = { themeColor: '#FFC928' };

export default function HostelPgLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${syne.variable} ${karla.variable} ${mono.variable}`}>{children}</div>;
}
