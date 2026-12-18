/**
 * ============================================================================
 * ÉCLAT DENTAL ATELIER — CENTRALIZED SITE CONTENT & CONFIGURATION
 * ============================================================================
 * Edit this single file to customise the clinic for any dental practice:
 *   1. Change phone, WhatsApp number, email, address & hours in `siteConfig.contact`
 *   2. Add real photo paths (e.g. "/images/hero.jpg") under `images`, `treatments`, `doctors`
 *   3. Update doctors, patient reviews, treatments, before/after stories & FAQs
 *
 * Leave any image path as "" (empty string) to display the minimalist tooth
 * silhouette placeholder until real clinic photography is placed in /public/images.
 */

export type TreatmentIconKey =
  | 'sparkles'
  | 'smile'
  | 'gem'
  | 'shield-plus'
  | 'heart-pulse'
  | 'droplets';

export type StudioIconKey =
  | 'shield-check'
  | 'scan-line'
  | 'heart-handshake'
  | 'clock';

export interface TreatmentItem {
  id: string;
  chipLabel: string;
  title: string;
  summary: string;
  icon: TreatmentIconKey;
  problem: string;
  whatWeDid: string;
  result: string;
  meta: [string, string, string];
  /** Path under /public, e.g. "/images/cases/whitening-before.jpg" */
  beforeImage: string;
  /** Path under /public, e.g. "/images/cases/whitening-after.jpg" */
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  sampleNote: string;
}

export interface ConcernItem {
  id: string;
  chipLabel: string;
  headline: string;
  description: string;
  treatmentId: string;
}

export interface DoctorItem {
  id: string;
  name: string;
  role: string;
  bio: string;
  /** Path under /public, e.g. "/images/doctors/dr-1.jpg" */
  image: string;
  imageAlt: string;
  placeholderBg: string;
}

export interface StudioPhoto {
  id: string;
  /** Path under /public, e.g. "/images/studio/reception.jpg" */
  src: string;
  alt: string;
  placeholderLabel: string;
  placeholderBg: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  /** Base URL used for SEO metadata, Open Graph, sitemap.xml and robots.txt */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://tulya-sample.vercel.app',

  clinic: {
    name: 'Éclat Dental Atelier',
    shortMark: 'É',
    wordmarkTop: 'ÉCLAT',
    wordmarkSub: 'DENTAL ATELIER',
    railBrand: 'ÉCLAT — DENTAL ATELIER',
    railLocation: 'AHMEDABAD · INDIA',
    established: 'Considered dentistry · Est. 2014',
    streetAddress: '[CLINIC ADDRESS]',
    locality: 'Satellite',
    city: 'Ahmedabad',
    region: 'Gujarat',
    postalCode: '380015',
    country: 'IN',
    addressFull: '[CLINIC ADDRESS], Satellite, Ahmedabad',
    addressLines: ['[CLINIC ADDRESS]', 'Satellite, Ahmedabad'] as const,
    directionsUrl: 'https://maps.google.com/?q=dental+clinic+Satellite+Ahmedabad',
    hoursShort: 'Mon to Sat, 9 am to 8 pm',
    hoursDetail: 'Mon to Sat, 9 am to 8 pm. Sunday: emergencies only.',
    hoursSunday: 'Sunday: emergencies only',
    nextOpenSlot: 'Today, 9:30 am',
    priceRange: '₹₹',
    disclaimer:
      'ÉCLAT Dental Atelier. Sample website, all names and numbers are placeholders.',
  },

  /**
   * --------------------------------------------------------------------------
   * PHONE & WHATSAPP SETTINGS (edit these first for a live clinic)
   * --------------------------------------------------------------------------
   */
  contact: {
    /** Human-readable phone displayed across header menu, booking, and footer */
    phoneDisplay: '+91 98000 00000',
    /** E.164 format used inside tel: links (no spaces or dashes) */
    phoneHref: 'tel:+919800000000',
    /** Digits only with country code (no + or spaces) for https://wa.me/... */
    whatsappNumber: '919800000000',
    /** Default pre-filled WhatsApp enquiry message */
    whatsappMessage:
      'Hello, I would like to book a dental appointment at Éclat Dental Atelier.',
    email: 'hello@eclatdental.example',
  },

