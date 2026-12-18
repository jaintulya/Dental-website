import type { Metadata } from 'next';
import { Lexend, Source_Sans_3 } from 'next/font/google';
import { siteConfig } from '@/data/site';
import { DentalShell } from '@/components/dental/DentalShell';

const lexend = Lexend({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-dental-display',
  display: 'swap',
});

const sourceSans3 = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dental-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  alternates: {
    canonical: '/dentist',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/dentist',
    siteName: siteConfig.clinic.name,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
};

export default function DentistLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: siteConfig.clinic.name,
    description: siteConfig.seo.description,
    url: `${siteConfig.siteUrl.replace(/\/+$/, '')}/dentist`,
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    priceRange: siteConfig.clinic.priceRange,
    medicalSpecialty: [
      'CosmeticDentistry',
      'Orthodontics',
      'Implantology',
      'Endodontics',
      'PediatricDentistry',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '204 Titanium Heights, Satellite Road',
      addressLocality: siteConfig.clinic.city,
      addressRegion: siteConfig.clinic.region,
      postalCode: siteConfig.clinic.postalCode,
      addressCountry: siteConfig.clinic.country,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '09:00',
        closes: '20:00',
      },
    ],
  };

  return (
    <div className={`${lexend.variable} ${sourceSans3.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DentalShell>{children}</DentalShell>
    </div>
  );
}
