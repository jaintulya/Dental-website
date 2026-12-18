import type { Metadata } from 'next';
import { Gilda_Display, Hanken_Grotesk } from 'next/font/google';
import { RealtyShell } from '@/components/real-estate/RealtyShell';

const gildaDisplay = Gilda_Display({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-realty-serif',
  display: 'swap',
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-realty-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aura Realty — Luxury Villas & Sky Residences in West Ahmedabad',
  description:
    'RERA-registered buyer advisory across Ambli–Bopal, Sindhu Bhavan Road, Thaltej, and Science City with transparent property dossiers and site visits.',
};

export default function RealEstateLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${gildaDisplay.variable} ${hankenGrotesk.variable} font-[family-name:var(--font-realty-sans)]`}
    >
      <RealtyShell>{children}</RealtyShell>
    </div>
  );
}
