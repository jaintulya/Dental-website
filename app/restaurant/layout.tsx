import type { Metadata } from 'next';
import { Karla, Young_Serif } from 'next/font/google';
import { RestaurantShell } from '@/components/restaurant/RestaurantShell';

const youngSerif = Young_Serif({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-restaurant-serif',
  display: 'swap',
});

const karla = Karla({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-restaurant-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aura Kitchen & Courtyard — Wood-Fired & Modern Gujarati Dining, Bodakdev',
  description:
    'Seasonal Indian open-fire plates, stoneware regional mains, zero-proof infusions, and lantern courtyard seating in Bodakdev, Ahmedabad.',
};

export default function RestaurantLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${youngSerif.variable} ${karla.variable} font-[family-name:var(--font-restaurant-sans)]`}
    >
      <RestaurantShell>{children}</RestaurantShell>
    </div>
  );
}
