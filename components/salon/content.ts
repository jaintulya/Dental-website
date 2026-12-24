// Strictly fictional sample business content for Verve & Velvet (/salon).
// Zero real local competitor names, awards, ratings, or medical/skin cure claims.

export const SALON_BRAND = {
  name: 'Verve & Velvet',
  mastheadTop: 'VERVE',
  mastheadSub: '& Velvet',
  issue: 'ISSUE 04 · HAIR, COLOUR & BRIDAL',
  address: 'Sindhu Bhavan, Ahmedabad (Sample Address)',
  cityNote: 'Fictional sample brand',
  phoneDisplay: '+91 98000 00103',
  phoneHref: 'tel:+919800000103',
  whatsappNumber: '919800000103',
  email: 'desk@vervevelvet.sample.in',
  hours: 'Tue–Sun · 10:00–20:30 (Mon by appointment)',
  note: 'Sample brand, stylists, lookbook captions, and prices created for design demonstration.',
} as const;

export const SALON_IMAGES = {
  cover: '/assets/salon/hero.jpg',
  mirrors: '/assets/salon/atelier-mirrors.jpg',
  bridal: '/assets/salon/bridal.jpg',
  hair: '/assets/salon/hair-atelier.jpg',
  stylist: '/assets/salon/stylist-lead.jpg',
  detail: '/assets/salon/triptych-detail.jpg',
} as const;

export interface SalonChapter {
  id: string;
  num: string;
  title: string;
  blurb: string;
  image: string;
  imageAlt: string;
  items: { id: string; name: string; mins: number; price: number }[];
}

export const SALON_CHAPTERS: SalonChapter[] = [
  {
    id: 'cut',
    num: '01',
    title: 'Cut & Shape',
    blurb: 'Every appointment begins dry so we see how your wave, cowlick, or fringe settles without heat.',
    image: SALON_IMAGES.hair,
    imageAlt: 'Stylist shaping long dark hair beside brass mirror fixtures',
    items: [
      { id: 'c1', name: 'Structured cut & blow-dry', mins: 60, price: 1400 },
      { id: 'c2', name: 'Creative director restyle', mins: 75, price: 2200 },
      { id: 'c3', name: 'Short crop & finish', mins: 45, price: 850 },
      { id: 'c4', name: 'Fringe & face-frame trim', mins: 20, price: 350 },
    ],
  },
  {
    id: 'colour',
    num: '02',
    title: 'Colour & Gloss',
    blurb: 'Lived-in dimension mixed to grow out gracefully for ten weeks, never harsh salon stripes.',
    image: SALON_IMAGES.mirrors,
    imageAlt: 'Warm sunlit salon interior with arched brass mirrors',
    items: [
      { id: 'k1', name: 'Root touch-up (ammonia-free)', mins: 90, price: 2100 },
      { id: 'k2', name: 'Global tone & gloss', mins: 135, price: 3900 },
      { id: 'k3', name: 'Hand-painted balayage', mins: 210, price: 7200 },
      { id: 'k4', name: 'Shine glaze & toner', mins: 45, price: 1600 },
    ],
  },
  {
    id: 'scalp',
    num: '03',
    title: 'Texture & Scalp',
    blurb: 'Calm wash-house rituals built for humid months, dry ends, and hard-water buildup.',
    image: SALON_IMAGES.detail,
    imageAlt: 'Calm editorial salon styling station detail',
    items: [
      { id: 't1', name: 'Keratin smoothing ritual', mins: 180, price: 7800 },
      { id: 't2', name: 'Botanical oil scalp spa', mins: 60, price: 1600 },
      { id: 't3', name: 'Bond repair mask add-on', mins: 30, price: 950 },
    ],
  },
  {
    id: 'bridal',
    num: '04',
    title: 'Bridal & Events',
    blurb: 'Skin-first trials booked in your actual dupatta and lighting before a single wedding date.',
    image: SALON_IMAGES.bridal,
    imageAlt: 'Soft editorial bridal hair and warm floral prep',
    items: [
      { id: 'b1', name: 'Wedding day hair & HD makeup', mins: 150, price: 15500 },
      { id: 'b2', name: 'Bridal trial session (90 min)', mins: 90, price: 3800 },
      { id: 'b3', name: 'Sangeet / reception finish', mins: 120, price: 8800 },
      { id: 'b4', name: 'Draping & floral hair setting', mins: 60, price: 2400 },
    ],
  },
];

