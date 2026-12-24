// Strictly fictional sample content for Kothi 11 Heritage Stay (/hotel-resort).
// Zero real hotel chains, city landmarks, fake ratings, or invented awards.

export const HOTEL_BRAND = {
  name: 'KOTHI 11',
  subtitle: 'Courtyard & Lake House',
  address: 'Lakebank Lane 11, Old Courtyard Quarter (Sample Address)',
  cityNote: 'Fictional sample retreat',
  phoneDisplay: '+91 98000 00107',
  phoneHref: 'tel:+919800000107',
  whatsappNumber: '919800000107',
  email: 'stay@kothi11.sample.in',
  checkInOut: 'Check-in 14:00 · Check-out 11:00 · 11 Keys',
  note: 'Sample heritage property, tariffs, dining plans, and availability for design demonstration.',
} as const;

export const HOTEL_IMAGES = {
  hero: '/assets/hotel-resort/hero.jpg',
  suite: '/assets/hotel-resort/lake-suite.jpg',
  villa: '/assets/hotel-resort/pool-villa.jpg',
  dining: '/assets/hotel-resort/dining-pavilion.jpg',
} as const;

export const DAY_DRIFT = [
  { id: 'dawn', time: '06:30', label: 'First Light', title: 'Tea on the sandstone steps', copy: 'Quiet water before boats wake. Warm masala chai served beside low stone balustrades.', bg: '#D9C3A3', ink: '#172325' },
  { id: 'midday', time: '11:30', label: 'High Sun', title: 'Shade under arched verandahs', copy: 'Thick lime walls keep the central courtyard cool while lunch warms slowly in brass.', bg: '#1D4C4E', ink: '#F3E7D3' },
  { id: 'chai', time: '16:30', label: 'Honey Hour', title: 'Rooftop chai & kachori', copy: 'Carved stone parapets catch amber light as evening breeze turns off the lake.', bg: '#3E3629', ink: '#F3E7D3' },
  { id: 'lantern', time: '19:30', label: 'Lantern Hour', title: 'Brass diyas lit by hand', copy: 'Still courtyard pool mirrors oil flames across the water before dinner begins.', bg: '#0E3236', ink: '#F3E7D3' },
  { id: 'night', time: '22:00', label: 'Night Calm', title: 'Open sky & stone silence', copy: 'No loudspeaker nights. Just soft courtyard water and cool stone underfoot.', bg: '#071B1E', ink: '#F3E7D3' },
] as const;

export interface HotelSuite {
  id: string;
  code: string;
  name: string;
  view: string;
  size: string;
  nightlyRate: number;
  guests: string;
  note: string;
  image: string;
}

export const HOTEL_SUITES: HotelSuite[] = [
  {
    id: 'courtyard',
    code: 'DOOR I',
    name: 'Courtyard Chamber',
    view: 'Inner Garden',
    size: '410 sq.ft.',
    nightlyRate: 11800,
    guests: '2 adults',
    note: 'Lime-plaster alcove, hand-blocked cotton linens, deep arched window seat.',
    image: HOTEL_IMAGES.dining,
  },
  {
    id: 'lake',
    code: 'DOOR II',
    name: 'Lakefront Arch Suite',
    view: 'Waterfront',
    size: '590 sq.ft.',
    nightlyRate: 17500,
    guests: '2 adults + 1 child',
    note: 'Private scalloped balcony over calm water, freestanding stone soaking tub.',
    image: HOTEL_IMAGES.suite,
  },
  {
    id: 'pool',
    code: 'DOOR III',
    name: 'Sandstone Pool Villa',
    view: 'Private Lawn',
    size: '840 sq.ft.',
    nightlyRate: 24500,
    guests: '3 adults',
    note: 'Walled courtyard plunge pool, outdoor rain shower, and private evening dining table.',
    image: HOTEL_IMAGES.villa,
  },
];

export const DINING_PLANS = [
  { id: 'bb', label: 'Morning Thali (Included)', addPerNight: 0 },
  { id: 'hb', label: 'Breakfast + Lantern Dinner', addPerNight: 2800 },
  { id: 'boat', label: 'Breakfast + Dinner + Dusk Boat', addPerNight: 4600 },
] as const;

export const inr = (amount: number) => `₹${Math.round(amount).toLocaleString('en-IN')}`;
