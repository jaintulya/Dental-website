export type GymDiscipline = 'Strength' | 'Conditioning' | 'Mobility' | 'Open Floor';

export interface GymProgram {
  slug: string;
  index: string;
  code: string;
  title: string;
  track: GymDiscipline;
  level: string;
  sessionLength: string;
  weeklyCadence: string;
  leadCoach: string;
  summary: string;
  outcomes: string[];
  weeklySplit: { day: string; focus: string }[];
  image: string;
  imageAlt: string;
}

export interface GymTier {
  id: string;
  index: string;
  name: string;
  tagline: string;
  pricing: {
    monthly: number;
    quarterly: number;
    annual: number;
  };
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface GymCoach {
  id: string;
  index: string;
  name: string;
  credentials: string;
  role: string;
  specialization: string;
  experience: string;
  floorHours: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface GymClassSlot {
  id: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat';
  time: string;
  className: string;
  discipline: GymDiscipline;
  coach: string;
  intensity: 'Moderate' | 'High' | 'Peak' | 'Self-Paced';
  spotsLeft: number;
  maxCapacity: number;
}

export const GYM_DATA = {
  brand: 'Iron Voltage Strength Club',
  shortName: 'Iron Voltage Strength Club',
  shortMark: 'IV',
  city: 'Foundry Lane, Sector C (Sample)',
  address: 'Plot 14, Foundry Lane, Sector C (Sample Address)',
  landmark: 'Industrial Shed Row, 180m off Sample Industrial District',
  phoneDisplay: '+91 98000 00102',
  phoneHref: 'tel:+919800000102',
  whatsappNumber: '919800000102',
  email: 'floor@loha14.sample.in',
  hoursShort: 'MON–SAT 05:30–22:30 · SUN 07:00–14:00',
  hoursDetail: [
    { days: 'Monday – Saturday', time: '05:30 AM – 10:30 PM' },
    { days: 'Sunday (Open Iron & Cold Plunge)', time: '07:00 AM – 02:00 PM' },
  ],
  directionsUrl:
    'https://maps.google.com/?q=Warehouse+7+Scheme+54+Sample District+Madhya+Pradesh+452010',

  hero: {
    telemetryBadge: 'WAREHOUSE 07 · 12 RACKS · OPEN 05:30–22:30',
    eyebrow: 'SECTOR C · SAMPLE STRENGTH CLUB',
    headlineLine1: 'IRON VOLTAGE',
    headlineLine2: 'STRENGTH WITHOUT NOISE.',
    subcopy:
      'Twelve IPF-spec power racks, calibrated steel, a 45-meter turf sled runway, and capped small-group coaching led by Vikramaditya Tomar (CSCS). Built for Sample District lifters who train by the logbook.',
    ctaPrimary: 'CLAIM 45-MIN FLOOR TRIAL',
    ctaSecondary: 'LIVE FLOOR SCHEDULE',
    image: '/assets/gym/warehouse-hero.jpg',
    imageAlt:
      'Raw concrete strength warehouse interior at Iron Voltage Strength Club in Foundry Lane (Sample) with calibrated power racks and loaded barbells',
    telemetryDock: [
      { code: 'SYS-01', value: '12', label: 'IPF-SPEC POWER RACKS' },
      { code: 'SYS-02', value: '45M', label: 'INDOOR SLED TURF LANE' },
      { code: 'SYS-03', value: '10 MAX', label: 'LIFTERS PER COACHED BAY' },
      { code: 'SYS-04', value: '8°C', label: 'SLATE COLD PLUNGE BAY' },
    ],
  },

  tickerItems: [
    'CALIBRATED STEEL PLATES',
    '12 IPF POWER RACKS',
    '45M SLED TURF RUNWAY',
    'CAPPED 10-LIFTER BAYS',
    'CSCS LED PROGRAMMING',
    '8°C COLD PLUNGE RECOVERY',
    'BAY 14 · FOUNDRY LANE (SAMPLE)',
  ],

  facilityLedger: [
    {
      index: '01',
      metric: '0.5–25 KG',
      title: 'Calibrated Steel & Competition Bars',
      detail:
        'Competition steel plates, oak-insert deadlift platforms, stiff power bars, safety squat bars, and knurled dumbbells from 2 kg to 55 kg—racked in exact order.',
    },
    {
      index: '02',
      metric: 'MAX 10',
      title: 'Metered Floor Density',
      detail:
        'Coached bays cap strictly at 10 lifters. Open-floor memberships are metered so you never queue 20 minutes for a squat rack at 06:30 or 19:00.',
    },
    {
      index: '03',
      metric: '8°C SUITE',
      title: 'Cold Plunge & Joint Reset Bay',
      detail:
        'Dedicated 8°C slate recovery plunge, private high-pressure showers, and loaded thoracic/hip mobility bays integrated directly off the main iron floor.',
    },
  ],

  programs: [
    {
      slug: 'barbell-strength-block',
      index: '01',
      code: 'CYC-STR-12',
      title: 'Barbell Strength Block',
      track: 'Strength',
      level: 'Beginner to Competitive',
      sessionLength: '65 MIN',
      weeklyCadence: '4 SESSIONS / WK',
      leadCoach: 'Vikramaditya Tomar',
      summary:
        'Structured 12-week progressive overload waves across squat, bench press, deadlift, and overhead press. Every working set is logged by RPE and bar speed on the warehouse floor.',
      outcomes: [
        'Day-1 stance, grip, and intra-abdominal bracing audit with Vikramaditya Tomar (CSCS)',
        'RPE-regulated loading blocks engineered to eliminate lower-back and shoulder flare-ups',
        'Zero junk volume — every accessory targets a measured mechanical weak point',
      ],
      weeklySplit: [
        { day: 'DAY 01', focus: 'Back Squat Wave + Romanian Deadlift + Weighted Plank' },
        { day: 'DAY 02', focus: 'Competition Bench Press + Chest-Supported Row + Triceps' },
        { day: 'DAY 03', focus: 'Deadlift Mechanics + Split Squat + Hamstring Curl' },
        { day: 'DAY 04', focus: 'Overhead Press + Weighted Pull-Up + Rear Delt & Cuff' },
      ],
      image: '/assets/gym/program-strength.jpg',
      imageAlt:
        'Lifters executing heavy deadlifts, kettlebell work, and sled drives on the Iron Voltage Strength Club floor',
    },
    {
      slug: 'hypertrophy-architecture',
      index: '02',
      code: 'CYC-HYP-08',
      title: 'Hypertrophy & Muscle Density',
      track: 'Strength',
      level: 'All Levels',
      sessionLength: '60 MIN',
      weeklyCadence: '4–5 SESSIONS / WK',
      leadCoach: 'Megha Solanki',
      summary:
        'Controlled eccentric tempo blocks combining free-weight compounds with plate-loaded leverage work to build dense, symmetrical lean mass without joint wear.',
      outcomes: [
        'Volume landmarks calibrated to your sleep, recovery, and work travel schedule',
        'Practical Indian high-protein vegetarian & non-vegetarian kitchen macro frameworks',
        'Bi-weekly girth and segmental body-composition checkpoints on the floor',
      ],
      weeklySplit: [
        { day: 'DAY 01', focus: 'Upper Push — Incline Press, Weighted Dips & Lateral Delts' },
        { day: 'DAY 02', focus: 'Lower Quad Bias — Front/Hack Squat, Split Lunges & Calves' },
        { day: 'DAY 03', focus: 'Upper Pull — Neutral Lat Pulldown, T-Bar Row & Rear Delts' },
        { day: 'DAY 04', focus: 'Posterior Chain — Barbell Hip Hinge, Glute Bridge & Arms' },
      ],
      image: '/assets/gym/facility.jpg',
      imageAlt:
        'Knurled dumbbell rack bay and concrete training zone at Iron Voltage Strength Club Bay 14',
    },
    {
      slug: 'metabolic-turf-conditioning',
      index: '03',
      code: 'CYC-ENG-06',
      title: 'Metabolic Turf & Engine',
      track: 'Conditioning',
      level: 'All Levels (Scaled)',
      sessionLength: '50 MIN',
      weeklyCadence: '3 SESSIONS / WK',
      leadCoach: 'Kabir Chauhan',
      summary:
        'Aerobic power and anaerobic repeat-sprint sessions built on 45-meter heavy sled drives, Assault bikes, Concept2 rowers, and double-kettlebell complexes.',
      outcomes: [
        'Builds real work capacity and VO2 max without mindless treadmill mileage',
        'Heart-rate zone calibration during your first week on the warehouse turf',
        'Load and pace scaling for first-time lifters and competitive field athletes alike',
      ],
      weeklySplit: [
        { day: 'TUE', focus: 'Alactic Heavy Sled Sprints + Hardstyle Kettlebell Swings' },
        { day: 'THU', focus: 'Threshold Ergometer Intervals (RowErg + AirBike)' },
        { day: 'SAT', focus: 'Partner EMOM Turf Conditioning & 8°C Cold Plunge' },
      ],
      image: '/assets/gym/program-strength.jpg',
      imageAlt:
        'Heavy sled push and kettlebell conditioning intervals on the 45-meter indoor turf lane',
    },
    {
      slug: 'joint-mobility-open-floor',
      index: '04',
      code: 'CYC-MOB-04',
      title: 'Mobility & Joint Resilience',
      track: 'Mobility',
      level: 'Lifters & Desk Professionals',
      sessionLength: '50 MIN',
      weeklyCadence: '2–3 SESSIONS / WK',
      leadCoach: 'Kabir Chauhan',
      summary:
        'Loaded end-range stretching, thoracic spine decompression, ankle dorsiflexion, and shoulder capsule work built to keep heavy lifters and founders moving pain-free.',
      outcomes: [
        'Restores overhead lockouts and deep-squat geometry stiffened by desk hours',
        'Pairs directly with Open Iron warehouse access for self-directed lifting',
        'Take-home 10-minute pre-lift warm-up protocol mapped to your joints',
      ],
      weeklySplit: [
        { day: 'WED', focus: 'Thoracic Extension, Scapular Control & Rotator Cuff Prehab' },
        { day: 'FRI', focus: 'Hip Internal Rotation, Ankle Dorsiflexion & Spine Decompression' },
      ],
      image: '/assets/gym/facility.jpg',
      imageAlt:
        'Slate cold plunge and joint mobility recovery bay inside Iron Voltage Strength Club Sample District',
    },
  ] satisfies GymProgram[],

  ptAddOn: {
    label: '1-on-1 Coaching Add-On',
    detail: '+8 Dedicated Private Floor Sessions / Month',
    monthlyRate: 6000,
    quarterlyRate: 16200,
    annualRate: 61200,
  },

  tiers: [
    {
      id: 'open-iron',
      index: '01',
      name: 'Open Iron Access',
      tagline: 'Unrestricted floor access to all 12 calibrated racks, dumbbell bays, and 45m turf lane.',
      pricing: {
        monthly: 3200,
        quarterly: 8400,
        annual: 28800,
      },
      features: [
        'Full access across all operating hours (Mon–Sun)',
        'IPF-spec racks, calibrated steel plates & 2–55 kg dumbbells',
        'Quarterly movement screen & body composition audit',
        'Dedicated steel lockers, chilled water & slate showers',
      ],
      ctaLabel: 'SELECT OPEN IRON',
    },
    {
      id: 'foundry-all-access',
      index: '02',
      name: 'Foundry All-Access',
      tagline: 'Unlimited coached small-group blocks + open floor + 8°C cold plunge bay.',
      pricing: {
        monthly: 5400,
        quarterly: 14400,
        annual: 49200,
      },
      popular: true,
      features: [
        'Everything in Open Iron Access',
        'Unlimited Strength, Conditioning & Mobility bays (max 10 lifters)',
        'Daily access to 8°C slate cold-plunge recovery bay',
        'Structured 12-week floor logbook & coach technique checks',
      ],
      ctaLabel: 'SELECT FOUNDRY ALL-ACCESS',
    },
    {
      id: 'athlete-roster',
      index: '03',
      name: 'Athlete & Founder Roster',
      tagline: 'Priority rack reservation, custom 4-week blocks & weekly coach video audits.',
      pricing: {
        monthly: 9000,
        quarterly: 24000,
        annual: 86400,
      },
      features: [
        'Everything in Foundry All-Access + priority recovery suite',
        'Individualized 4-week training block by Vikramaditya Tomar',
        'Bar-path & technique video audits via direct WhatsApp',
        'Travel training swaps & practical Indian macro targets',
      ],
      ctaLabel: 'SELECT ATHLETE ROSTER',
    },
  ] satisfies GymTier[],

  coaches: [
    {
      id: 'vikramaditya-tomar',
      index: '01',
      name: 'Vikramaditya Tomar',
      credentials: 'CSCS · National Powerlifting Technical Official',
      role: 'Founder & Head Strength Coach',
      specialization: 'Barbell Biomechanics, Powerlifting & Pain-Free Overload',
      experience: '13 Years on the Platform',
      floorHours: 'MON–SAT · 06:00–11:00 & 17:30–21:00',
      bio: 'Former national-level raw deadlifter and NSCA Certified Strength & Conditioning Specialist. Vikramaditya built Iron Voltage Strength Club in Bay 14 to give Sample District lifters calibrated iron, strict floor etiquette, and real coaching without commercial gym theater.',
      image: '/assets/gym/trainer-lead.jpg',
      imageAlt: 'Portrait of Head Coach Vikramaditya Tomar on the Iron Voltage Strength Club floor',
    },
    {
      id: 'megha-solanki',
      index: '02',
      name: 'Megha Solanki',
      credentials: 'NSCA-CPT · Precision Nutrition L1',
      role: 'Senior Hypertrophy & Women’s Barbell Lead',
      specialization: 'Lean Muscle Architecture, Squat/Pull Mastery & Indian Macro Systems',
      experience: '8 Years Coaching',
      floorHours: 'MON–SAT · 07:00–12:00 & 17:00–20:30',
      bio: 'Guides first-time female lifters and working professionals onto the barbell floor with technical precision, pairing structured hypertrophy cycles with sustainable Malwa and Indian home-kitchen nutrition.',
      image: '/assets/gym/program-strength.jpg',
      imageAlt: 'Megha Solanki coaching barbell and kettlebell mechanics at Iron Voltage Strength Club',
    },
    {
      id: 'kabir-chauhan',
      index: '03',
      name: 'Kabir Chauhan',
      credentials: 'EXOS Performance Specialist · FRC Mobility',
      role: 'Turf Conditioning & Joint Resilience Lead',
      specialization: 'Heavy Sled Conditioning, Kettlebell Ballistics & Hip/Shoulder Prehab',
      experience: '7 Years Coaching',
      floorHours: 'MON–SAT · 06:00–10:30 & 18:00–21:30',
      bio: 'Engineers high-output turf conditioning sessions and end-range mobility blocks for runners, cricketers, and desk-bound founders who want durable knees, mobile shoulders, and serious aerobic capacity.',
      image: '/assets/gym/facility.jpg',
      imageAlt: 'Kabir Chauhan recovery and conditioning bay at Iron Voltage Strength Club Sample District',
    },
  ] satisfies GymCoach[],

  memberLogs: [
    {
      id: 'LOG-01',
      member: 'Aarav N. · 34, Principal Engineer (Sector C)',
      block: '16 WEEKS · BARBELL STRENGTH BLOCK',
      metric: 'DEADLIFT 90 KG → 152.5 KG · WAIST -3.4 IN',
      note: 'Vikramaditya fixed my bracing and hip hinge on day one. Three years of nagging lower-back stiffness vanished while my deadlift jumped 62.5 kg.',
    },
    {
      id: 'LOG-02',
      member: 'Rhea B. · 29, Industrial Architect (Palasia)',
      block: '12 WEEKS · HYPERTROPHY ARCHITECTURE',
      metric: 'FIRST 3 STRICT CHIN-UPS · 70 KG BACK SQUAT',
      note: 'No sales pitches, no waiting for benches, and every calibrated plate is racked where it belongs. The cleanest 60 minutes of my day.',
    },
    {
      id: 'LOG-03',
      member: 'Devendra S. · 43, Manufacturing Director',
      block: '20 WEEKS · ATHLETE ROSTER + TURF ENGINE',
      metric: 'RESTING HR 76 → 57 BPM · PAIN-FREE OVERHEAD PRESS',
      note: 'Between plant visits and travel, the warehouse logbook, Kabir’s shoulder work, and the 8°C cold plunge keep my output steady across 12-hour days.',
    },
  ],

  schedule: [
    {
      id: 'mon-01',
      day: 'Mon',
      time: '06:00 AM',
      className: 'Barbell Squat & Bracing Wave',
      discipline: 'Strength',
      coach: 'Vikramaditya Tomar',
      intensity: 'High',
      spotsLeft: 3,
      maxCapacity: 10,
    },
    {
      id: 'mon-02',
      day: 'Mon',
      time: '07:30 AM',
      className: 'Upper Push & Hypertrophy Density',
      discipline: 'Strength',
      coach: 'Megha Solanki',
      intensity: 'Moderate',
      spotsLeft: 4,
      maxCapacity: 10,
    },
    {
      id: 'mon-03',
      day: 'Mon',
      time: '11:00 AM',
      className: 'Metered Open Iron Floor',
      discipline: 'Open Floor',
      coach: 'Floor Supervisor',
      intensity: 'Self-Paced',
      spotsLeft: 8,
      maxCapacity: 14,
    },
    {
      id: 'mon-04',
      day: 'Mon',
      time: '06:30 PM',
      className: 'Evening Barbell Strength Block',
      discipline: 'Strength',
      coach: 'Vikramaditya Tomar',
      intensity: 'High',
      spotsLeft: 2,
      maxCapacity: 10,
    },
    {
      id: 'tue-01',
      day: 'Tue',
      time: '06:15 AM',
      className: '45m Turf Sled & Kettlebell Engine',
      discipline: 'Conditioning',
      coach: 'Kabir Chauhan',
      intensity: 'Peak',
      spotsLeft: 5,
      maxCapacity: 10,
    },
    {
      id: 'tue-02',
      day: 'Tue',
      time: '05:30 PM',
      className: 'Metered Open Iron Floor',
      discipline: 'Open Floor',
      coach: 'Floor Supervisor',
      intensity: 'Self-Paced',
      spotsLeft: 6,
      maxCapacity: 14,
    },
    {
      id: 'tue-03',
      day: 'Tue',
      time: '07:00 PM',
      className: 'Lower Body & Posterior Chain',
      discipline: 'Strength',
      coach: 'Megha Solanki',
      intensity: 'High',
      spotsLeft: 3,
      maxCapacity: 10,
    },
    {
      id: 'wed-01',
      day: 'Wed',
      time: '06:00 AM',
      className: 'Deadlift & Hinge Mechanics',
      discipline: 'Strength',
      coach: 'Vikramaditya Tomar',
      intensity: 'High',
      spotsLeft: 4,
      maxCapacity: 10,
    },
    {
      id: 'wed-02',
      day: 'Wed',
      time: '07:30 PM',
      className: 'Thoracic & Hip Mobility Reset',
      discipline: 'Mobility',
      coach: 'Kabir Chauhan',
      intensity: 'Moderate',
      spotsLeft: 6,
      maxCapacity: 10,
    },
    {
      id: 'thu-01',
      day: 'Thu',
      time: '06:15 AM',
      className: 'Threshold AirBike & Row Intervals',
      discipline: 'Conditioning',
      coach: 'Kabir Chauhan',
      intensity: 'Peak',
      spotsLeft: 4,
      maxCapacity: 10,
    },
    {
      id: 'thu-02',
      day: 'Thu',
      time: '12:00 PM',
      className: 'Midday Open Iron & 8°C Plunge',
      discipline: 'Open Floor',
      coach: 'Floor Supervisor',
      intensity: 'Self-Paced',
      spotsLeft: 9,
      maxCapacity: 14,
    },
    {
      id: 'thu-03',
      day: 'Thu',
      time: '06:30 PM',
      className: 'Upper Pull & Back Architecture',
      discipline: 'Strength',
      coach: 'Megha Solanki',
      intensity: 'High',
      spotsLeft: 2,
      maxCapacity: 10,
    },
    {
      id: 'fri-01',
      day: 'Fri',
      time: '06:00 AM',
      className: 'Heavy Singles & Competition Pause',
      discipline: 'Strength',
      coach: 'Vikramaditya Tomar',
      intensity: 'High',
      spotsLeft: 3,
      maxCapacity: 10,
    },
    {
      id: 'fri-02',
      day: 'Fri',
      time: '07:15 PM',
      className: 'End-Range Mobility & Spine Decompression',
      discipline: 'Mobility',
      coach: 'Kabir Chauhan',
      intensity: 'Moderate',
      spotsLeft: 5,
      maxCapacity: 10,
    },
    {
      id: 'sat-01',
      day: 'Sat',
      time: '07:00 AM',
      className: 'Team Turf EMOM & 8°C Cold Plunge',
      discipline: 'Conditioning',
      coach: 'Kabir Chauhan',
      intensity: 'Peak',
      spotsLeft: 5,
      maxCapacity: 10,
    },
    {
      id: 'sat-02',
      day: 'Sat',
      time: '09:30 AM',
      className: 'Saturday Open Iron & Coach Q&A',
      discipline: 'Open Floor',
      coach: 'Vikramaditya Tomar',
      intensity: 'Self-Paced',
      spotsLeft: 7,
      maxCapacity: 14,
    },
  ] satisfies GymClassSlot[],
};

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
