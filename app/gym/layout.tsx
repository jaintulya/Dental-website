import type { Metadata } from 'next';
import { Anton, Barlow } from 'next/font/google';
import { GymShell } from '@/components/gym/GymShell';

const anton = Anton({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-gym-display',
  display: 'swap',
});

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-gym-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title:
    'Aura Iron Club — Strength & Metabolic Conditioning in Prahlad Nagar, Ahmedabad',
  description:
    'Calibrated racks, structured strength blocks, metabolic turf conditioning, cold plunge recovery, and transparent memberships in Prahlad Nagar, Ahmedabad.',
};

export default function GymLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${anton.variable} ${barlow.variable}`}>
      <GymShell>{children}</GymShell>
    </div>
  );
}
