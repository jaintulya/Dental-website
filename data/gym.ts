export interface GymProgram {
  slug: string;
  title: string;
  track: 'Strength' | 'Hypertrophy' | 'Conditioning' | 'Barbell Club';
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
  name: string;
  role: string;
  specialization: string;
  experience: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface GymClassSlot {
  id: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat';
  time: string;
  className: string;
  track: 'Strength' | 'Hypertrophy' | 'Conditioning' | 'Mobility';
  coach: string;
  intensity: 'Moderate' | 'High' | 'Peak';
  spotsLeft: number;
}

export const GYM_DATA = {
  brand: 'Aura Iron Club',
  shortMark: 'AIC',
  city: 'Prahlad Nagar, Ahmedabad',
  address: '402 Titanium Edge, 100 Feet Anand Nagar Road, Prahlad Nagar, Ahmedabad',
  phoneDisplay: '+91 98000 00102',
  phoneHref: 'tel:+919800000102',
  whatsappNumber: '919800000102',
  email: 'hello@auraironclub.in',
  hours: 'Mon to Sat: 5:30 AM – 10:30 PM · Sunday: 7:00 AM – 2:00 PM',
  directionsUrl: 'https://maps.google.com/?q=Prahlad+Nagar+Ahmedabad',

  hero: {
    badge: 'Prahlad Nagar · Calibrated Iron & Coaching',
    headlineTop: 'BUILT FOR',
    headlineAccent: 'REAL OUTPUT.',
    subcopy:
      'Calibrated Eleiko-grade racks, structured progressive overload blocks, turf conditioning lanes, and cold-plunge recovery — engineered for members tired of crowded commercial treadmills.',
    ctaPrimary: 'Claim Free Trial Session',
    ctaSecondary: 'Explore Training Programs',
    image: '/assets/gym/hero.jpg',
    imageAlt: 'Athlete preparing with chalk over calibrated Olympic barbell',
  },

  tickerItems: [
    'CALIBRATED STEEL PLATES',
    '45-METER TURF SLED LANE',
    'SMALL-GROUP STRENGTH COACHING',
    'COLD PLUNGE & SAUNA SUITE',
    'NO LONG-TERM LOCK-IN CONTRACTS',
    'IN-BODY SEGMENTAL ASSESSMENTS',
  ],

  programs: [
    {
      slug: 'foundational-strength-block',
      title: 'Foundational Barbell Strength',
      track: 'Strength',
      level: 'Beginner to Intermediate',
      sessionLength: '65 min',
      weeklyCadence: '4 sessions / week',
      leadCoach: 'Coach Vikram Jadeja',
      summary:
        'Precision coaching through squat, bench, deadlift, and overhead press mechanics using 12-week progressive overload waves.',
      outcomes: [
        'Full movement screen & stance mechanics on Day 1',
        'Velocity and RPE-tracked main lifts inside your club logbook',
        'Zero junk volume — joint-friendly accessory programming',
      ],
      weeklySplit: [
        { day: 'Day 01', focus: 'Back Squat + Lower Posterior + Core Bracing' },
        { day: 'Day 02', focus: 'Bench Press + Upper Back Density' },
        { day: 'Day 03', focus: 'Deadlift Mechanics + Single-Leg Stability' },
        { day: 'Day 04', focus: 'Overhead Press + Arms & Scapular Health' },
      ],
      image: '/assets/gym/program-strength.jpg',
      imageAlt: 'Small group strength coaching session on black steel racks',
    },
    {
      slug: 'athletic-hypertrophy-lab',
      title: 'Athletic Hypertrophy Lab',
      track: 'Hypertrophy',
      level: 'All Levels',
      sessionLength: '60 min',
      weeklyCadence: '4–5 sessions / week',
      leadCoach: 'Coach Riya Deshmukh',
      summary:
        'Controlled eccentric tempo work pairing free weights with plate-loaded machines to add clean, dense muscle without nag injuries.',
      outcomes: [
        'Customized volume landmarks matched to recovery & work schedule',
        'Bi-weekly segmental composition tracking included',
        'Targeted mobility warm-ups before every session',
      ],
      weeklySplit: [
        { day: 'Day 01', focus: 'Upper Push — Chest & Anterior Shoulder' },
        { day: 'Day 02', focus: 'Lower Quad-Biased & Calf Architecture' },
        { day: 'Day 03', focus: 'Upper Pull — Lats, Mid-Back & Rear Delts' },
        { day: 'Day 04', focus: 'Posterior Chain & Direct Arm Work' },
      ],
      image: '/assets/gym/facility.jpg',
      imageAlt: 'Dark oak luxury strength floor and dumbbell racks at Aura Iron Club',
    },
    {
      slug: 'metabolic-turf-engine',
      title: 'Metabolic Turf & Conditioning',
      track: 'Conditioning',
      level: 'All Levels',
      sessionLength: '50 min',
      weeklyCadence: '3 sessions / week',
      leadCoach: 'Coach Kabir Nair',
      summary:
        'Engineered aerobic power and anaerobic capacity blocks combining heavy sled drives, Assault bikes, kettlebell complexes, and Zone-2 pacing.',
      outcomes: [
        'Boosts VO2 max without mindless treadmill mileage',
        'Heart-rate zone calibration during onboarding',
        'Scaled load options for every starting fitness baseline',
      ],
      weeklySplit: [
        { day: 'Tue', focus: 'Alactic Sled Sprint & Kettlebell Ballistics' },
        { day: 'Thu', focus: 'Threshold Ergometer Intervals (Row + Bike)' },
        { day: 'Sat', focus: 'Partner EMOM Team Conditioning Finisher' },
      ],
      image: '/assets/gym/program-strength.jpg',
      imageAlt: 'Turf lane sled push and kettlebell conditioning class',
    },
    {
      slug: 'olympic-barbell-technical',
      title: 'Private 1-on-1 Coaching Suite',
      track: 'Barbell Club',
      level: 'Custom / Executive',
      sessionLength: '60 min',
      weeklyCadence: 'Custom schedule',
      leadCoach: 'Coach Vikram Jadeja',
      summary:
        'Dedicated coach pairing for busy founders, returning athletes, or post-rehab lifters requiring strict accountability and schedule flexibility.',
      outcomes: [
        'Private rack reservation & nutrition habit framework',
        'Travel workout adjustments built when you fly',
        'Direct WhatsApp check-ins with your assigned lead coach',
      ],
      weeklySplit: [
        { day: 'Custom', focus: 'Built strictly around your travel & sleep calendar' },
      ],
      image: '/assets/gym/trainer-lead.jpg',
      imageAlt: 'Senior strength coach supervising technical lift',
    },
  ] satisfies GymProgram[],

  tiers: [
    {
      id: 'open-floor',
      name: 'Open Iron Access',
      tagline: 'Full freedom on the calibrated weight floor & turf lane.',
      pricing: {
        monthly: 3200,
        quarterly: 8400,
        annual: 28800,
      },
      features: [
        'Unlimited access during all studio hours',
        'Calibrated racks, specialty bars & 2–50kg dumbbells',
        'Quarterly body composition & posture scan',
        'Locker, chilled towel & shower suite',
      ],
      ctaLabel: 'Select Open Access',
    },
    {
      id: 'performance-club',
      name: 'Performance All-Access',
      tagline: 'Unlimited coached group classes + open floor + recovery.',
      pricing: {
        monthly: 5400,
        quarterly: 14400,
        annual: 49500,
      },
      popular: true,
      features: [
        'Everything in Open Iron Access',
        'Unlimited Small-Group Strength & Turf classes (max 10 lifters)',
        'Access to cold-plunge & infrared sauna recovery bay',
        'Structured 12-week logbook programming app',
      ],
      ctaLabel: 'Choose All-Access',
    },
    {
      id: 'bespoke-coaching',
      name: '1-on-1 Executive Coaching',
      tagline: 'Dedicated private coach + bespoke training & nutrition plan.',
      pricing: {
        monthly: 14500,
        quarterly: 39000,
        annual: 144000,
      },
      features: [
        '12 guided private sessions per month + open gym access',
        'Custom macro & travel workout blueprints',
        'Full access to recovery suite after every session',
        'Direct WhatsApp accountability check-ins',
      ],
      ctaLabel: 'Enquire Private Coaching',
    },
  ] satisfies GymTier[],

  coaches: [
    {
      id: 'vikram',
      name: 'Vikram Jadeja',
      role: 'Head of Strength & Performance',
      specialization: 'Powerlifting Mechanics & Executive Longevity',
      experience: '11 Years Coaching',
      bio: 'Focuses on pain-free barbell progression for first-time lifters and corporate executives wanting sustainable strength past age 40.',
      image: '/assets/gym/trainer-lead.jpg',
      imageAlt: 'Portrait of Coach Vikram Jadeja in training studio',
    },
    {
      id: 'riya',
      name: 'Riya Deshmukh',
      role: 'Senior Hypertrophy & Nutrition Lead',
      specialization: 'Body Recomposition & Women’s Strength',
      experience: '8 Years Coaching',
      bio: 'Helps busy professionals build lean strength with pragmatic Indian vegetarian and high-protein meal strategies.',
      image: '/assets/gym/hero.jpg',
      imageAlt: 'Strength training athlete and coach at Aura Iron Club',
    },
    {
      id: 'kabir',
      name: 'Kabir Nair',
      role: 'Conditioning & Mobility Specialist',
      specialization: 'Sled Conditioning, Kettlebells & Shoulder Prehab',
      experience: '7 Years Coaching',
      bio: 'Designs joint-smart metabolic sessions that build real wind capacity without aggravating knees or lower backs.',
      image: '/assets/gym/program-strength.jpg',
      imageAlt: 'Group conditioning coach overseeing sled lane drills',
    },
  ] satisfies GymCoach[],

  illustrativeTransformations: [
    {
      id: 't1',
      member: 'Rohan S. · Age 34',
      duration: '16 Weeks · 4x/week Hypertrophy',
      focus: 'Dropped waist size by 3.5 inches while adding +40 kg to deadlift',
      quote:
        'The biggest difference was having a coach watching my bar path at 6:30 AM instead of guessing what machine to use next.',
    },
    {
      id: 't2',
      member: 'Meera P. · Age 29',
      duration: '12 Weeks · Foundational Strength',
      focus: 'Went from zero barbell experience to 65 kg clean squat without knee pain',
      quote:
        'Capped class sizes mean you never fight over a rack and someone is always checking your bracing form.',
    },
    {
      id: 't3',
      member: 'Devansh K. · Age 41',
      duration: '20 Weeks · Executive Private Coaching',
      focus: 'Reversed desk-hunch stiffness and hit consistent Zone-2 + strength stamina',
      quote:
        'Between airport travel and late client calls, having sessions adapted to my energy kept me consistent for the first time in years.',
    },
  ],

  schedule: [
    { id: 's1', day: 'Mon', time: '06:30 AM', className: 'Barbell Strength Foundation', track: 'Strength', coach: 'Vikram Jadeja', intensity: 'High', spotsLeft: 3 },
    { id: 's2', day: 'Mon', time: '07:45 AM', className: 'Upper Body Architecture', track: 'Hypertrophy', coach: 'Riya Deshmukh', intensity: 'Moderate', spotsLeft: 4 },
    { id: 's3', day: 'Mon', time: '06:30 PM', className: 'Strength Foundation PM', track: 'Strength', coach: 'Vikram Jadeja', intensity: 'High', spotsLeft: 2 },
    { id: 's4', day: 'Tue', time: '06:30 AM', className: 'Turf Sled & Kettlebell Engine', track: 'Conditioning', coach: 'Kabir Nair', intensity: 'Peak', spotsLeft: 5 },
    { id: 's5', day: 'Tue', time: '07:00 PM', className: 'Lower Body & Glute Strength', track: 'Hypertrophy', coach: 'Riya Deshmukh', intensity: 'High', spotsLeft: 3 },
    { id: 's6', day: 'Wed', time: '06:30 AM', className: 'Deadlift & Posterior Mechanics', track: 'Strength', coach: 'Vikram Jadeja', intensity: 'High', spotsLeft: 4 },
    { id: 's7', day: 'Wed', time: '07:30 PM', className: 'Thoracic & Hip Mobility Reset', track: 'Mobility', coach: 'Kabir Nair', intensity: 'Moderate', spotsLeft: 6 },
    { id: 's8', day: 'Thu', time: '06:30 AM', className: 'Threshold Bike & Row Intervals', track: 'Conditioning', coach: 'Kabir Nair', intensity: 'Peak', spotsLeft: 4 },
    { id: 's9', day: 'Thu', time: '06:30 PM', className: 'Push / Pull Hypertrophy Split', track: 'Hypertrophy', coach: 'Riya Deshmukh', intensity: 'High', spotsLeft: 2 },
    { id: 's10', day: 'Fri', time: '06:30 AM', className: 'Heavy Barbell Singles & Accessory', track: 'Strength', coach: 'Vikram Jadeja', intensity: 'High', spotsLeft: 3 },
    { id: 's11', day: 'Sat', time: '07:30 AM', className: 'Team Turf EMOM & Cold Plunge', track: 'Conditioning', coach: 'Kabir Nair', intensity: 'Peak', spotsLeft: 5 },
  ] satisfies GymClassSlot[],
};
