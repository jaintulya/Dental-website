import type { Metadata } from 'next';
import { Marcellus, Mulish } from 'next/font/google';
import { HotelShell } from '@/components/hotel/HotelShell';

const marcellus = Marcellus({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-hotel-serif',
  display: 'swap',
});

const mulish = Mulish({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hotel-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aura Retreat — Plunge Pool Villas & Wetlands Sanctuary near Ahmedabad',
  description:
    'Private plunge pool villas, guided dawn Nal Sarovar canoe trails, and slow courtyard dining 55 minutes from Ahmedabad. Save 15% on direct bookings.',
};

export default function HotelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${marcellus.variable} ${mulish.variable} font-[family-name:var(--font-hotel-sans)]`}
    >
      <HotelShell>{children}</HotelShell>
    </div>
  );
}
