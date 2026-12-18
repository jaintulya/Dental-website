import type { Metadata } from 'next';
import { Barlow, Chakra_Petch } from 'next/font/google';
import { AutoShell } from '@/components/auto/AutoShell';

const chakra = Chakra_Petch({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-auto-display',
  display: 'swap',
});

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-auto-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aura Auto Studio — TPU PPF, 9H Ceramic & Paint Correction, S.G. Highway',
  description:
    'Dust-controlled 190-micron optical TPU PPF, ultrasonic clearcoat swirl correction, and 9H ceramic coating with E-Warranty on S.G. Highway, Ahmedabad.',
};

export default function AutoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${chakra.variable} ${barlow.variable} font-[family-name:var(--font-auto-sans)]`}
    >
      <AutoShell>{children}</AutoShell>
    </div>
  );
}
