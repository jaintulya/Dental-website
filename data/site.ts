/**
 * Central site metadata for root layout, sitemap, robots, OG image, and enquiry API.
 */

export const siteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://tulya-sample.vercel.app',
  clinic: {
    name: 'Website Portfolio',
    shortMark: '12',
    wordmarkTop: 'WEBSITE',
    wordmarkSub: 'PORTFOLIO SHOWCASE',
    locality: '12 LIVE CLIENT WEBSITES',
    established: 'CURATED AGENCY SHOWCASE · 2026',
    hoursShort: 'Dentist · Gym · Salon · Restaurant · Realty · Interiors · Hotel · Coaching · Auto · Spa · Hostel · Events',
  },
  hero: {
    titleLine1: 'Twelve custom websites,',
    titleLine2Start: 'crafted for',
    titleAccent: 'real businesses.',
  },
  contact: {
    phoneDisplay: '+91 79844 97635',
    whatsappNumber: '917984497635',
    whatsappMessage:
      'Hello, I would like to discuss a custom website for my business.',
  },
} as const;
