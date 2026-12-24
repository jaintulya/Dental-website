import type { Metadata, Viewport } from 'next';
import { Archivo_Black, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { buildNicheSocialMeta } from '@/lib/seo';

const archivoBlack = Archivo_Black({ subsets: ['latin'], weight: ['400'], variable: '--font-rh-display', display: 'swap' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-rh-body', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-rh-mono', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Rankhaus — JEE, NEET & Foundation Coaching', template: '%s — Rankhaus' },
  description: 'Electric-indigo small-batch academic coaching institute with transparent tuition and live demo booking.',
  icons: { icon: [{ url: '/favicons/coaching.svg', type: 'image/svg+xml' }] },
  ...buildNicheSocialMeta({
    route: '/coaching',
    siteName: 'Rankhaus',
    title: 'Rankhaus — JEE, NEET & Foundation Coaching',
    description: 'Capped classroom halls, weekly audits, and faculty mentorship.',
    image: '/assets/coaching/classroom.jpg',
    imageAlt: 'Rankhaus classroom lecture',
  }),
};

export const viewport: Viewport = { themeColor: '#1A237E' };

export default function CoachingLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${archivoBlack.variable} ${jakarta.variable} ${mono.variable}`}>{children}</div>;
}
