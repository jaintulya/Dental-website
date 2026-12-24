// Strictly fictional sample content for Saffron Smoke (/restaurant).
// Zero real local competitor names, awards, ratings, or fake customer counts.

export const REST_BRAND = {
  name: 'Saffron Smoke',
  nameUpper: 'SAFFRON SMOKE',
  subtitle: 'Wood-Fire Hearth & Courtyard',
  address: 'Bodakdev, Ahmedabad (Sample Address)',
  phoneDisplay: '+91 98000 00104',
  phoneHref: 'tel:+919800000104',
  whatsappNumber: '919800000104',
  email: 'table@saffronsmoke.sample.in',
  lunch: 'Weekend Lunch · 12:30–15:30',
  dinner: 'Dinner · 19:00–23:15',
  hoursShort: 'Tue–Sun · Dinner 19:00–23:15 · Sat–Sun Lunch 12:30–15:30',
  seatings: '19:00 & 21:30',
  fssaiSample: 'FSSAI Reg: SAMPLE-DEMO-ONLY',
  note: 'Demonstration storefront with fictional brand details, menu pricing, and contact data.',
} as const;

export const REST_IMAGES = {
  hero: '/assets/restaurant/hero.jpg',
  spread: '/assets/restaurant/brass-hearth.jpg',
  chef: '/assets/restaurant/chef.jpg',
  courtyard: '/assets/restaurant/courtyard.jpg',
  thali: '/assets/restaurant/dish-thali.jpg',
} as const;

