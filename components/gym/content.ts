// Strictly fictional sample business content for Iron Voltage.
// Zero real local competitor names, awards, ratings, or guaranteed health claims.

export const GYM_BRAND = {
  name: 'IRON VOLTAGE',
  fullName: 'Iron Voltage Strength Club',
  tagline: 'Heavy iron, calibrated racks, zero fluff.',
  address: 'Prahlad Nagar, Ahmedabad (Sample Address)',
  cityNote: 'Demo location · Fictional brand',
  phoneDisplay: '+91 98000 00102',
  phoneHref: 'tel:+919800000102',
  whatsappNumber: '919800000102',
  email: 'floor@ironvoltage.sample.in',
  hoursShort: 'Mon–Sat 05:30–22:00 · Sun 07:00–13:00',
  womenOnlyHours: 'Mon–Sat 10:00–12:00',
  platformNote: 'Sample brand, prices, schedules, and coach profiles for design demonstration.',
} as const;

export interface LoadStage {
  id: string;
  weightKg: number;
  repLabel: string;
  headline: string;
  detail: string;
  /** Number of plate pairs seated on each sleeve at this stage (0–5). */
  pairs: number;
  plateNote: string;
}

export const LOAD_STAGES: LoadStage[] = [
  {
    id: 'bar',
    weightKg: 20,
    repLabel: 'SET 01 / 05',
    headline: 'EMPTY BAR',
    detail: '28mm knurled shaft. Hands chalked, feet set before a single plate moves.',
    pairs: 0,
    plateNote: '20 kg calibrated bar',
  },
  {
    id: 'warm',
    weightKg: 70,
    repLabel: 'SET 02 / 05',
    headline: 'LOAD 25s',
    detail: 'One pair of safety-orange 25 kg bumpers slides home. Bar path wakes up.',
    pairs: 1,
    plateNote: '+ 2 × 25 kg bumpers',
  },
  {
    id: 'work',
    weightKg: 110,
    repLabel: 'SET 03 / 05',
    headline: 'WORKING SET',
    detail: 'Chalk-white 20 kg plates lock against the orange. Quiet room, clean bracing.',
    pairs: 2,
    plateNote: '+ 2 × 20 kg plates',
  },
  {
    id: 'heavy',
    weightKg: 140,
    repLabel: 'SET 04 / 05',
    headline: 'HEAVY TRIPLE',
    detail: 'Matte slate 15 kg iron on both ends. No mirrors facing the squat rack.',
    pairs: 3,
    plateNote: '+ 2 × 15 kg plates',
  },
  {
    id: 'top',
    weightKg: 160,
    repLabel: 'SET 05 / 05',
    headline: 'TOP SET',
    detail: 'Brushed 10 kg steel adds discipline. Every rack has safeties set to height.',
    pairs: 4,
    plateNote: '+ 2 × 10 kg plates',
  },
  {
    id: 'slam',
    weightKg: 170,
    repLabel: 'LOCKED · MAX',
    headline: 'SLAM THE BOARD',
    detail: '5 kg trim plates and spring collars clamped shut. Drop down to the chalk ledger.',
    pairs: 5,
    plateNote: '+ 2 × 5 kg + collars',
  },
];

export const PLATE_SPECS = [
  { kg: 25, color: '#C8FF00', textColor: '#0A0B0E', thickness: 0.056, radius: 0.225, label: '25' },
  { kg: 20, color: '#F5F6F2', textColor: '#0A0B0E', thickness: 0.048, radius: 0.225, label: '20' },
  { kg: 15, color: '#1F242D', textColor: '#F5F6F2', thickness: 0.042, radius: 0.225, label: '15' },
  { kg: 10, color: '#7A8596', textColor: '#0A0B0E', thickness: 0.036, radius: 0.225, label: '10' },
  { kg: 5, color: '#9BFF00', textColor: '#0A0B0E', thickness: 0.028, radius: 0.195, label: '5' },
] as const;

export interface BoardPlan {
  id: string;
  chalkMark: string;
  name: string;
  monthlyInr: number;
  quarterlyInr: number;
  annualInr: number;
  cadenceNote: string;
  accessLine: string;
  details: string;
  highlight?: boolean;
}

export const BOARD_PLANS: BoardPlan[] = [
  {
    id: 'day',
    chalkMark: '01',
    name: 'Day Pass',
    monthlyInr: 450,
    quarterlyInr: 450,
    annualInr: 450,
    cadenceNote: 'single visit · credited if you join within 7 days',
    accessLine: 'Full floor + chalk station + locker',
    details: 'Drop in for one honest session. No desk pitch when you rack your last set.',
  },
  {
    id: 'open',
    chalkMark: '02',
    name: 'Open Bar',
    monthlyInr: 2400,
    quarterlyInr: 6600,
    annualInr: 22800,
    cadenceNote: 'uncoached floor · all hours + women-only block',
    accessLine: 'Racks, 4 platforms, turf lane, free weights',
    details: 'Includes one 30-minute rack orientation with a coach on day one.',
  },
  {
    id: 'block',
    chalkMark: '03',
    name: 'Coached Block',
    monthlyInr: 3900,
    quarterlyInr: 10500,
    annualInr: 37200,
    cadenceNote: 'open floor + 12 weekly small-group sessions',
    accessLine: 'Capped 10-lifter bays · written 8-week cycle',
    details: 'Logged loads, technique checks, and one monthly check-in note on paper.',
    highlight: true,
  },
  {
    id: 'floor-pt',
    chalkMark: '04',
    name: '1-on-1 Coaching',
    monthlyInr: 9800,
    quarterlyInr: 27000,
    annualInr: 96000,
    cadenceNote: 'open floor + 8 private coaching hours / month',
    accessLine: 'Dedicated coach · individualized progressions',
    details: 'Built around your schedule, joint history, and lift goals. Sample rate.',
  },
];

