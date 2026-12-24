import type { Metadata, Viewport } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import { DentalBookingProvider } from '@/components/dental/DentalBookingContext';
import { buildNicheSocialMeta } from '@/lib/seo';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-me-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-me-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Mint & Enamel — Restorative & Cosmetic Dentistry',
    template: '%s — Mint & Enamel',
  },
  description: 'Calm glacier-mint dental clinic with daylight operatories, microscope care, transparent ₹ fee list, and easy appointment booking.',
  icons: { icon: [{ url: '/favicons/dentist.svg', type: 'image/svg+xml' }] },
  ...buildNicheSocialMeta({
    route: '/dentist',
    siteName: 'Mint & Enamel',
    title: 'Mint & Enamel — Restorative & Cosmetic Dentistry',
    description: 'Interactive smile case curtain, specialist team, and transparent fees.',
    image: '/assets/dentist/hero-operatory.jpg',
    imageAlt: 'Mint & Enamel sunlit operatory',
  }),
};

export const viewport: Viewport = { themeColor: '#0B4A3E' };

export default function DentistLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${fraunces.variable} ${plusJakarta.variable}`}>
      <DentalBookingProvider>{children}</DentalBookingProvider>
    </div>
  );
}
