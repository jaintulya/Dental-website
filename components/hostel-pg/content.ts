// Strictly fictional sample content for Bunk & Desk (/hostel-pg).
// Zero real PG brands, university names, fake resident counts, or awards.

export const PG_BRAND = {
  name: 'BUNK & DESK',
  subtitle: 'Student Residences & PG',
  address: 'Vastrapur, Ahmedabad (Sample Address)',
  cityNote: 'Fictional sample residence',
  phoneDisplay: '+91 98000 00111',
  phoneHref: 'tel:+919800000111',
  whatsappNumber: '919800000111',
  email: 'hello@bunkdesk.sample.in',
  hours: 'Tours daily · 10:00–19:30',
  note: 'Sample PG brand, monthly rents, mess menu, and walking times for design demonstration.',
} as const;

export const PG_IMAGES = {
  twin: '/assets/hostel-pg/indian-twin-room.jpg',
  single: '/assets/hostel-pg/single-studio.jpg',
  hero: '/assets/hostel-pg/hero.jpg',
  lounge: '/assets/hostel-pg/dining-lounge.jpg',
} as const;

export const MAP_PINS = [
  { id: 'kamra', label: 'BUNK & DESK', time: 'YOU ARE HERE', note: 'Warden desk on ground floor, CCTV corridors, bike bay inside.', x: 245, y: 185, color: '#FFD43B' },
  { id: 'gate', label: 'College Gate', time: '6 min walk', note: 'Straight shaded lane past the corner bakery.', x: 96, y: 92, color: '#65D9A8' },
  { id: 'metro', label: 'Transit Stop', time: '8 min walk', note: 'Direct city shuttle and auto stand right outside.', x: 422, y: 108, color: '#7CC4FF' },
  { id: 'chai', label: 'Chai & Xerox', time: '2 min walk', note: 'Open till 23:00 for late printouts and ginger tea.', x: 112, y: 278, color: '#FF6B57' },
  { id: 'med', label: '24h Pharmacy', time: '3 min walk', note: 'Opposite the bus bay — easy midnight access.', x: 408, y: 268, color: '#FF8FB1' },
] as const;

export interface RoomIdCard {
  id: string;
  code: string;
  title: string;
  badge: string;
  baseRent: number;
  deposit: number;
  color: string;
  desk: string;
  wifi: string;
  image: string;
  note: string;
}

export const ROOM_DECK: RoomIdCard[] = [
  {
    id: 'triple',
    code: 'ID-03',
    title: 'Triple Sharing Bunk',
    badge: 'BUDGET PICK',
    baseRent: 6800,
    deposit: 10000,
    color: '#65D9A8',
    desk: '3 individual wall desks',
    wifi: '300 Mbps dual-band',
    image: PG_IMAGES.twin,
    note: 'Lockable steel wardrobe per bed, cross-ventilated corner window, bright LED task light.',
  },
  {
    id: 'twin',
    code: 'ID-02',
    title: 'Sunlit Twin Room',
    badge: 'MOST REQUESTED',
    baseRent: 9400,
    deposit: 14000,
    color: '#FFD43B',
    desk: '2 full-width wooden desks',
    wifi: '300 Mbps dual-band',
    image: PG_IMAGES.hero,
    note: 'Two single beds with orthopedic mattresses, shared attached bath, balcony rail for drying.',
  },
  {
    id: 'single',
    code: 'ID-01',
    title: 'Private Study Room',
    badge: 'QUIET WING',
    baseRent: 14500,
    deposit: 20000,
    color: '#FF6B57',
    desk: 'Wide corner desk + corkboard',
    wifi: '300 Mbps dedicated node',
    image: PG_IMAGES.single,
    note: 'Top-floor quiet corridor, attached private bath, mini bookshelf and blackout curtain.',
  },
];

export const DAY_TIMELINE = [
  { time: '07:30', label: 'Hot Breakfast', detail: 'Poha, paratha or idli rotating daily' },
  { time: '09:00', label: '6-Min Walk', detail: 'Shaded lane straight to class' },
  { time: '16:30', label: 'Terrace Chai', detail: 'Biscuits & kettle in common room' },
  { time: '20:00', label: 'Homely Dinner', detail: 'Dal, seasonal sabzi, phulka, rice' },
  { time: '22:30', label: 'Quiet Hours', detail: 'Reading lights on, calls in lobby' },
] as const;

export const inr = (amount: number) => `₹${Math.round(amount).toLocaleString('en-IN')}`;
