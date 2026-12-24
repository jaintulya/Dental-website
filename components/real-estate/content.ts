// Strictly fictional sample content for Skyline Atelier (/real-estate).
// Zero real local competitor builders, RERA IDs, awards, or guaranteed returns.

export const RE_BRAND = {
  name: 'SKYLINE ATELIER',
  subtitle: 'Architectural Residences',
  address: 'Ambli-Bopal Road, Ahmedabad (Sample Address)',
  cityNote: 'Fictional sample project',
  phoneDisplay: '+91 98000 00105',
  phoneHref: 'tel:+919800000105',
  whatsappNumber: '919800000105',
  email: 'desk@skylineatelier.sample.in',
  hours: 'Site lounge · Daily 10:00–19:00',
  reraNotice: 'RERA Reg: SAMPLE-DEMO-ONLY (never launch without real RERA ID)',
  note: 'Sample developer brand, floor areas, possession dates, and indicative INR prices for design demonstration.',
} as const;

export const RE_IMAGES = {
  exterior: '/assets/real-estate/villa-exterior.jpg',
  hero: '/assets/real-estate/hero.jpg',
  living: '/assets/real-estate/interior-living.jpg',
  bungalow: '/assets/real-estate/jabalpur-bungalow.jpg',
} as const;

export const ZOOM_STAGES = [
  { id: 'skyline', label: 'Skyline', code: 'ALT 120M', title: 'Above evening traffic.', copy: 'A 22-storey west-facing silhouette with deep recessed balconies along North Ridge.' },
  { id: 'tower', label: 'Tower', code: 'FLOOR 14', title: 'Two homes per floor.', copy: 'No shared lift walls, private arrival foyer, and cross-ventilated corner bedrooms.' },
  { id: 'window', label: 'Window', code: 'FRAME 2.8M', title: 'Warm evening light.', copy: 'Full-height acoustic glazing set back beneath 6-foot sunshades to cut afternoon glare.' },
  { id: 'interior', label: 'Interior', code: 'UNIT 14B', title: '2,140 sq.ft. lived calm.', copy: 'Teak floor transitions, lime-plaster living wall, and a kitchen that closes off cleanly.' },
] as const;

export interface FloorRoom {
  id: string;
  code: string;
  name: string;
  size: string;
  facing: string;
  note: string;
  rect: { x: number; y: number; w: number; h: number };
}

export const FLOOR_ROOMS: FloorRoom[] = [
  {
    id: 'living',
    code: 'R1',
    name: 'Living & Dining Hall',
    size: '24 × 15 ft · 360 sq.ft.',
    facing: 'West Balcony',
    note: 'Open span straight out to the recessed sunset deck with zero columns interrupting the room.',
    rect: { x: 24, y: 24, w: 230, h: 150 },
  },
  {
    id: 'deck',
    code: 'R2',
    name: 'Deep Verandah Deck',
    size: '24 × 6 ft · 144 sq.ft.',
    facing: 'Open West',
    note: 'Wide enough for a real dining table, potted champa, and monsoon rain seating.',
    rect: { x: 24, y: 184, w: 230, h: 52 },
  },
  {
    id: 'kitchen',
    code: 'R3',
    name: 'Closed Dry/Wet Kitchen',
    size: '13 × 10 ft · 130 sq.ft.',
    facing: 'North Utility',
    note: 'Sliding pocket door keeps heavy tadka separate during dinners, plus utility balcony.',
    rect: { x: 266, y: 24, w: 130, h: 100 },
  },
  {
    id: 'master',
    code: 'R4',
    name: 'Master Suite',
    size: '15 × 13 ft · 195 sq.ft.',
    facing: 'East Morning',
    note: 'Corner window cross-breeze, walk-in wardrobe alcove, and naturally lit bath.',
    rect: { x: 266, y: 134, w: 170, h: 102 },
  },
  {
    id: 'study',
    code: 'R5',
    name: 'Bedroom 2 / Study',
    size: '12 × 11 ft · 132 sq.ft.',
    facing: 'East Quiet',
    note: 'Set away from the lift lobby and living room noise for work or guest stays.',
    rect: { x: 406, y: 24, w: 110, h: 100 },
  },
  {
    id: 'bed3',
    code: 'R6',
    name: 'Bedroom 3',
    size: '13 × 11 ft · 143 sq.ft.',
    facing: 'South Corner',
    note: 'Full-height wardrobe recess and dedicated balcony ledge for natural drying.',
    rect: { x: 446, y: 134, w: 70, h: 102 },
  },
];

export interface ReUnit {
  id: string;
  label: string;
  bhk: 2 | 3 | 4;
  area: string;
  priceLakhs: number;
  floor: string;
  status: string;
}

export const RE_UNITS: ReUnit[] = [
  { id: 'u2', label: '2 BHK Corner', bhk: 2, area: '1,240 sq.ft.', priceLakhs: 88, floor: 'Floors 4–9', status: 'Sample Open' },
  { id: 'u3', label: '3 BHK + Verandah', bhk: 3, area: '2,140 sq.ft.', priceLakhs: 148, floor: 'Floors 6–16', status: 'Sample Open' },
  { id: 'u3s', label: '3 BHK + Study', bhk: 3, area: '2,380 sq.ft.', priceLakhs: 168, floor: 'Floors 10–18', status: 'Few Units' },
  { id: 'u4', label: '4 BHK Sky Floor', bhk: 4, area: '3,120 sq.ft.', priceLakhs: 245, floor: 'Floors 19–22', status: 'By Appointment' },
];

export const formatCr = (lakhs: number) =>
  lakhs >= 100
    ? `₹${(lakhs / 100).toFixed(lakhs % 100 === 0 ? 0 : 2).replace(/0$/, '')} Cr`
    : `₹${Math.round(lakhs)} L`;

export const inr = (amount: number) => `₹${Math.round(amount).toLocaleString('en-IN')}`;
