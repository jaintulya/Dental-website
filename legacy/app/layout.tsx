import { Suspense } from 'react';
import type { Metadata, Viewport } from 'next';
import {
  Familjen_Grotesk,
  Newsreader,
} from 'next/font/google';
import { siteConfig } from '@/data/site';
import { DemoSwitcher } from '@/components/showcase/DemoSwitcher';
import { StandaloneSiteChrome } from '@/components/shared/StandaloneSiteChrome';
import './globals.css';

const familjenGrotesk = Familjen_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-showcase-sans',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-showcase-serif',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#F8F7F4',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: 'Website Showcase — 12 Custom Business Websites',
  description:
    'Interactive gallery of 12 custom-designed business websites across Dentist, Gym, Salon, Restaurant, Real Estate, Interior Design, Hotel & Resort, Coaching, Car Detailing, Spa, Hostel & PG, and Event Planner.',
  icons: {
    icon: [{ url: '/favicons/hub.svg', type: 'image/svg+xml' }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${familjenGrotesk.variable} ${newsreader.variable}`}
    >
      <body className="font-[family-name:var(--font-showcase-sans)]">
        <Suspense fallback={null}>
          <StandaloneSiteChrome />
        </Suspense>
        {children}
        <Suspense fallback={null}>
          <DemoSwitcher />
        </Suspense>
      </body>
    </html>
  );
}
