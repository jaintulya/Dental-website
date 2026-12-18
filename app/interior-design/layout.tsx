import type { Metadata } from 'next';
import { Italiana, Work_Sans } from 'next/font/google';
import { InteriorsShell } from '@/components/interiors/InteriorsShell';

const italiana = Italiana({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-interiors-serif',
  display: 'swap',
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-interiors-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aura Interiors — Interior Architecture & Turnkey Spaces, Ahmedabad',
  description:
    'Fixed-price turnkey residential interiors, bespoke kitchens, and natural stone & timber architecture in Thaltej, Ahmedabad with a 10-year warranty.',
};

export default function InteriorsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${italiana.variable} ${workSans.variable} font-[family-name:var(--font-interiors-sans)]`}
    >
      <InteriorsShell>{children}</InteriorsShell>
    </div>
  );
}
