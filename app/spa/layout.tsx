import type { Metadata } from 'next';
import { Lato, Tenor_Sans } from 'next/font/google';
import { SpaShell } from '@/components/spa/SpaShell';

const tenorSans = Tenor_Sans({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-spa-serif',
  display: 'swap',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-spa-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aura Wellness — Ayurvedic Spa & Bodywork Sanctuary, Ahmedabad',
  description:
    'Warm sesame abhyanga, myofascial screen release, bronze kansa facials, and quiet couples courtyard suites off Science City Road, Ahmedabad.',
};

export default function SpaLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${tenorSans.variable} ${lato.variable} font-[family-name:var(--font-spa-sans)]`}
    >
      <SpaShell>{children}</SpaShell>
    </div>
  );
}
