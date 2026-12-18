import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import { SalonShell } from '@/components/salon/SalonShell';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-salon-serif',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-salon-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title:
    'Aura Beauty Atelier — Hair Couture, Bridal Artistry & Skin Rituals in Ahmedabad',
  description:
    'French balayage colour work, bespoke bridal drapes, and lymphatic sculpting facials at our sunlit Sindhu Bhavan Road atelier in Ahmedabad.',
};

export default function SalonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${cormorant.variable} ${jost.variable}`}>
      <SalonShell>{children}</SalonShell>
    </div>
  );
}
