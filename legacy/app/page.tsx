import type { Metadata } from 'next';
import { Bricolage_Grotesque, IBM_Plex_Mono, Syne } from 'next/font/google';
import { ShowcaseHubClient } from '@/components/showcase/ShowcaseHubClient';
import { JsonLd } from '@/components/shared/JsonLd';
import { SHOWCASE_BUSINESSES } from '@/data/ecosystem';
import { siteConfig } from '@/data/site';

const syne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-hub-display',
  display: 'swap',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hub-body',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-hub-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Website Portfolio — 12 Live Business Websites',
  description:
    'Browse 12 live, standalone business websites built across Dentist, Gym, Salon, Restaurant, Real Estate, Interior Design, Hotel & Resort, Coaching, Car Detailing, Spa, Hostel & PG, and Event Planner.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Website Portfolio',
    title: 'Website Portfolio — 12 Live Business Websites',
    description:
      'Interactive showcase of 12 bespoke standalone business websites designed for Indian service industries.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Website Portfolio — 12 Live Business Websites' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Portfolio — 12 Live Business Websites',
    description:
      'Interactive showcase of 12 bespoke standalone business websites designed for Indian service industries.',
    images: ['/opengraph-image'],
  },
  icons: {
    icon: [{ url: '/favicons/hub.svg', type: 'image/svg+xml' }],
  },
};

export default function ShowcaseHomePage() {
  const baseUrl = siteConfig.siteUrl.replace(/\/+$/, '');
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Website Portfolio — 12 Live Business Websites',
    itemListElement: SHOWCASE_BUSINESSES.map((biz, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: `${biz.simpleTitle} — ${biz.name}`,
      url: `${baseUrl}${biz.route}`,
    })),
  };

  return (
    <div className={`${syne.variable} ${bricolage.variable} ${ibmPlexMono.variable}`}>
      <JsonLd data={itemListJsonLd} />
      <ShowcaseHubClient />
    </div>
  );
}
