import type { Metadata } from 'next';
import { Archivo, Nunito_Sans } from 'next/font/google';
import { CoachingShell } from '@/components/coaching/CoachingShell';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-coaching-display',
  display: 'swap',
});

const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-coaching-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aura Academy — Small-Batch JEE, NEET & Foundation Coaching, Ahmedabad',
  description:
    'Concept-first mentorship, bi-weekly diagnostic error reviews, transparent fees with EMI, and capped 36-student batches in Navrangpura, Ahmedabad.',
};

export default function CoachingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${archivo.variable} ${nunitoSans.variable} font-[family-name:var(--font-coaching-sans)]`}
    >
      <CoachingShell>{children}</CoachingShell>
    </div>
  );
}
