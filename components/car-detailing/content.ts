// Strictly fictional sample content for Apex Gloss Lab (/car-detailing).
// Zero real detailing franchises, fake ratings, or invented guarantees.

export const CAR_BRAND = {
  name: 'APEX GLOSS LAB',
  bayLine: 'THALTEJ BAY · ONE CAR AT A TIME',
  address: 'Thaltej Cross Rd, Ahmedabad (Sample Address)',
  cityNote: 'Fictional sample studio',
  phoneDisplay: '+91 98000 00109',
  phoneHref: 'tel:+919800000109',
  whatsappNumber: '919800000109',
  email: 'bay@apexgloss.sample.in',
  hours: 'Mon–Sat · 09:00–19:00 (Sun by bay slot)',
  note: 'Sample detailing studio, paint-depth readings, and indicative INR package prices for design demonstration.',
} as const;

export const CAR_IMAGES = {
  before: '/assets/car-detailing/paint-before.jpg',
  after: '/assets/car-detailing/paint-after.jpg',
  tunnel: '/assets/car-detailing/led-tunnel-hero.jpg',
  ppf: '/assets/car-detailing/ppf-apply.jpg',
} as const;

export interface PaintLayer {
  id: string;
  name: string;
  microns: string;
  depthReading: number;
  tag: string;
  color: string;
  note: string;
}

export const PAINT_LAYERS: PaintLayer[] = [
  {
    id: 'ceramic',
    name: 'Ceramic Top Layer',
    microns: '+2 to 3 µm',
    depthReading: 121,
    tag: 'Added in Bay 04',
    color: '#4FE0F5',
    note: 'Cured under IR lamps. Raises water contact angle so dust and monsoon grime rinse cleanly.',
  },
  {
    id: 'clear',
    name: 'Factory Clear Coat',
    microns: '40–48 µm',
    depthReading: 118,
    tag: 'We level swirls here',
    color: '#CFD8E2',
    note: 'Micro-swirls and wash haze live strictly inside this lacquer. We remove only a few microns.',
  },
  {
    id: 'base',
    name: 'Base Colour Coat',
    microns: '18–24 µm',
    depthReading: 72,
    tag: 'Never touched',
    color: '#B53844',
    note: 'The pigment layer. Safe margin checks prevent polishing anywhere near this boundary.',
  },
  {
    id: 'primer',
    name: 'Primer Surfacer',
    microns: '30–35 µm',
    depthReading: 50,
    tag: 'Measured baseline',
    color: '#737D8A',
    note: 'Bonds colour to metal. Logged per panel before a polisher ever spins.',
  },
  {
    id: 'steel',
    name: 'Body Steel / Aluminium',
    microns: 'Substrate',
    depthReading: 0,
    tag: 'Protected core',
    color: '#2F3640',
    note: 'The panel itself. Every inspection photo is shared before handover.',
  },
];

export const VEHICLE_SIZES = [
  { id: 'hatch', label: 'Hatchback', mult: 1.0, hint: 'Compact city hatch' },
  { id: 'sedan', label: 'Sedan', mult: 1.15, hint: 'Mid-size / executive' },
  { id: 'suv', label: 'SUV / MUV', mult: 1.35, hint: 'Full-size utility' },
] as const;

export const CAR_PACKAGES = [
  { id: 'wash', name: 'Decon Detail Wash', base: 2200, days: 'Half day', note: 'pH foam, iron fallout bath, clay bar, sealant.' },
  { id: 'correct', name: 'Single-Stage Correction', base: 14500, days: '2 days', note: 'Gauge reading, machine gloss polish, swirl reduction.' },
  { id: 'cer3', name: 'Ceramic Shield (3-Yr Rated)', base: 31000, days: '3 days', note: 'Includes correction + cured ceramic shell + wash guide.' },
  { id: 'ppf', name: 'Front PPF + Ceramic', base: 49000, days: '4 days', note: 'Impact film on bumper/bonnet + gloss coat elsewhere.' },
] as const;

export const CAR_EXTRAS = [
  { id: 'wheels', label: 'Alloy & Caliper Coat', price: 5500 },
  { id: 'glass', label: 'Hydrophobic Glass', price: 2400 },
  { id: 'interior', label: 'Leather & Cabin Reset', price: 4200 },
] as const;

export const inr = (amount: number) => `₹${Math.round(amount).toLocaleString('en-IN')}`;