  seo: {
    title: 'Éclat Dental Atelier | Considered Dentistry in Satellite, Ahmedabad',
    description:
      'Gentle, painless dental care for the whole family in Satellite, Ahmedabad. Explore real before-and-after results for whitening, aligners, veneers, implants and root canals, and book your free first check-up.',
    keywords: [
      'dental clinic Ahmedabad',
      'dentist Satellite Ahmedabad',
      'teeth whitening Ahmedabad',
      'clear aligners and braces',
      'porcelain veneers',
      'dental implants',
      'painless root canal',
      'Éclat Dental Atelier',
    ],
  },

  navLinks: [
    { href: '#results', label: 'Our work', num: '01' },
    { href: '#treatments', label: 'Treatments', num: '02' },
    { href: '#process', label: 'How it works', num: '03' },
    { href: '#studio', label: 'The studio', num: '04' },
    { href: '#team', label: 'Doctors', num: '05' },
    { href: '#faq', label: 'FAQ', num: '06' },
  ] as const,

  hero: {
    eyebrow: 'Considered dentistry · Est. 2014',
    titleLine1: 'Healthy teeth.',
    titleLine2Start: "A smile you'll",
    titleAccent: 'love.',
    lead: 'Gentle, painless dental care for the whole family. See our real before and after work, then book in one tap.',
    primaryCta: 'Book a free check-up',
    secondaryCta: 'See our work',
    stats: [
      { value: '15 yrs', label: 'experience' },
      { value: '12,000+', label: 'smiles treated' },
      { value: '4.9', label: 'Google rating (sample)' },
    ],
    ratingTitle: 'Google rating',
    ratingValueText: '4.9 (sample)',
    ratingNumeric: 4.9,
    reviewCount: 480,
    heroImage: '/images/hero.jpg',
    heroImageAlt: 'Happy patient smiling after dental care at Éclat Dental Atelier',
  },

  marqueeItems: [
    'Teeth whitening',
    'Braces and aligners',
    'Veneers',
    'Dental implants',
    'Root canal',
    'Cleaning and gum care',
  ] as const,

  resultsSection: {
    eyebrow: 'Our work',
    titleStart: 'Before and',
    titleAccent: 'after',
    lead: 'Real patients, real results. Pick a treatment and drag the slider.',
    sliderHint: 'DRAG THE SLIDER TO COMPARE',
    ctaLabel: 'Book this treatment',
  },

  treatmentsSection: {
    eyebrow: 'Treatments',
    titleStart: 'What we',
    titleAccent: 'do',
    lead: 'Tap any treatment to see our work for it.',
  },