export const FLOOR_SPECS = [
  { code: '01', qty: '08', item: 'Half & Full Racks', note: 'Band pegs, pin safeties, westside hole spacing' },
  { code: '02', qty: '04', item: 'Oak & Rubber Platforms', note: 'Real bumper plates, drop allowed, dry chalk tray' },
  { code: '03', qty: '16', item: 'Calibrated Barbells', note: '20 kg stiff bars, 15 kg bars, trap & SSB bars' },
  { code: '04', qty: '24m', item: 'Sled Turf Lane', note: 'Prowler, drag sled, farmer handles, kettlebells 8–40 kg' },
] as const;

export const FLOOR_IMAGES = {
  hero: '/assets/gym/warehouse-hero.jpg',
  floor: '/assets/gym/facility.jpg',
  plates: '/assets/gym/program-strength.jpg',
  coach: '/assets/gym/trainer-lead.jpg',
} as const;

export type ShiftFocus = 'All' | 'Strength' | 'Conditioning' | 'Skill' | 'Mobility';

export interface ShiftSession {
  id: string;
  day: string;
  time: string;
  name: string;
  focus: Exclude<ShiftFocus, 'All'>;
  coach: string;
  spots: string;
}

export const SHIFT_BOARD: ShiftSession[] = [
  { id: 'sh1', day: 'MON', time: '06:30', name: 'Squat & Hinge Basics', focus: 'Skill', coach: 'Devika N.', spots: '3 left' },
  { id: 'sh2', day: 'MON', time: '19:00', name: 'Heavy Pull Bay', focus: 'Strength', coach: 'Raghav S.', spots: '2 left' },
  { id: 'sh3', day: 'TUE', time: '07:00', name: 'Sled & Rower Engine', focus: 'Conditioning', coach: 'Farhan M.', spots: '5 left' },
  { id: 'sh4', day: 'TUE', time: '10:30', name: 'Women’s Barbell Hour', focus: 'Strength', coach: 'Devika N.', spots: '4 left' },
  { id: 'sh5', day: 'WED', time: '18:30', name: 'Press & Upper Back', focus: 'Strength', coach: 'Raghav S.', spots: '2 left' },
  { id: 'sh6', day: 'THU', time: '07:00', name: 'Hips & Shoulders Reset', focus: 'Mobility', coach: 'Tanvi P.', spots: '6 left' },
  { id: 'sh7', day: 'FRI', time: '19:00', name: 'Friday Conditioning Circuit', focus: 'Conditioning', coach: 'Farhan M.', spots: '4 left' },
  { id: 'sh8', day: 'SAT', time: '08:30', name: 'Clean & Snatch Positions', focus: 'Skill', coach: 'Devika N.', spots: '3 left' },
  { id: 'sh9', day: 'SUN', time: '08:00', name: 'Open Mobility Mat', focus: 'Mobility', coach: 'Tanvi P.', spots: 'Open' },
];

export interface CoachDossier {
  id: string;
  index: string;
  name: string;
  role: string;
  floorHours: string;
  credentials: string;
  note: string;
  image?: string;
  imageAlt?: string;
}

export const COACH_ROSTER: CoachDossier[] = [
  {
    id: 'raghav',
    index: 'C-01',
    name: 'Raghav Solanki',
    role: 'Head Strength Coach (Fictional)',
    floorHours: 'Mon–Sat · 06:00–10:30, 17:30–21:00',
    credentials: 'Certified Strength Coach · First Aid & CPR',
    note: 'Watches the eccentric before commenting on the top end. Keeps training logs on clipboards, not spreadsheets.',
    image: '/assets/gym/trainer-lead.jpg',
    imageAlt: 'Coach standing beside power rack and calibrated plates',
  },
  {
    id: 'devika',
    index: 'C-02',
    name: 'Devika Nair',
    role: 'Barbell Onboarding & Women’s Floor Lead (Fictional)',
    floorHours: 'Mon–Sat · 09:30–13:00',
    credentials: 'Weightlifting Coaching Level 1 · CPR',
    note: 'Runs every new lifter’s first rack walkthrough and leads the quiet 10:00–12:00 women-only barbell block.',
  },
  {
    id: 'farhan',
    index: 'C-03',
    name: 'Farhan Merchant',
    role: 'Conditioning & Turf Lead (Fictional)',
    floorHours: 'Tue / Thu / Fri · 06:30–09:00, 18:00–20:30',
    credentials: 'Kettlebell & Conditioning Cert · First Aid',
    note: 'Programs short sled and erg blocks that complement heavy days instead of wrecking your next squat session.',
  },
];

export const CLUB_RULES = [
  ['Strip your bar.', 'Return 25s to the bottom peg, 20s above. Everyone trains faster on a clean rack.'],
  ['Dry chalk on platforms.', 'Keep the bucket lid half-closed and brush loose chalk off the bar when you finish.'],
  ['Zero hard-sell desk.', 'Free walk-through visits end with a handshake, never a countdown discount.'],
  ['Prices include GST.', 'Sample rates shown here are illustrative for this portfolio demo.'],
] as const;

export const DOCK_LINKS = [
  { id: 'bar', label: 'Bar', href: '/gym#bay' },
  { id: 'board', label: 'Board', href: '/gym#board' },
  { id: 'hours', label: 'Hours', href: '/gym#schedule' },
  { id: 'coaches', label: 'Coaches', href: '/gym#coaches' },
  { id: 'try', label: 'Try', href: '/gym#trial' },
] as const;

export const inr = (amount: number) => `₹${Math.round(amount).toLocaleString('en-IN')}`;
