export type SalonServiceCategory =
  | 'Cut & Architecture'
  | 'Colour & Gloss'
  | 'Smoothing & Scalp'
  | 'Bridal & Editorial';

export const SALON_SERVICE_CATEGORIES: SalonServiceCategory[] = [
  'Cut & Architecture',
  'Colour & Gloss',
  'Smoothing & Scalp',
  'Bridal & Editorial',
];

export interface SalonService {
  slug: string;
  code: string;
  title: string;
  category: SalonServiceCategory;
  duration: string;
  priceInr: number;
  summary: string;
  ritualSteps: string[];
  recommendedFor: string;
  leadStylistId: string;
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
  signatureWork: string;
  availability: string;
  image: string;
  imageAlt: string;
}

export interface SalonLookItem {
  id: string;
  plate: string;
  title: string;
  category: 'Colour & Gloss' | 'Bridal & Editorial' | 'Atelier & Texture';
  stylist: string;
  note: string;
  aspect: 'portrait' | 'landscape';
  image: string;
  imageAlt: string;
}

export interface SalonReview {
  id: string;
  name: string;
  area: string;
  service: string;
  quote: string;
}

export const SALON_DATA = {
  brand: 'Kajri Hair House',
  monogram: 'MC',
  wordmark: 'Kajri Hair House',
  submark: 'Hair Atelier · Sample District',
  neighborhood: 'Gulmohar Court',
  city: 'Sample District',
  address: '14/B, Gulmohar Court, Sector B (Sample), Uttar Pradesh 226010',
  phoneDisplay: '+91 98000 00103',
  phoneHref: 'tel:+919800000103',
  whatsappNumber: '919800000103',
  email: 'book@kajrihair.sample.in',
  hours: 'Tue – Sun · 10:30 AM – 8:30 PM',
  closedNote: 'Mondays Closed',
  year: '2026',

  hero: {
    issueLabel: 'Issue 04 · Autumn / Winter 2026',
    locationLine: '14/B Gulmohar Court · Sample District',
    titleTop: 'Sculpted',
    titleItalic: 'Hair & Colour',
    titleBottom: 'Atelier.',
    leftPlate: {
      image: '/assets/salon/triptych-detail.jpg',
      alt: 'Macro editorial plate of glossy brushed brunette waves at Kajri Hair House',
      plateCode: 'Plate I — Texture Study',
      caption: 'Dry-carved internal movement and mirror-gloss cuticle polish calibrated for Sample District humidity.',
    },
    centerPlate: {
      image: '/assets/salon/hero.jpg',
      alt: 'Editorial portrait featuring dimensional espresso-chestnut balayage at Kajri Hair House Sample District',
      plateCode: 'Plate II — Cover Study',
    },
    rightPlate: {
      image: '/assets/salon/hair-atelier.jpg',
      alt: 'Minimalist sunlit styling bays at Kajri Hair House on Gulmohar Court',
      plateCode: 'Plate III — The Floor',
      ticketEyebrow: 'Chair Reservation · 08 Daylight Bays',
      ticketCopy:
        'Private architectural cuts, hand-painted dimensional colour, and skin-first bridal hair crafted by three senior directors.',
      ctaPrimary: 'Reserve a Chair',
      ctaSecondary: 'Explore Menu',
    },
  },

  manifesto: {
    eyebrow: 'The Atelier Note · Gulmohar Court',
    heading: 'Quiet precision, real daylight, and silhouettes that stay effortless months later.',
    body: 'Founded by Creative Director Zoya Merchant, Kajri Hair House was designed as an editorial sanctuary—never a rushed salon floor. Every sitting begins with a fifteen-minute daylight diagnostic examining whorl direction, strand density, and North Indian seasonal moisture before scissors or pigment ever touch your hair.',
    founderSignoff: 'Zoya Merchant — Founder & Creative Director',
    facts: [
      { code: '01', label: '08 Private Bays', detail: 'North-facing daylight mirrors spaced for unhurried conversation' },
      { code: '02', label: '15-Min Diagnostic', detail: 'Bone structure, crown fall & undertone charting before every ritual' },
      { code: '03', label: 'Botanical Pigments', detail: 'Ammonia-free glosses & bond-protective smoothing formulations' },
    ],
  },

  services: [
    // Cut & Architecture
    {
      slug: 'architectural-cut-and-finish',
      code: '01',
      title: 'Architectural Cut & Movement Finish',
      category: 'Cut & Architecture',
      duration: '70 min',
      priceInr: 2400,
      summary:
        'Wet-and-dry sculpted haircut mapped to bone structure and natural fall so the shape settles cleanly with minimal daily heat.',
      ritualSteps: [
        '15-minute daylight diagnostic of hair density, whorl, and daily styling habits',
        'Precision wet geometry followed by dry internal weight sculpting',
        'Botanical milk mist and soft round-brush editorial movement finish',
      ],
      recommendedFor: 'Structured bobs, long layered waves, and dense Indian hair textures',
      leadStylistId: 'zoya',
      image: '/assets/salon/stylist-lead.jpg',
      imageAlt: 'Creative Director Zoya Merchant at Kajri Hair House',
    },
    {
      slug: 'director-restyle-zoya',
      code: '02',
      title: 'Creative Director Restyle with Zoya Merchant',
      category: 'Cut & Architecture',
      duration: '85 min',
      priceInr: 3500,
      summary:
        'Full silhouette transformation for guests shifting lengths, introducing cheekbone curtain framing, or rebalancing grown-out layers.',
      ritualSteps: [
        'Proportion study and natural wave elasticity assessment',
        'Bespoke wet-to-dry restyle personally executed by Zoya Merchant',
        'Tailored air-dry and brush finishing blueprint for home care',
      ],
      recommendedFor: 'Major length transitions, curly/wavy sculpting, and first-time guests',
      leadStylistId: 'zoya',
      image: '/assets/salon/hero.jpg',
      imageAlt: 'Dimensional long layered silhouette styled at Kajri Hair House',
    },
    {
      slug: 'editorial-blowdry-and-wave',
      code: '03',
      title: 'Signature Editorial Blow-Dry & Ribbon Wave',
      category: 'Cut & Architecture',
      duration: '50 min',
      priceInr: 1500,
      summary:
        'Humidity-shielded tension blowout brushed into fluid ribbon waves or glass-sleek polish for dinners, cocktails, and portraits.',
      ritualSteps: [
        'Clarifying botanical wash and weightless cuticle primer',
        'Controlled tension blow-dry for natural root elevation',
        'Anti-humidity veil and brushed editorial wave finish',
      ],
      recommendedFor: 'Evenings, portraits, family celebrations, and weekly upkeep',
      leadStylistId: 'devansh',
      image: '/assets/salon/triptych-detail.jpg',
      imageAlt: 'Close-up of glossy brushed ribbon waves',
    },

    // Colour & Gloss
    {
      slug: 'espresso-plum-dimensional-balayage',
      code: '04',
      title: 'Dimensional Espresso & Chestnut Balayage',
      category: 'Colour & Gloss',
      duration: '165 min',
      priceInr: 8200,
      summary:
        'Open-air hand-painted ribbons calibrated for warm, olive, and neutral Indian skin undertones with a seamless, low-maintenance grow-out.',
      ritualSteps: [
        'Strand elasticity check and natural-light undertone swatching',
        'Micro-feathered balayage with bond-protecting clay lightener',
        'Acidic mirror-shine glaze toning and signature movement blowout',
      ],
      recommendedFor: 'First-time colour clients seeking sunlit dimension without harsh root lines',
      leadStylistId: 'tara',
      image: '/assets/salon/hero.jpg',
      imageAlt: 'Dimensional espresso-chestnut balayage under daylight',
    },
    {
      slug: 'ammonia-free-botanical-gloss',
      code: '05',
      title: 'Ammonia-Free Global Colour & Mirror Gloss',
      category: 'Colour & Gloss',
      duration: '105 min',
      priceInr: 4800,
      summary:
        'Velvety root-to-end pigment saturation using oil-suspended botanicals that soothe the scalp and leave hair glass-reflective.',
      ritualSteps: [
        'Botanical scalp barrier oil prep and custom tone blending',
        'Even saturation from roots through mid-lengths and ends',
        'pH-sealing shine glaze and heat-protected smooth finish',
      ],
      recommendedFor: 'Grey blending, rich espresso depth, and tonal revival',
      leadStylistId: 'tara',
      image: '/assets/salon/triptych-detail.jpg',
      imageAlt: 'High-gloss brunette hair texture study',
    },
    {
      slug: 'root-melange-and-glaze',
      code: '06',
      title: 'Precision Root Touch-Up & Mid-Length Glaze',
      category: 'Colour & Gloss',
      duration: '75 min',
      priceInr: 2900,
      summary:
        'Band-free regrowth coverage paired with a translucent acidic glaze through the lengths to restore colour clarity.',
      ritualSteps: [
        'Zone-targeted regrowth application with zero overlap banding',
        'Sheer conditioning gloss combed through mid-lengths',
        'Warm scalp rinse and sleek directional finish',
      ],
      recommendedFor: '6-to-8 week maintenance between full colour appointments',
      leadStylistId: 'tara',
      image: '/assets/salon/hair-atelier.jpg',
      imageAlt: 'Sunlit colour bays inside Kajri Hair House',
    },

    // Smoothing & Scalp
    {
      slug: 'monsoon-botanical-keratin',
      code: '07',
      title: 'Monsoon-Proof Botanical Keratin Infusion',
      category: 'Smoothing & Scalp',
      duration: '150 min',
      priceInr: 7200,
      summary:
        'Formaldehyde-free amino-keratin smoothing engineered to calm North Indian monsoon frizz while keeping natural bounce intact.',
      ritualSteps: [
        'Chelating mineral-removal wash for Sample District hard-water buildup',
        'Section-by-section botanical amino-keratin saturation',
        'Low-temperature cuticle seal for 12–16 weeks of frizz control',
      ],
      recommendedFor: 'Coarse, frizz-prone, or humidity-reactive hair types',
      leadStylistId: 'tara',
      image: '/assets/salon/triptych-detail.jpg',
      imageAlt: 'Silky frizz-free hair texture after botanical keratin',
    },
    {
      slug: 'micro-mist-head-spa',
      code: '08',
      title: 'Micro-Mist Head Spa & Follicle Reset',
      category: 'Smoothing & Scalp',
      duration: '60 min',
      priceInr: 3600,
      summary:
        'Warm herbal micro-steam, rosemary scalp exfoliation, and slow trapezius release to revive dull strands and calm scalp tension.',
      ritualSteps: [
        'Scalp diagnostic and cold-pressed botanical oil pre-cleanse',
        'Warm micro-mist steam waterfall with acupressure neck release',
        'Peptide moisture mask seal and gentle diffuser finish',
      ],
      recommendedFor: 'Dry scalps, hard-water dullness, and restorative weekend rituals',
      leadStylistId: 'tara',
      image: '/assets/salon/hair-atelier.jpg',
      imageAlt: 'Serene washing and treatment sanctuary at Kajri Hair House',
    },
    {
      slug: 'peptide-bond-reconstruction',
      code: '09',
      title: 'Peptide Bond Reconstruction & Cuticle Seal',
      category: 'Smoothing & Scalp',
      duration: '45 min',
      priceInr: 2800,
      summary:
        'Targeted disulfide-bond repair for colour-treated or heat-fatigued hair, restoring tensile strength and mirror shine in one sitting.',
      ritualSteps: [
        'Gentle clarifying cleanse to prep the cortex',
        'Concentrated peptide bond-builder under warm linen wrap',
        'Cool-rinse cuticle seal and protective movement blow-dry',
      ],
      recommendedFor: 'Lightened hair, brittle ends, and post-holiday recovery',
      leadStylistId: 'zoya',
      image: '/assets/salon/stylist-lead.jpg',
      imageAlt: 'Healthy luminous hair after peptide bond repair',
    },

    // Bridal & Editorial
    {
      slug: 'couture-bridal-hair-and-skin',
      code: '10',
      title: 'Couture Skin-First Bridal Hair & Styling',
      category: 'Bridal & Editorial',
      duration: '180 min',
      priceInr: 24000,
      summary:
        'Architectural bridal chignon or sculpted waves, breathable skin-first makeup, veil and dupatta architecture, plus a private pre-wedding trial.',
      ritualSteps: [
        'Pre-wedding outfit, jewellery, and daylight palette consultation',
        'Long-wear breathable bridal skin prep built for pheras & nikah',
        'Custom floral chignon, veil pinning, and final portrait check',
      ],
      recommendedFor: 'Brides seeking timeless editorial elegance without heavy caking',
      leadStylistId: 'devansh',
      image: '/assets/salon/bridal.jpg',
      imageAlt: 'Contemporary bride with sculpted floral chignon and luminous skin',
    },
    {
      slug: 'sangeet-editorial-styling',
      code: '11',
      title: 'Sangeet & Cocktail Editorial Hair + Finish',
      category: 'Bridal & Editorial',
      duration: '120 min',
      priceInr: 9800,
      summary:
        'Runway-inspired waves, sleek sculptural knots, and satin-glow finish for brides, sisters, and close family celebrating across Sample District.',
      ritualSteps: [
        'Lighting & ensemble brief with Senior Architect Devansh Kapoor',
        'Breathable satin-matte skin prep and refined eye definition',
        'Structured waves, sculpted bun, or fresh floral pinning',
      ],
      recommendedFor: 'Sangeet evenings, receptions, and editorial wedding portraits',
      leadStylistId: 'devansh',
      image: '/assets/salon/bridal.jpg',
      imageAlt: 'Editorial festive chignon with ivory blossoms',
    },
    {
      slug: 'pre-event-sculpting-glow',
      code: '12',
      title: 'Pre-Event Buccal Lift & Barrier Glow Ritual',
      category: 'Bridal & Editorial',
      duration: '75 min',
      priceInr: 4600,
      summary:
        'Myofascial lymphatic sculpting, gentle enzyme polish, and ceramide hydration inside our acoustically quiet private suite.',
      ritualSteps: [
        'Camellia oil double cleanse and ultrasonic pore refinement',
        '25-minute jawline, cheekbone, and temple lymphatic lift',
        'Barrier-calming ceramide mask under warm amber light',
      ],
      recommendedFor: 'Pre-wedding radiance, travel recovery, and camera-ready glow',
      leadStylistId: 'devansh',
      image: '/assets/salon/hair-atelier.jpg',
      imageAlt: 'Private quiet suite inside Kajri Hair House Sample District',
    },
  ] as SalonService[],

  stylists: [
    {
      id: 'zoya',
      name: 'Zoya Merchant',
      title: 'Founder & Creative Director',
      specialty: 'Architectural Cutting & Dry Movement',
      experience: '15 Years Practice',
      signatureWork: 'French bobs, dry-carved long layers & effortless grow-out geometry',
      availability: 'Tue – Sat · By Appointment',
      bio: 'After a decade cutting backstage across Mumbai and Milan, Zoya opened Kajri Hair House on Gulmohar Court around one rule: a haircut should look more composed at week ten than it did on day one.',
      image: '/assets/salon/stylist-lead.jpg',
      imageAlt: 'Portrait of Zoya Merchant, Founder and Creative Director of Kajri Hair House',
    },
    {
      id: 'tara',
      name: 'Tara Sengupta',
      title: 'Senior Colour & Gloss Director',
      specialty: 'Dimensional Balayage & Botanical Smoothing',
      experience: '11 Years Practice',
      signatureWork: 'Espresso-chestnut ribbons, ammonia-free glosses & monsoon keratin',
      availability: 'Tue – Sun · 10:30 AM – 7:30 PM',
      bio: 'Revered across Sample District for her restrained colour eye, Tara formulates lived-in brunettes and bond-safe keratin infusions built specifically for North Indian water chemistry and summer humidity.',
      image: '/assets/salon/hero.jpg',
      imageAlt: 'Dimensional colour craft by Senior Director Tara Sengupta',
    },
    {
      id: 'devansh',
      name: 'Devansh Kapoor',
      title: 'Editorial Styling & Bridal Architect',
      specialty: 'Bridal Hair Architecture & Session Waves',
      experience: '9 Years Practice',
      signatureWork: 'Sculpted low chignons, couture veil architecture & brushed ribbon waves',
      availability: 'Wed – Sun · Studio & Bridal',
      bio: 'With over 180 editorial and bridal commissions across Sample District and Delhi, Devansh blends runway structure with breathable, natural-light finishes that hold effortlessly through seven-hour celebrations.',
      image: '/assets/salon/bridal.jpg',
      imageAlt: 'Sculpted bridal chignon created by Devansh Kapoor',
    },
  ] as SalonStylist[],

  lookbook: [
    {
      id: 'plate-01',
      plate: 'Plate 01',
      title: 'Espresso & Chestnut Ribbon Balayage',
      category: 'Colour & Gloss',
      stylist: 'Tara Sengupta',
      note: 'Warm mocha glaze hand-painted over natural dark brunette for seamless six-month grow-out.',
      aspect: 'landscape',
      image: '/assets/salon/hero.jpg',
      imageAlt: 'Dimensional espresso-chestnut balayage waves in daylight',
    },
    {
      id: 'plate-02',
      plate: 'Plate 02',
      title: 'Macro Cuticle & Ribbon Texture Study',
      category: 'Atelier & Texture',
      stylist: 'Zoya Merchant',
      note: 'Dry-carved internal weight removal finished with botanical mirror gloss.',
      aspect: 'portrait',
      image: '/assets/salon/triptych-detail.jpg',
      imageAlt: 'Close-up editorial plate of glossy brunette hair texture',
    },
    {
      id: 'plate-03',
      plate: 'Plate 03',
      title: 'Daytime Ceremony Sculpted Chignon',
      category: 'Bridal & Editorial',
      stylist: 'Devansh Kapoor',
      note: 'Textured low chignon pinned with ivory blooms and paired with breathable skin prep.',
      aspect: 'portrait',
      image: '/assets/salon/bridal.jpg',
      imageAlt: 'Contemporary bride with low floral chignon',
    },
    {
      id: 'plate-04',
      plate: 'Plate 04',
      title: '14/B Gulmohar Court Daylight Floor',
      category: 'Atelier & Texture',
      stylist: 'Kajri Hair House Studio',
      note: 'Eight spaced oak-and-stone styling bays bathed in north-facing filtered daylight.',
      aspect: 'landscape',
      image: '/assets/salon/hair-atelier.jpg',
      imageAlt: 'Sunlit minimalist interior of Kajri Hair House',
    },
    {
      id: 'plate-05',
      plate: 'Plate 05',
      title: 'The Creative Director Chair',
      category: 'Atelier & Texture',
      stylist: 'Zoya Merchant',
      note: 'Every appointment opens with a fifteen-minute unhurried diagnostic in real light.',
      aspect: 'portrait',
      image: '/assets/salon/stylist-lead.jpg',
      imageAlt: 'Creative Director Zoya Merchant inside the Gulmohar Court studio',
    },
  ] as SalonLookItem[],

  reviews: [
    {
      id: 'rev-1',
      name: 'Meera Awasthi',
      area: 'Gomti Nagar',
      service: 'Dimensional Espresso Balayage',
      quote:
        'Five months after my session with Tara, the grow-out still looks completely deliberate. Zero brassiness, and my hair feels silkier than before colouring.',
    },
    {
      id: 'rev-2',
      name: 'Sana Hashmi',
      area: 'Hazratganj',
      service: 'Couture Skin-First Bridal',
      quote:
        'Devansh understood immediately that I wanted editorial poise rather than heavy layers. My low chignon and satin skin held through eight hours without a single pin slipping.',
    },
    {
      id: 'rev-3',
      name: 'Kavya Rastogi',
      area: 'Indira Nagar',
      service: 'Architectural Cut & Movement',
      quote:
        'Zoya studied how my hair air-dries on weekday mornings before picking up scissors. The silhouette falls into place on its own—easily the calmest studio (Sample Demo).',
    },
  ] as SalonReview[],

  bookingDates: [
    'Thu, 14 May 2026',
    'Fri, 15 May 2026',
    'Sat, 16 May 2026',
    'Sun, 17 May 2026',
    'Tue, 19 May 2026',
    'Wed, 20 May 2026',
  ],

  timeSlots: [
    '10:30 AM',
    '12:00 PM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM',
    '06:30 PM',
  ],
};

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