  /**
   * Treatments drive:
   *  - The Before/After tabs & case stories in Results
   *  - The interactive Treatment rows in Treatments
   *  - Cross-links from Concerns
   *  - Options in the Booking form dropdown
   *
   * Configure per-treatment before/after photos using `beforeImage` and `afterImage`
   * (e.g. "/images/cases/whitening-before.jpg" and "/images/cases/whitening-after.jpg").
   */
  treatments: [
    {
      id: 'whitening',
      chipLabel: 'Whitening',
      title: 'Teeth whitening',
      summary: 'Brighter teeth in one visit',
      icon: 'sparkles',
      problem: 'Stained, yellow teeth',
      whatWeDid:
        'Cleaning, then professional whitening gel with sensitivity care',
      result: 'Up to 8 shades lighter',
      meta: ['60 minutes', '1 visit', 'Mild sensitivity, 1 day'],
      beforeImage: '/images/cases/whitening-before.jpg',
      afterImage: '/images/cases/whitening-after.jpg',
      beforeAlt: 'Teeth before professional whitening treatment',
      afterAlt: 'Teeth after professional whitening treatment',
      sampleNote:
        'Sample layout. Your own patient photos, shared with consent, go here.',
    },
    {
      id: 'braces',
      chipLabel: 'Braces and aligners',
      title: 'Braces and aligners',
      summary: 'Straighter teeth, planned digitally',
      icon: 'smile',
      problem: 'Crooked, crowded teeth',
      whatWeDid:
        'Digital plan shown first, then braces or clear aligners with regular checks',
      result: 'Straight, even smile',
      meta: ['6 to 12 months', 'Visit every 6 to 8 weeks', 'Mild ache, first 2 days'],
      beforeImage: '/images/cases/braces-before.jpg',
      afterImage: '/images/cases/braces-after.jpg',
      beforeAlt: 'Teeth alignment before braces or clear aligners',
      afterAlt: 'Teeth alignment after braces or clear aligners',
      sampleNote:
        'Sample layout. Your own patient photos, shared with consent, go here.',
    },
    {
      id: 'veneers',
      chipLabel: 'Veneers',
      title: 'Veneers and bonding',
      summary: 'Fix chips, gaps and shade',
      icon: 'gem',
      problem: 'Chipped teeth with gaps',
      whatWeDid:
        'Mock-up approved by you, then thin porcelain veneers fitted',
      result: 'Even shape and shade',
      meta: ['2 visits', 'Lasts 10 to 15 years', 'Numbed, painless'],
      beforeImage: '/images/cases/veneers-before.jpg',
      afterImage: '/images/cases/veneers-after.jpg',
      beforeAlt: 'Chipped teeth with gaps before porcelain veneers',
      afterAlt: 'Balanced smile after porcelain veneers',
      sampleNote:
        'Sample layout. Your own patient photos, shared with consent, go here.',
    },
    {
      id: 'implant',
      chipLabel: 'Implants',
      title: 'Dental implants',
      summary: 'Replace a missing tooth',
      icon: 'shield-plus',
      problem: 'A missing tooth',
      whatWeDid:
        'Digital scan, implant placed under numbing, crown fitted after healing',
      result: 'A fixed tooth that feels natural',
      meta: ['2 to 3 visits', 'Lasts many years', 'Numbed, painless'],
      beforeImage: '/images/cases/implant-before.jpg',
      afterImage: '/images/cases/implant-after.jpg',
      beforeAlt: 'Gap from missing tooth prior to dental implant',
      afterAlt: 'Restored crown on dental implant',
      sampleNote:
        'Sample layout. Your own patient photos, shared with consent, go here.',
    },
    {
      id: 'rct',
      chipLabel: 'Root canal',
      title: 'Root canal treatment',
      summary: 'Save a painful tooth',
      icon: 'heart-pulse',
      problem: 'Deep decay, severe pain',
      whatWeDid:
        'Infection cleaned out under numbing, tooth sealed and capped',
      result: 'Pain gone, tooth saved',
      meta: ['60 to 90 minutes', 'Usually 1 visit', 'Numbed first'],
      beforeImage: '/images/cases/rct-before.jpg',
      afterImage: '/images/cases/rct-after.jpg',
      beforeAlt: 'Decayed tooth prior to root canal therapy',
      afterAlt: 'Saved and crowned tooth after root canal therapy',
      sampleNote:
        'Sample layout. Your own patient photos, shared with consent, go here.',
    },
    {
      id: 'cleaning',
      chipLabel: 'Cleaning',
      title: 'Cleaning and gum care',
      summary: 'Healthy gums, fresh breath',
      icon: 'droplets',
      problem: 'Plaque, bleeding gums',
      whatWeDid:
        'Ultrasonic scaling and polishing, plus a simple home routine',
      result: 'Clean teeth, calm gums',
      meta: ['45 minutes', 'Every 6 months', 'Gentle, numbing gel'],
      beforeImage: '/images/cases/cleaning-before.jpg',
      afterImage: '/images/cases/cleaning-after.jpg',
      beforeAlt: 'Plaque build-up before ultrasonic dental cleaning',
      afterAlt: 'Clean teeth and healthy gums after scaling and polishing',
      sampleNote:
        'Sample layout. Your own patient photos, shared with consent, go here.',
    },
  ] satisfies TreatmentItem[],