export interface CraftChapter {
  id: string;
  num: string;
  label: string;
  title: string;
  metric: string;
  copy: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export const CRAFT_CHAPTERS: CraftChapter[] = [
  {
    id: 'timber',
    num: '01',
    label: 'The Hearth',
    title: 'Seasoned babul & khejri timber, lit at three.',
    metric: '390°C – 430°C EMBER BED',
    copy: 'Every service starts hours before dusk. Hard desert logs burn down to a clean, white-rimmed bed of mineral embers—no gas burners, no acrid smoke—so skewers blister and root vegetables sweeten in dry radiant heat.',
    image: REST_IMAGES.spread,
    imageAlt: 'Overhead rustic table spread with live fire, charred skewers, paneer tikka, and blistered naan',
    caption: 'LIVE FIRE SERVICE · OVERHEAD TABLE SPREAD',
  },
  {
    id: 'spices',
    num: '02',
    label: 'The Mortar',
    title: 'Single-harvest chillies, pounded on basalt.',
    metric: 'DAILY 16:00 GRINDING',
    copy: 'Whole sun-cured chillies, wild cumin, roasted coriander, and black cardamom are coarse-crushed each afternoon in small batches so their volatile oils bloom over coal rather than disappearing in a mill.',
    image: REST_IMAGES.thali,
    imageAlt: 'Hammered copper dal handi, blistered roti, stoneware dish, and spiced cocktail beside a timber window',
    caption: 'COPPER HANDI DAL, KHOBA ROTI & BOTANICAL POUR',
  },
  {
    id: 'brass',
    num: '03',
    label: 'The Pass',
    title: 'Kalai-lined brass handis finished at the counter.',
    metric: '14-HOUR OVERNIGHT SIMMER',
    copy: 'Heavy-gauge brass holds an even belly of warmth across long evenings. Black lentils rest on dying coals through the night, pulled straight to the dark-stone pass and dressed with cultured ghee and lime.',
    image: REST_IMAGES.chef,
    imageAlt: 'Chef plating a seared dish with tweezers in front of glowing wood flames and copper pans',
    caption: 'CHEF-PATRON AT THE PASS · WOOD-FIRE LINE',
  },
];

export type DishSection = 'Fire Starters' | 'Slow Pots' | 'Breads & Rice' | 'Sweet Finish';

export const DISH_SECTIONS: DishSection[] = [
  'Fire Starters',
  'Slow Pots',
  'Breads & Rice',
  'Sweet Finish',
];

export const SECTION_MEDIA: Record<DishSection, { image: string; alt: string; label: string }> = {
  'Fire Starters': {
    image: REST_IMAGES.spread,
    alt: 'Charred skewers, paneer tikka, and ember-roasted flatbreads on black stoneware',
    label: 'Over Open Babul Coals',
  },
  'Slow Pots': {
    image: REST_IMAGES.thali,
    alt: 'Hammered copper handi of overnight lentils beside blistered khoba roti',
    label: 'Tin-Lined Brass Handis',
  },
  'Breads & Rice': {
    image: REST_IMAGES.hero,
    alt: 'Candlelit walnut table with seared seafood, kalonji naan, and brass flatware',
    label: 'Clay Wall & Dum Steam',
  },
  'Sweet Finish': {
    image: REST_IMAGES.chef,
    alt: 'Chef carefully garnishing a warm final course beside the wood fire',
    label: 'Warm From the Edge',
  },
};

export interface BillDish {
  id: string;
  section: DishSection;
  name: string;
  veg: boolean;
  spice: 0 | 1 | 2;
  price: number;
  note: string;
  signature?: boolean;
}

export const BILL_DISHES: BillDish[] = [
  { id: 'f1', section: 'Fire Starters', name: 'Smoked Paneer Tikka', veg: true, spice: 1, price: 480, note: 'Ajwain, hung saffron curd, charred peppers', signature: true },
  { id: 'f2', section: 'Fire Starters', name: 'Charred Corn Galouti', veg: true, spice: 1, price: 420, note: 'Ghee-toasted miniature ulte tawe paratha' },
  { id: 'f3', section: 'Fire Starters', name: 'Koyla Lamb Seekh', veg: false, spice: 2, price: 680, note: 'Hand-minced shoulder, green chilli, mint relish', signature: true },
  { id: 'f4', section: 'Fire Starters', name: 'Hearth-Seared Prawns & Scallops', veg: false, spice: 1, price: 890, note: 'Warm saffron emulsion, crispy curry leaf, lime oil', signature: true },
  { id: 'f5', section: 'Fire Starters', name: 'Half Clay-Oven Chicken', veg: false, spice: 2, price: 590, note: 'Two-night Kashmiri chilli & mustard curd soak' },
  { id: 'p1', section: 'Slow Pots', name: '14-Hour Black Dal', veg: true, spice: 0, price: 460, note: 'Finished overnight on cooling hearth embers', signature: true },
  { id: 'p2', section: 'Slow Pots', name: 'Ember Aubergine Bharta', veg: true, spice: 1, price: 420, note: 'Whole brinjal blistered directly in ash, garlic oil' },
  { id: 'p3', section: 'Slow Pots', name: 'Brass Handi Laal Maas', veg: false, spice: 2, price: 820, note: 'Six-hour goat shoulder, whole red chillies, clove smoke', signature: true },
  { id: 'p4', section: 'Slow Pots', name: 'Smoked Butter Chicken', veg: false, spice: 0, price: 640, note: 'Charred thigh, slow tomato reduction, white butter' },
  { id: 'b1', section: 'Breads & Rice', name: 'Saffron Veg Dum Biryani', veg: true, spice: 1, price: 520, note: 'Sealed clay handi, smoked garlic burhani raita' },
  { id: 'b2', section: 'Breads & Rice', name: 'Kalonji Butter Naan', veg: true, spice: 0, price: 140, note: 'Slapped onto clay wall to order, bilona ghee' },
  { id: 'b3', section: 'Breads & Rice', name: 'Pinched Khoba Roti', veg: true, spice: 0, price: 180, note: 'Heirloom wheat, deep ghee-trapping pockets', signature: true },
  { id: 'b4', section: 'Breads & Rice', name: 'Flaky Laccha Paratha', veg: true, spice: 0, price: 160, note: 'Layered stone-milled wheat, brushed with ghee' },
  { id: 's1', section: 'Sweet Finish', name: 'Warm Jaggery Malpua', veg: true, spice: 0, price: 320, note: 'Thick saffron rabri, toasted almond slivers', signature: true },
  { id: 's2', section: 'Sweet Finish', name: 'Clay-Pot Rose Phirni', veg: true, spice: 0, price: 280, note: 'Slow-set rice custard, crushed pistachio' },
  { id: 's3', section: 'Sweet Finish', name: 'Charred Pineapple & Cardamom', veg: true, spice: 0, price: 310, note: 'Ember-glazed wedge, salted jaggery cream' },
];

export const SEATING_ZONES = [
  {
    id: 'hearth',
    label: 'Hearth Counter',
    capacity: '8 Seats',
    note: 'Front row by the live embers and copper pass. Ideal for couples and tasting service.',
  },
  {
    id: 'courtyard',
    label: 'Sandstone Courtyard',
    capacity: '26 Seats',
    note: 'Open-air terracotta walls lit by woven brass lanterns, palms, and candlelight.',
  },
  {
    id: 'alcove',
    label: 'Private Alcove',
    capacity: '12 Seats',
    note: 'One long walnut table inside the quiet arches for family suppers and hosting.',
  },
] as const;

export const DINNER_SLOTS = ['12:30', '13:30', '19:00', '19:45', '20:30', '21:30'] as const;

export const inr = (amount: number) => `₹${Math.round(amount).toLocaleString('en-IN')}`;
