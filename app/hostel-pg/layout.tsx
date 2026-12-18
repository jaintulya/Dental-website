import type { Metadata } from 'next';
import { Nunito, Rubik } from 'next/font/google';
import { HostelShell } from '@/components/hostel/HostelShell';

const rubik = Rubik({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-hostel-display',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-hostel-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aura Living — Student Hostel & Working Professional PG, Vastrapur',
  description:
    'Single, twin, and triple-sharing rooms near Gujarat University & IIM-A with 3 home-style meals, 300 Mbps Wi-Fi, biometric entry, and zero-brokerage rent.',
};

export default function HostelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${rubik.variable} ${nunito.variable} font-[family-name:var(--font-hostel-sans)]`}
    >
      <HostelShell>{children}</HostelShell>
    </div>
  );
}
