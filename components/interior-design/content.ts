// Strictly fictional sample content for Terra Form Studio (/interior-design).
// Zero real studios, awards, fake ratings, or competitor names.

export const INT_BRAND = {
  name: 'TERRA FORM STUDIO',
  address: 'Thaltej, Ahmedabad (Sample Address)',
  cityNote: 'Fictional sample studio',
  phoneDisplay: '+91 98000 00106',
  phoneHref: 'tel:+919800000106',
  whatsappNumber: '919800000106',
  email: 'studio@terraform.sample.in',
  hours: 'Mon–Sat · 10:00–18:30 (Studio visits by appointment)',
  note: 'Sample interior studio, commissions, and indicative INR per sq.ft. estimates for design demonstration.',
} as const;

export const INT_IMAGES = {
  styled: '/assets/interior-design/living-stone.jpg',
  lime: '/assets/interior-design/nagpur-lime-living.jpg',
  kitchen: '/assets/interior-design/kitchen-timber.jpg',
  suite: '/assets/interior-design/suite-minimal.jpg',
  hero: '/assets/interior-design/hero.jpg',
} as const;

export interface MaterialSwatch {
  id: string;
  label: string;
  note: string;
  wall: string;
  accent: string;
  accentSoft: string;
  rug: string;
  sofa: string;
}

export const SWATCHES: MaterialSwatch[] = [
  {
    id: 'clay',
    label: 'Terracotta Clay',
    note: 'Sun-baked lime plaster, brushed brass, warm teak.',
    wall: '#F2ECE1',
    accent: '#9C5138',
    accentSoft: '#DFC6BA',
    rug: '#D8C5B2',
    sofa: '#B77861',
  },
  {
    id: 'olive',
    label: 'Pressed Olive',
    note: 'Cool moss limewash, smoked oak, raw cotton.',
    wall: '#EBEDE6',
    accent: '#4C5A41',
    accentSoft: '#CDD4C5',
    rug: '#C7CEBC',
    sofa: '#758268',
  },
  {
    id: 'sand',
    label: 'Raw Sand',
    note: 'Pale kota stone, unbleached khadi, cane weave.',
    wall: '#F4F0E8',
    accent: '#7A6347',
    accentSoft: '#E2D8C7',
    rug: '#DACFB9',
    sofa: '#B39B7E',
  },
];

export const ROOM_PIECES = [
  { id: 'rug', label: '01 Woven Jute Rug', note: '10 × 8 ft hand-loomed anchor' },
  { id: 'sofa', label: '02 Low Linen Sofa', note: 'Three-seat modular, 9 ft span' },
  { id: 'table', label: '03 Teak Plinth Table', note: 'Solid reclaimed slab, rounded edge' },
  { id: 'chair', label: '04 Cane Lounge Chair', note: 'Turned teak frame, angled for sun' },
  { id: 'lamp', label: '05 Clay Floor Lamp', note: 'Warm diffused paper-linen shade' },
] as const;

export const SCOPES = [
  { id: 'design', label: 'Drawings & Supervision', ratePerSqft: 320, note: 'Space plan, millwork CAD, material board, site reviews' },
  { id: 'turnkey', label: 'Full Turnkey Build', ratePerSqft: 2450, note: 'Civil, electrical, custom carpentry, lime plaster, lighting' },
  { id: 'furniture', label: 'Bespoke Furniture Only', ratePerSqft: 1150, note: 'Loose seating, dining, credenzas, soft textiles' },
] as const;

export const inr = (amount: number) => `₹${Math.round(amount).toLocaleString('en-IN')}`;