export const ALL_SERVICES = SALON_CHAPTERS.flatMap((c) =>
  c.items.map((item) => ({ ...item, chapter: c.title })),
);

export const BRIDAL_SPREAD = [
  {
    id: 'haldi',
    index: 'I',
    day: 'Haldi Morning',
    title: 'Barely-there glow, loose braids.',
    copy: 'Breathable tint, cream blush, and a soft pin-up that stays light through sunlit marigolds and outdoor heat.',
    image: SALON_IMAGES.detail,
    imageAlt: 'Warm golden morning hair and skin finish',
    swatch: '#D4A53C',
  },
  {
    id: 'pheras',
    index: 'II',
    day: 'Wedding Pheras',
    title: 'True skin under harsh flash.',
    copy: 'Tested against both warm mandap lamps and camera flash during your trial — never heavy, grey, or chalky.',
    image: SALON_IMAGES.bridal,
    imageAlt: 'Editorial bridal portrait in warm evening light',
    swatch: '#8A2D3B',
  },
  {
    id: 'reception',
    index: 'III',
    day: 'Evening Reception',
    title: 'Clean partings, architectural polish.',
    copy: 'Sleek bun or sculpted waves anchored to hold comfortably through five hours of music and greetings.',
    image: SALON_IMAGES.cover,
    imageAlt: 'Sculpted evening hair finish inside the studio',
    swatch: '#3E2532',
  },
] as const;

export const LOOKBOOK_PLATES = [
  { id: 'l1', code: 'FIG. 01', caption: 'Warm chestnut gloss & long bevelled layers', image: SALON_IMAGES.cover, pos: '50% 25%' },
  { id: 'l2', code: 'FIG. 02', caption: 'Arched mirror bay in late-afternoon sun', image: SALON_IMAGES.mirrors, pos: '50% 50%' },
  { id: 'l3', code: 'FIG. 03', caption: 'Textured bridal chignon & fresh jasmine', image: SALON_IMAGES.bridal, pos: '50% 22%' },
  { id: 'l4', code: 'FIG. 04', caption: 'Precision dry framing around the collarbone', image: SALON_IMAGES.hair, pos: '50% 20%' },
  { id: 'l5', code: 'FIG. 05', caption: 'Calm brass-and-blush wash corner', image: SALON_IMAGES.detail, pos: '50% 45%' },
] as const;

export const STYLIST_FOLIO = [
  {
    id: 'ira',
    code: 'ST. 01',
    name: 'Ira Deshpande',
    role: 'Creative Director · Dry Cuts (Fictional)',
    note: 'Cuts slowly around natural curl patterns so you need less heat on Monday morning.',
    nextFree: 'Thu · 15:30',
    image: SALON_IMAGES.stylist,
    imageAlt: 'Lead hair stylist inside the blush salon studio',
  },
  {
    id: 'naina',
    code: 'ST. 02',
    name: 'Naina Qadir',
    role: 'Senior Colourist · Balayage (Fictional)',
    note: 'Known for seamless espresso-to-honey melts that respect dark South Asian hair health.',
    nextFree: 'Fri · 12:00',
  },
  {
    id: 'rehaan',
    code: 'ST. 03',
    name: 'Rehaan Verma',
    role: 'Texture & Bridal Prep (Fictional)',
    note: 'Builds low-damage smoothing schedules and anchors bridal dupattas without tension.',
    nextFree: 'Sat · 11:00',
  },
] as const;

export const TIME_SLOTS = ['10:30', '12:00', '14:00', '15:30', '17:00', '18:30'] as const;

export const inr = (amount: number) => `₹${Math.round(amount).toLocaleString('en-IN')}`;
