// Strictly fictional sample content for Lotus Mist (/spa).
// Zero medical claims, cure promises, real brand names, or fake awards/ratings.

export const SPA_BRAND = {
  name: 'LOTUS MIST',
  short: 'Lotus Mist',
  address: 'Ambli Garden Lane, Ahmedabad (Sample Address)',
  cityNote: 'Fictional sample spa',
  phoneDisplay: '+91 98000 00110',
  phoneHref: 'tel:+919800000110',
  whatsappNumber: '919800000110',
  email: 'care@lotusmist.sample.in',
  hours: 'Open daily · 10:00–20:30 (last booking 19:00)',
  disclaimer: 'Relaxation & grooming services only — not medical advice or clinical therapy. Sample demo.',
} as const;

export const SPA_IMAGES = {
  hero: '/assets/spa/hero.jpg',
  suite: '/assets/spa/abhyanga-suite.jpg',
  oils: '/assets/spa/botanical-oils.jpg',
  couples: '/assets/spa/couples-sanctuary.jpg',
} as const;

export const POUR_STAGES = [
  { id: 'mist', time: '00 min', title: 'Morning sage arrival', copy: 'Warm cotton towel, quiet shoes off, and lukewarm tulsi infusion.', bg: '#DCE1D7', ink: '#1F3027', fill: 0.12 },
  { id: 'soak', time: '15 min', title: 'Warm salt & petal soak', copy: 'Stone basin foot soak slows the pace before entering the room.', bg: '#EAE3D5', ink: '#1F3027', fill: 0.4 },
  { id: 'pour', time: '35 min', title: 'Heated oil pour', copy: 'Sesame and botanical blends warmed in copper, applied without rush.', bg: '#DFC5AC', ink: '#2B2118', fill: 0.72 },
  { id: 'still', time: '75 min', title: 'Dusk stillness', copy: 'Low light, wool throw, and unhurried rest before returning outside.', bg: '#1F3027', ink: '#EAE3D5', fill: 0.96 },
] as const;

export interface SpaTreatment {
  id: string;
  name: string;
  note: string;
  mins: Record<60 | 90, number>;
  tag: 'Rest' | 'Release' | 'Stillness' | 'Polish';
  image: string;
}

export const SPA_TREATMENTS: SpaTreatment[] = [
  {
    id: 'oil',
    name: 'Warm Sesame Oil Ritual',
    note: 'Slow rhythmic full-body strokes using warmed herbal oil for deep quiet.',
    mins: { 60: 3200, 90: 4400 },
    tag: 'Rest',
    image: SPA_IMAGES.suite,
  },
  {
    id: 'stone',
    name: 'Heated River Stone',
    note: 'Smooth basalt stones rested along shoulders and back to unwind desk stiffness.',
    mins: { 60: 3900, 90: 5200 },
    tag: 'Release',
    image: SPA_IMAGES.hero,
  },
  {
    id: 'forehead',
    name: 'Slow Oil Stream',
    note: 'Gentle stream of lukewarm oil across the brow in a hushed darkened suite.',
    mins: { 60: 3800, 90: 4900 },
    tag: 'Stillness',
    image: SPA_IMAGES.oils,
  },
  {
    id: 'polish',
    name: 'Rose & Salt Body Polish',
    note: 'Fine mineral salt and crushed petal exfoliation rinsed with warm rain shower.',
    mins: { 60: 2900, 90: 3900 },
    tag: 'Polish',
    image: SPA_IMAGES.couples,
  },
];

export const QUIZ_STEPS = [
  {
    q: 'How does today feel?',
    options: [
      { label: 'Tired & stretched thin', tag: 'Rest' as const },
      { label: 'Tight neck & shoulders', tag: 'Release' as const },
      { label: 'Busy mind, poor rest', tag: 'Stillness' as const },
      { label: 'Want a quiet reset', tag: 'Polish' as const },
    ],
  },
  {
    q: 'What warmth or pressure?',
    options: [
      { label: 'Slow & enveloping', tag: 'Rest' as const },
      { label: 'Firm & warm stones', tag: 'Release' as const },
      { label: 'Whisper-light & still', tag: 'Stillness' as const },
      { label: 'Fresh & mineral crisp', tag: 'Polish' as const },
    ],
  },
] as const;

export const inr = (amount: number) => `₹${Math.round(amount).toLocaleString('en-IN')}`;
