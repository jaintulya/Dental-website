export interface SalonService {
  slug: string;
  title: string;
  category: 'Hair Couture' | 'Bridal Atelier' | 'Skin Rituals' | 'Nails & Brow';
  duration: string;
  priceInr: number;
  summary: string;
  ritualSteps: string[];
  recommendedFor: string;
  image: string;
  imageAlt: string;
}

export interface SalonStylist {
  id: string;
  name: string;
  title: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface SalonLookItem {
  id: string;
  title: string;
  category: 'Bridal' | 'Colour & Gloss' | 'Atelier Space';
  stylist: string;
  note: string;
  image: string;
  imageAlt: string;
}

export const SALON_DATA = {
  brand: 'Aura Beauty Atelier',
  shortMark: 'ABA',
  neighborhood: 'Sindhu Bhavan Road',
  city: 'Ahmedabad',
  address: '14 Courtyard Pavilion, Sindhu Bhavan Road, Bodakdev, Ahmedabad',
  phoneDisplay: '+91 98000 00103',
  phoneHref: 'tel:+919800000103',
  whatsappNumber: '919800000103',
  email: 'desk@aurabeautyatelier.in',
  hours: 'Tue to Sun: 10:00 AM – 8:30 PM · Mondays Closed',

  hero: {
    issueTag: 'Issue 03 · Sindhu Bhavan Atelier',
    headline: 'Unhurried hair couture & luminous skin craft.',
    subcopy:
      'Private sunlit chairs, ammonia-free French colour rituals, contemporary bridal drapes, and quiet botanical facials tailored without rush.',
    ctaPrimary: 'Reserve a Chair',
    ctaSecondary: 'Browse Service Menu',
    image: '/assets/salon/hero.jpg',
    imageAlt: 'Woman with glossy chestnut waves in sunlit limestone beauty atelier',
  },

  services: [
    {
      slug: 'signature-french-balayage',
      title: 'Signature French Balayage & Gloss',
      category: 'Hair Couture',
      duration: '150 min',
      priceInr: 7800,
      summary:
        'Hand-painted dimensional ribbon highlights paired with an acidic shine gloss tailored to Indian skin undertones for seamless grow-out.',
      ritualSteps: [
        'Scalp & bond diagnostics before custom lightener mix',
        'Micro-feathered painting tailored to your natural fall',
        'Bond-repair glaze + signature atelier blowout',
      ],
      recommendedFor: 'First-time colour clients & low-maintenance brilliance',
      image: '/assets/salon/hero.jpg',
      imageAlt: 'Soft glossy French balayage waves under warm light',
    },
    {
      slug: 'contemporary-bridal-couture',
      title: 'Contemporary Bridal Artistry',
      category: 'Bridal Atelier',
      duration: '180 min',
      priceInr: 24500,
      summary:
        'Skin-first radiant bridal finish, structural chignon or soft waves, saree/dupatta pinning, and private pre-event look trial inside our suite.',
      ritualSteps: [
        'Pre-bridal skin prep consult & lip-cheek undertone charting',
        'Featherlight waterproof base built for humid evening mandaps',
        'Garment, jewel & floral placement finishing before exit',
      ],
      recommendedFor: 'Brides & close family ceremony sittings',
      image: '/assets/salon/bridal.jpg',
      imageAlt: 'Contemporary Indian bridal hair chignon with ivory floral pins',
    },
    {
      slug: 'glass-skin-botanical-facial',
      title: 'Porcelain Barrier & Sculpting Facial',
      category: 'Skin Rituals',
      duration: '75 min',
      priceInr: 4900,
      summary:
        'Buccal myofascial lift massage, ultrasonic pore purification, and cold peptide infusion inside our acoustically hushed treatment suite.',
      ritualSteps: [
        'Warm camellia double cleanse & enzyme mist',
        '25-minute sculptural jawline & temple lymphatic release',
        'Barrier ceramide mask under LED amber therapy',
      ],
      recommendedFor: 'Jet-lagged skin, pre-event radiance & jaw tension relief',
      image: '/assets/salon/hair-atelier.jpg',
      imageAlt: 'Calm sunlit fluted oak interior and travertine treatment studio',
    },
    {
      slug: 'architectural-cut-and-blowdry',
      title: 'Architectural Dry Cut & Texture Finish',
      category: 'Hair Couture',
      duration: '70 min',
      priceInr: 2600,
      summary:
        'Face-framing bespoke haircut shaped both wet and dry so your silhouette settles effortlessly even without daily heat styling.',
      ritualSteps: [
        'Crown swirl, bone-structure & daily styling audit',
        'Precision wet architecture + dry texture detailing',
        'Botanical milk mist + soft brush movement',
      ],
      recommendedFor: 'Medium to long effortless waves, curly textures & bobs',
      image: '/assets/salon/stylist-lead.jpg',
      imageAlt: 'Senior hair director smiling inside luxury beauty salon',
    },
    {
      slug: 'japanese-head-spa-scalp-ritual',
      title: 'Micro-Mist Head Spa & Follicle Reset',
      category: 'Skin Rituals',
      duration: '60 min',
      priceInr: 3600,
      summary:
        'Warm halo herbal steam waterfall, rosemary exfoliation, and shoulder acupuncture points to restore scalp balance and deep hair gloss.',
      ritualSteps: [
        'Scope magnification scalp check',
        'Warm herbal waterfall mist & neck release',
        'Silk protein sealing mask & diffuser finish',
      ],
      recommendedFor: 'Dry scalps, hard-water dullness & deep weekend reset',
      image: '/assets/salon/hair-atelier.jpg',
      imageAlt: 'Serene treatment suites inside Aura Beauty Atelier',
    },
    {
      slug: 'russian-e-file-manicure',
      title: 'Atelier Builder Gel & Nail Care',
      category: 'Nails & Brow',
      duration: '75 min',
      priceInr: 2400,
      summary:
        'Ultra-clean cuticle refinement, breathable sheer-blush builder base, and fine espresso or champagne gloss finish.',
      ritualSteps: [
        'Dry precision cuticle prep & nail bed shaping',
        'Self-leveling sheer neutral builder layer',
        'Warm almond-oil hand wrap & SPF protection',
      ],
      recommendedFor: 'Clean bridal hands & natural nail strengthening',
      image: '/assets/salon/bridal.jpg',
      imageAlt: 'Bridal details in champagne and ivory palette',
    },
  ] as SalonService[],

  stylists: [
    {
      id: 'ananya',
      name: 'Ananya Trivedi',
      title: 'Creative Hair Director',
      specialty: 'French Balayage & Architectural Silhouettes',
      experience: '12 Years Studio Practice',
      bio: 'Trained across Mumbai and Paris color workshops, specializing in sunlit, lived-in dimensional brunettes and effortless cuts.',
      image: '/assets/salon/stylist-lead.jpg',
      imageAlt: 'Portrait of Creative Director Ananya Trivedi',
    },
    {
      id: 'zoya',
      name: 'Zoya Merchant',
      title: 'Lead Bridal & Editorial Artist',
      specialty: 'Skin-First Bridal & Modern Drapes',
      experience: '9 Years Editorial Practice',
      bio: 'Crafted over 140 boutique ceremonies across Gujarat with signature lightweight bases that photograph naturally without heavy flashback.',
      image: '/assets/salon/bridal.jpg',
      imageAlt: 'Editorial bridal hair & luminous skin artistry by Zoya Merchant',
    },
    {
      id: 'kavya',
      name: 'Kavya Patel',
      title: 'Senior Aesthetician & Head Spa Specialist',
      specialty: 'Buccal Sculpting & Scalp Therapy',
      experience: '7 Years Wellness Practice',
      bio: 'Combines lymphatic sculpting with soothing botanical formulations to restore luminosity before weddings or work travel.',
      image: '/assets/salon/hero.jpg',
      imageAlt: 'Luminous skin and hair finish in Aura Atelier',
    },
  ] as SalonStylist[],

  lookbook: [
    {
      id: 'l1',
      title: 'Warm Chestnut Ribbon Gloss',
      category: 'Colour & Gloss',
      stylist: 'Ananya Trivedi',
      note: 'Warm mocha glaze painted onto natural Indian brunette texture.',
      image: '/assets/salon/hero.jpg',
      imageAlt: 'Glossy brunette waves in limestone atelier',
    },
    {
      id: 'l2',
      title: 'Daytime Mandap Soft Chignon',
      category: 'Bridal',
      stylist: 'Zoya Merchant',
      note: 'Deconstructed pearl & mogra pin work with dewy skin.',
      image: '/assets/salon/bridal.jpg',
      imageAlt: 'Contemporary Indian bridal chignon closeup',
    },
    {
      id: 'l3',
      title: 'Fluted Oak Styling Sanctuary',
      category: 'Atelier Space',
      stylist: 'Aura Studio Architecture',
      note: 'Eight sunlit travertine chairs spaced for quiet privacy.',
      image: '/assets/salon/hair-atelier.jpg',
      imageAlt: 'Fluted oak styling chairs and arched brass mirrors',
    },
    {
      id: 'l4',
      title: 'Creative Chair Consultation',
      category: 'Atelier Space',
      stylist: 'Ananya Trivedi',
      note: 'Every appointment opens with natural daylight diagnostic mirroring.',
      image: '/assets/salon/stylist-lead.jpg',
      imageAlt: 'Senior hair stylist inside sunlit salon suite',
    },
  ] as SalonLookItem[],

  reviews: [
    {
      id: 'r1',
      name: 'Niharika R. · Regular Guest',
      service: 'French Balayage & Cut',
      quote:
        'Four months after my gloss, the grow-out still looks intentional. Even without blow-drying every morning, the cut falls right into place.',
    },
    {
      id: 'r2',
      name: 'Prachi M. · Bridal Sitting',
      service: 'Contemporary Bridal Sitting',
      quote:
        'I finally felt like myself in wedding photos — light base, zero cakiness, and a calm studio morning with natural daylight.',
    },
  ],
};