  processSection: {
    eyebrow: 'How it works',
    titleStart: 'A typical case,',
    titleAccent: 'step by step',
    steps: [
      {
        num: '01',
        title: 'Free check-up and X-ray',
        description:
          'A gentle exam and a digital X-ray. We find the real cause, not just the symptom.',
      },
      {
        num: '02',
        title: 'Your plan, in simple words',
        description:
          'Options, time and cost explained in writing before anything starts.',
      },
      {
        num: '03',
        title: 'Painless treatment',
        description:
          'Numbing gel first, then the treatment. You can pause any time.',
      },
      {
        num: '04',
        title: 'Result and follow-up',
        description:
          'We take after photos, share home care and remind you of your next visit.',
      },
    ],
  },

  concernsSection: {
    eyebrow: 'Find your concern',
    titleStart: 'What is bothering',
    titleAccent: 'you',
    ctaLabel: 'Book a visit for this',
  },

  concerns: [
    {
      id: 'toothache',
      chipLabel: 'Toothache',
      headline: 'Toothache or sensitivity',
      description:
        'Pain on chewing, or a jolt with hot and cold. We find the cause the same day and relieve it first.',
      treatmentId: 'rct',
    },
    {
      id: 'yellow-teeth',
      chipLabel: 'Yellow teeth',
      headline: 'Stained or yellow teeth',
      description:
        'Tea, coffee and age darken teeth. Professional whitening lifts the colour in one visit.',
      treatmentId: 'whitening',
    },
    {
      id: 'crooked-teeth',
      chipLabel: 'Crooked teeth',
      headline: 'Crooked or crowded teeth',
      description:
        'Braces or nearly invisible aligners. You see the plan on screen before we start.',
      treatmentId: 'braces',
    },
    {
      id: 'missing-tooth',
      chipLabel: 'Missing tooth',
      headline: 'A missing tooth',
      description:
        'An implant or bridge that looks and feels like your own tooth.',
      treatmentId: 'implant',
    },
    {
      id: 'chips-gaps',
      chipLabel: 'Chips and gaps',
      headline: 'Chipped teeth or gaps',
      description:
        'Bonding or veneers fix shape, gaps and shade together.',
      treatmentId: 'veneers',
    },
    {
      id: 'bleeding-gums',
      chipLabel: 'Bleeding gums',
      headline: 'Bleeding gums or bad breath',
      description:
        'Usually plaque under the gum line. A deep cleaning and a simple routine fix most cases.',
      treatmentId: 'cleaning',
    },
  ] satisfies ConcernItem[],

  studioSection: {
    eyebrow: 'The studio',
    titleStart: 'Clean, calm and',
    titleAccent: 'fully equipped',
    points: [
      {
        num: '01',
        icon: 'shield-check' as StudioIconKey,
        title: 'Hospital-grade sterilisation',
        description:
          'Autoclaved instruments in sealed pouches, opened in front of you.',
      },
      {
        num: '02',
        icon: 'scan-line' as StudioIconKey,
        title: 'Digital X-ray (RVG)',
        description: 'Instant images with far less radiation.',
      },
      {
        num: '03',
        icon: 'heart-handshake' as StudioIconKey,
        title: 'Painless approach',
        description: 'Numbing gel first, then computer-guided injection.',
      },
      {
        num: '04',
        icon: 'clock' as StudioIconKey,
        title: 'Same-day emergencies',
        description: 'Call before 4 pm and we see you the same day.',
      },
    ],
    photos: [
      {
        id: 'studio-main',
        src: '/images/studio-1.jpg',
        alt: 'Calm waiting lounge at Éclat Dental Atelier',
        placeholderLabel: 'PHOTO',
        placeholderBg: '#E8E3DA',
      },
      {
        id: 'studio-operatory',
        src: '/images/studio-2.jpg',
        alt: 'Sterilised treatment room at Éclat Dental Atelier',
        placeholderLabel: 'PHOTO',
        placeholderBg: '#D8CBB8',
      },
      {
        id: 'studio-xray',
        src: '/images/studio-3.jpg',
        alt: 'Digital RVG X-ray equipment inside the studio',
        placeholderLabel: 'PHOTO',
        placeholderBg: '#DCDFD3',
      },
    ] satisfies StudioPhoto[],
  },

