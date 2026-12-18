import type { Metadata } from 'next';
import { Montserrat, Prata } from 'next/font/google';
import { EventsShell } from '@/components/events/EventsShell';

const prata = Prata({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-events-display',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-events-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Utsav Events & Weddings — Luxury Wedding Planner & Decor, Bhopal',
  description:
    'Bespoke Indian wedding planning, architectural mandap decor, Haldi & Sangeet production, destination weddings, and corporate galas in Bhopal & Madhya Pradesh.',
};

export default function EventPlannerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${prata.variable} ${montserrat.variable} font-[family-name:var(--font-events-sans)]`}
    >
      <EventsShell>{children}</EventsShell>
    </div>
  );
}