  doctorsSection: {
    eyebrow: 'Doctors',
    titleStart: 'The hands behind',
    titleAccent: 'your smile',
    doctors: [
      {
        id: 'doctor-1',
        name: 'Dr. [NAME]',
        role: 'Implants and cosmetic',
        bio: '[YOUR EXPERIENCE: years, training]',
        image: '/images/doctor-1.jpg',
        imageAlt: 'Lead implant and cosmetic dentist portrait',
        placeholderBg: '#E8E3DA',
      },
      {
        id: 'doctor-2',
        name: 'Dr. [NAME]',
        role: 'Orthodontics',
        bio: '[YOUR EXPERIENCE: years, training]',
        image: '/images/doctor-2.jpg',
        imageAlt: 'Orthodontist specialist portrait',
        placeholderBg: '#D8CBB8',
      },
      {
        id: 'doctor-3',
        name: 'Dr. [NAME]',
        role: 'Kids dentistry',
        bio: '[YOUR EXPERIENCE: years, training]',
        image: '/images/doctor-3.jpg',
        imageAlt: 'Pediatric dentist portrait',
        placeholderBg: '#DCDFD3',
      },
    ] satisfies DoctorItem[],
  },

  testimonial: {
    stars: 5,
    quote:
      '[Sample testimonial. Replace with a real patient review from Google.]',
    author: 'PATIENT NAME · GOOGLE REVIEW',
  },

  faqSection: {
    eyebrow: 'FAQ',
    titleStart: 'Clear answers,',
    titleAccent: 'no surprises',
    items: [
      {
        id: 'painful',
        question: 'Is the treatment painful?',
        answer:
          'No. We numb the area first with a gel, then a gentle injection. Most patients feel only light pressure.',
      },
      {
        id: 'cost',
        question: 'What does a check-up cost?',
        answer:
          'The first check-up is free. Any treatment is explained with a written estimate before we start.',
      },
      {
        id: 'rct-time',
        question: 'How long does a root canal take?',
        answer:
          'Usually one visit of 60 to 90 minutes. Complex cases may need a second visit.',
      },
      {
        id: 'children',
        question: 'Do you treat children?',
        answer:
          'Yes. We have a child-friendly corner and a doctor who works with kids and teens.',
      },
      {
        id: 'walk-in',
        question: 'Can I come without an appointment?',
        answer:
          'Emergencies are seen the same day. For everything else, booking keeps your wait short.',
      },
    ] satisfies FaqItem[],
  },

  bookingSection: {
    eyebrow: 'Book',
    titleStart: 'Ready when',
    titleAccent: 'you are',
    lead: 'Free first check-up. We call you back within one working day, usually within minutes.',
    submitLabel: 'Request my free check-up',
    submittingLabel: 'Sending request...',
    successHeadingPrefix: 'Thank you,',
    successBody: 'We will call you shortly to confirm your slot.',
    extraServiceOptions: ['Free check-up', 'Toothache'] as const,
  },

  footer: {
    headlineLine1: 'Your smile,',
    headlineAccent: 'whole.',
  },
} as const;

export const bookingServiceOptions: string[] = [
  'Free check-up',
  ...siteConfig.treatments.map((t) => t.chipLabel),
  'Toothache',
];
