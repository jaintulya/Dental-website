export type WingKey = 'boys' | 'girls';
export type TenureKey = 'monthly' | 'semester' | 'academic';
export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface WingAvailability {
  key: WingKey;
  label: string;
  blockName: string;
  floors: string;
  headlineOpen: string;
  singleOpen: number;
  twinOpen: number;
  tripleOpen: number;
  wardenTitle: string;
  wardenName: string;
  securityNote: string;
}

export interface RoomTier {
  slug: string;
  name: string;
  shortLabel: string;
  sharing: string;
  floorSizeSqFt: string;
  monthlyRentInr: number;
  semesterRentInr: number;
  academicRentInr: number;
  securityDepositInr: number;
  boysOpen: number;
  girlsOpen: number;
  image: string;
  imageAlt: string;
  badge: string;
  summary: string;
  idealFor: string;
  electricityNote: string;
  roomSpecs: string[];
  dailyInclusions: string[];
}

export interface DayMessMenu {
  day: DayKey;
  fullDay: string;
  breakfast: string;
  lunch: string;
  eveningChai: string;
  dinner: string;
}

export interface SafetyItem {
  id: string;
  title: string;
  detail: string;
  badge: string;
}

export interface CampusDistance {
  landmark: string;
  category: string;
  distanceKm: string;
  commuteTime: string;
  transitNote: string;
}

export interface AmenityGroup {
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface TeamMember {
  name: string;
  role: string;
  shift: string;
  note: string;
}

export const TENURE_OPTIONS: {
  key: TenureKey;
  label: string;
  months: number;
  note: string;
}[] = [
  {
    key: 'monthly',
    label: 'Monthly',
    months: 1,
    note: 'Flexible 30-day notice period',
  },
  {
    key: 'semester',
    label: '6-Month Semester',
    months: 6,
    note: 'Save up to ₹3,600 per term',
  },
  {
    key: 'academic',
    label: '11-Month Academic Year',
    months: 11,
    note: 'Lowest effective monthly rent',
  },
];

export const HOSTEL_DATA = {
  brand: {
    name: 'Bunk & Desk',
    shortName: 'Bunk & Desk',
    monogram: 'BD',
    tagline: 'Managed Student Residences & PG, Old Mill Lane, Sample District',
    address: 'House 24, Old Mill Lane, Sector C, Near Sample Engineering Campus, Sample District 462022',
    phoneDisplay: '+91 98000 00111',
    phoneHref: 'tel:+919800000111',
    whatsappNumber: '919800000111',
    email: 'desk@kamra22.sample.in',
    visitingHours: 'Daily, 9:00 AM – 8:00 PM (Parents welcome anytime)',
    startingRentInr: 8400,
    heroImage: '/assets/hostel-pg/indian-twin-room.jpg',
    heroImageAlt:
      'Sunlit twin-sharing student room at Bunk & Desk in Sector C, Sample District with two wooden study desks, orthopedic beds, and airy window light',
    diningImage: '/assets/hostel-pg/dining-lounge.jpg',
    diningImageAlt:
      'Clean sunlit dining lounge at Bunk & Desk where four fresh home-style meals are served daily',
  },

  team: [
    {
      name: 'Mrs. Sunita Chouhan',
      role: 'Resident Warden',
      shift: 'Lives on-campus · 24×7 Parent Point of Contact',
      note: 'Supervises Girls Wing Block B, handles parent check-in calls, medical escort support, and late-entry approvals.',
    },
    {
      name: 'Rohit Malviya',
      role: 'Facility Manager',
      shift: 'On-site 7:00 AM – 10:00 PM · Boys Wing Block A',
      note: 'Oversees biometric logs, 200 Mbps fiber uptime, sub-meter electricity readings, housekeeping, and RO water checks.',
    },
    {
      name: 'Shankar Bhai',
      role: 'Head Cook',
      shift: 'Kitchen Lead · 4 Fresh Meals Daily',
      note: 'Leads the in-house vegetarian kitchen with zero-reuse oil, daily mandi produce, and packed tiffins for 8 AM college buses.',
    },
  ] satisfies TeamMember[],

  wings: {
    boys: {
      key: 'boys',
      label: 'Boys Wing (Block A)',
      blockName: 'Block A · Floors 1 & 2',
      floors: 'Floors 1 & 2 (Dedicated Stairwell)',
      headlineOpen: '04 Twin · 02 Single open',
      singleOpen: 2,
      twinOpen: 4,
      tripleOpen: 3,
      wardenTitle: 'Facility Manager',
      wardenName: 'Rohit Malviya',
      securityNote: '24×7 Resident Warden · Biometric Entry · CCTV Corridors',
    },
    girls: {
      key: 'girls',
      label: 'Girls Wing (Block B)',
      blockName: 'Block B · Floors 3 & 4',
      floors: 'Floors 3 & 4 (Separate Biometric Gate)',
      headlineOpen: '03 Twin · 01 Single open',
      singleOpen: 1,
      twinOpen: 3,
      tripleOpen: 2,
      wardenTitle: 'Resident Warden',
      wardenName: 'Mrs. Sunita Chouhan',
      securityNote: '24×7 Female Resident Warden · Biometric Parent SMS Alerts',
    },
  } satisfies Record<WingKey, WingAvailability>,

  tonightDinner: {
    label: "Tonight's Fresh Home-Style Dinner",
    servingWindow: '8:00 PM – 9:30 PM',
    dishes: 'Dal Tadka · Jeera Aloo · Phulka · Boondi Raita · Fresh Salad',
    note: '4 Meals Daily Included · Pure Veg In-House Kitchen',
  },

  rooms: [
    {
      slug: 'single-private-study',
      name: 'Single Private Study',
      shortLabel: 'Single Study',
      sharing: '1 Student · Private Room',
      floorSizeSqFt: '135 sq. ft.',
      monthlyRentInr: 13800,
      semesterRentInr: 13200,
      academicRentInr: 12600,
      securityDepositInr: 13800,
      boysOpen: 2,
      girlsOpen: 1,
      image: '/assets/hostel-pg/single-studio.jpg',
      imageAlt:
        'Single Private Study room at Bunk & Desk with full study desk, bookshelf, wardrobe, and attached washroom',
      badge: 'Best for GATE / UPSC / Final Year',
      summary:
        'Quiet single-occupancy room built for focused study hours, with a full-width wooden desk, ergonomic chair, steel almirah, and attached tiled washroom.',
      idealFor: 'Final-year engineering students, GATE/CAT aspirants, and tech-park trainees',
      electricityNote:
        'Dedicated room sub-meter at ₹9/unit for AC or cooler; ceiling fan, LED lighting, and laptop charging included in rent',
      roomSpecs: [
        'Solid wood single bed with 6-inch orthopedic mattress & cotton linen',
        '4-foot study table, pin-up noticeboard, and dedicated desk lamp',
        'Lockable steel wardrobe with full-length mirror and luggage loft',
        'Attached ventilated bathroom with instant geyser and exhaust fan',
      ],
      dailyInclusions: [
        '4 fresh vegetarian meals daily (breakfast, lunch/tiffin, evening chai, dinner)',
        '200 Mbps dual-band fiber Wi-Fi with floor-level mesh router',
        'Twice-weekly machine laundry + daily corridor & room floor mopping',
        '24×7 power backup for lights, fans, and Wi-Fi routers',
      ],
    },
    {
      slug: 'sunlit-twin-sharing',
      name: 'Sunlit Twin Sharing',
      shortLabel: 'Twin Sharing',
      sharing: '2 Students · Twin Room',
      floorSizeSqFt: '185 sq. ft.',
      monthlyRentInr: 10200,
      semesterRentInr: 9700,
      academicRentInr: 9200,
      securityDepositInr: 10200,
      boysOpen: 4,
      girlsOpen: 3,
      image: '/assets/hostel-pg/indian-twin-room.jpg',
      imageAlt:
        'Sunlit Twin Sharing student room at Bunk & Desk with two independent study desks, cross-ventilated windows, and personal wardrobes',
      badge: 'Most Popular with Parents',
      summary:
        'Cross-ventilated twin room designed so each student gets their own study desk, bed light, power sockets, and lockable wardrobe without crowding.',
      idealFor: 'First & second-year B.Tech, BBA, and Central Study District coaching students',
      electricityNote:
        'Room sub-meter split evenly between roommates at ₹9/unit for AC/cooler; fans, lighting, and study sockets included',
      roomSpecs: [
        'Two separated single beds with individual reading lights and 3-pin sockets',
        'Two independent study tables with bookshelf racks and cushioned chairs',
        'Two separate lockable almirahs with personal shoe racks',
        'Large courtyard-facing window with mosquito mesh and blackout curtains',
      ],
      dailyInclusions: [
        '4 fresh vegetarian meals daily + morning tiffin packing for 8 AM classes',
        '200 Mbps fiber Wi-Fi with zero daily data cap',
        'Bi-weekly laundry wash & dry + daily housekeeping',
        'RO + UV chilled & warm drinking water dispenser on every floor',
      ],
    },
    {
      slug: 'value-triple-sharing',
      name: 'Value Triple Sharing',
      shortLabel: 'Triple Sharing',
      sharing: '3 Students · Spacious Corner Room',
      floorSizeSqFt: '240 sq. ft.',
      monthlyRentInr: 8400,
      semesterRentInr: 8000,
      academicRentInr: 7600,
      securityDepositInr: 8400,
      boysOpen: 3,
      girlsOpen: 2,
      image: '/assets/hostel-pg/twin-room.jpg',
      imageAlt:
        'Spacious Value Triple Sharing corner room at Bunk & Desk with wooden furniture, bright daylight, and individual lockers',
      badge: 'All-Inclusive Budget Choice',
      summary:
        'Generously proportioned corner room with three full-sized single beds (no bunk beds), individual lockers, and full access to the quiet floor study lounge.',
      idealFor: 'First-year college cohorts and coaching batches looking for value',
      electricityNote:
        'Sub-meter split equally among 3 residents at ₹9/unit for cooler/AC; standard lighting and fan power included',
      roomSpecs: [
        'Three independent single beds (zero bunk beds) with under-bed storage',
        'Three personal lockable steel lockers and shared bookshelf wall',
        'Two study tables in-room plus reserved seating in the 24×7 study bay',
        'Attached bathroom with solar + electric geyser hot water supply',
      ],
      dailyInclusions: [
        '4 fresh vegetarian meals daily prepared by Head Cook Shankar Bhai',
        '200 Mbps fiber Wi-Fi + Ethernet study ports in the common bay',
        'Weekly bedsheet change, bi-weekly laundry, and daily room cleaning',
        'Biometric entry logs with real-time parent SMS notifications',
      ],
    },
  ] satisfies RoomTier[],

  weeklyMessMenu: [
    {
      day: 'Mon',
      fullDay: 'Monday',
      breakfast: 'Indori Poha, Ratlami Sev, Sprouts, Ginger Chai / Milk',
      lunch: 'Dal Fry, Seasonal Mix Veg, Steamed Rice, Hot Phulka, Salad',
      eveningChai: 'Masala Chai, Roasted Peanuts & Marie Biscuits',
      dinner: 'Dal Tadka, Jeera Aloo, Phulka, Boondi Raita, Fresh Salad',
    },
    {
      day: 'Tue',
      fullDay: 'Tuesday',
      breakfast: 'Aloo Paratha (2), Curd, Mango Pickle, Hot Chai / Milk',
      lunch: 'Rajma Masala, Jeera Rice, Phulka, Cucumber Onion Salad',
      eveningChai: 'Adrak Chai & Warm Veg Sandwich',
      dinner: 'Lauki Chana Dal, Bhindi Fry, Tawa Phulka, Sweet Daliya',
    },
    {
      day: 'Wed',
      fullDay: 'Wednesday',
      breakfast: 'Rava Upma, Coconut Chutney, Banana, Chai / Milk',
      lunch: 'Kadhi Pakoda, Aloo Bhujia, Steamed Rice, Phulka, Papad',
      eveningChai: 'Masala Chai & Hot Bread Pakoda (Light Oil)',
      dinner: 'Matar Paneer, Dal Makhani (Light), Tawa Roti, Pulao, Salad',
    },
    {
      day: 'Thu',
      fullDay: 'Thursday',
      breakfast: 'Methi Thepla / Besan Chilla, Mint Chutney, Chai / Milk',
      lunch: 'Chole Masala, Steamed Rice, Phulka, Onion-Lemon Salad',
      eveningChai: 'Elaichi Chai & Roasted Chana Chaat',
      dinner: 'Moong Masoor Dal, Aloo Gobhi, Phulka, Fresh Curd',
    },
    {
      day: 'Fri',
      fullDay: 'Friday',
      breakfast: 'Idli Sambar, Groundnut Chutney, Chai / Milk',
      lunch: 'Arhar Dal, Soyabean Aloo Curry, Rice, Phulka, Raita',
      eveningChai: 'Masala Chai & Veg Poha Cutlet',
      dinner: 'Dal Tadka, Shimla Mirch Paneer Bhurji, Phulka, Kheer',
    },
    {
      day: 'Sat',
      fullDay: 'Saturday',
      breakfast: 'Veg Daliya / Poha, Boiled Chana, Chai / Milk',
      lunch: 'Moong Dal Khichdi, Aloo Chokha, Curd, Papad, Pickle',
      eveningChai: 'Adrak Chai & Samosa (In-House Baked/Fresh)',
      dinner: 'Chana Dal Tadka, Mix Veg Handi, Phulka, Tomato Soup',
    },
    {
      day: 'Sun',
      fullDay: 'Sunday',
      breakfast: 'Chole Bhature (2) / Stuffed Paratha, Curd, Chai / Milk',
      lunch: 'Special Veg Pulao, Paneer Butter Masala, Raita, Gulab Jamun',
      eveningChai: 'Cold Coffee / Masala Chai & Biscuits',
      dinner: 'Light Dal Khichdi, Jeera Aloo, Phulka, Fresh Salad',
    },
  ] satisfies DayMessMenu[],

  parentSafetyChecklist: [
    {
      id: 'separate-wings',
      title: 'Physically Separate Boys & Girls Wings',
      detail:
        'Block A (Boys, Floors 1–2) and Block B (Girls, Floors 3–4) operate with independent stairwells, separate biometric doors, and zero cross-wing access.',
      badge: 'Zero Cross-Access',
    },
    {
      id: 'biometric-sms',
      title: 'Biometric Entry with Instant Parent SMS',
      detail:
        'Every entry and exit after 8:30 PM triggers an automatic WhatsApp/SMS timestamp to the registered parent number. Late night passes require parent phone confirmation.',
      badge: 'Live Parent Alert',
    },
    {
      id: 'resident-warden',
      title: '24×7 On-Campus Resident Warden',
      detail:
        'Mrs. Sunita Chouhan resides on the premises full-time and personally coordinates doctor visits, exam-week quiet hours, and outstation parent calls.',
      badge: 'On-Site 24×7',
    },
    {
      id: 'cctv-guard',
      title: '30-Day CCTV Archive & Night Security',
      detail:
        '24 HD cameras cover the main gate, courtyard, dining hall, and every floor corridor with 30-day NVR storage and a verified night guard.',
      badge: '30-Day Recording',
    },
    {
      id: 'zero-brokerage',
      title: 'Written Rent Receipt & 100% Refundable Deposit',
      detail:
        'Zero brokerage or hidden admission charges. One-month security deposit is documented on the signed student agreement and refunded via UPI/NEFT within 7 days of checkout.',
      badge: 'Zero Brokerage',
    },
    {
      id: 'medical-ready',
      title: 'First-Aid & 6-Min Hospital Access',
      detail:
        'First-aid kit, digital thermometer, and BP monitor at the warden desk, with District General Hospital (Sample) 6 minutes away by auto.',
      badge: 'Emergency Ready',
    },
  ] satisfies SafetyItem[],

  campusDistances: [
    {
      landmark: 'Central Institute of Technology (Sample)',
      category: 'Engineering Campus',
      distanceKm: '4.2 km',
      commuteTime: '11 mins',
      transitNote: 'Direct e-rickshaw & city bus from Sector C main road',
    },
    {
      landmark: 'East Industrial Gate & North Tech Park',
      category: 'Industrial / Trainee Hub',
      distanceKm: '1.1 km',
      commuteTime: '4 mins',
      transitNote: 'Walkable 12-minute stretch or 4-minute e-rickshaw ride',
    },
    {
      landmark: 'State University Campus (Sample)',
      category: 'University',
      distanceKm: '5.4 km',
      commuteTime: '14 mins',
      transitNote: 'Frequent BRTS & shared auto connectivity via Station Link Road',
    },
    {
      landmark: 'Central Study District (Zone I & II)',
      category: 'UPSC / JEE / NEET Coaching',
      distanceKm: '3.6 km',
      commuteTime: '10 mins',
      transitNote: 'Shared autos every 3 minutes from Sector C Junction',
    },
    {
      landmark: 'Sample Central Railway Station',
      category: 'Rail Transit',
      distanceKm: '4.8 km',
      commuteTime: '13 mins',
      transitNote: 'Easy luggage auto access for semester breaks & parent visits',
    },
    {
      landmark: 'District General Hospital (Sample)',
      category: '24×7 Medical Care',
      distanceKm: '2.1 km',
      commuteTime: '6 mins',
      transitNote: 'Emergency auto stand right outside Sector C gate',
    },
  ] satisfies CampusDistance[],

  amenityGroups: [
    {
      title: 'Study & Connectivity',
      subtitle: 'Built for late-night assignments, online classes, and exam prep.',
      items: [
        {
          name: '200 Mbps Dual-Band Fiber Wi-Fi',
          detail: 'Dedicated enterprise access point on every floor with zero daily data caps.',
        },
        {
          name: 'Quiet Courtyard Study Bay',
          detail: '16-seat silent reading room open until 2:00 AM with extra power sockets.',
        },
        {
          name: '24×7 Inverter & DG Backup',
          detail: 'Uninterrupted power for ceiling fans, study lamps, Wi-Fi routers, and laptop ports.',
        },
      ],
    },
    {
      title: 'Dining & Kitchen Hygiene',
      subtitle: 'Cooked fresh in-house by Head Cook Shankar Bhai — never outsourced.',
      items: [
        {
          name: '4 Homely Vegetarian Meals Daily',
          detail: 'Breakfast, lunch (or morning college tiffin), evening chai-snacks, and hot dinner.',
        },
        {
          name: 'RO + UV Water on Every Floor',
          detail: 'Quarterly TDS-tested chilled & room-temperature dispensers outside every wing.',
        },
        {
          name: 'Sick-Day Khichdi & Warm Milk',
          detail: 'Light custom meals delivered to the room if a student is unwell.',
        },
      ],
    },
    {
      title: 'Housekeeping & Laundry',
      subtitle: 'Zero chore distraction during semesters and coaching batches.',
      items: [
        {
          name: 'Twice-Weekly Machine Laundry',
          detail: 'Tagged laundry bags washed, dried, and folded every Wednesday and Saturday.',
        },
        {
          name: 'Daily Room & Washroom Cleaning',
          detail: 'Trained daytime housekeeping staff clean rooms daily and bathrooms every alternate day.',
        },
        {
          name: 'Two-Wheeler & Cycle Parking',
          detail: 'Covered courtyard parking under CCTV for student scooters and bicycles.',
        },
      ],
    },
  ] satisfies AmenityGroup[],

  houseRules: [
    'Gate curfew: 10:00 PM for all residents; late entry requires prior parent SMS/call to the Resident Warden.',
    'Strict no-smoking, no-alcohol, and no-substance campus policy for student safety.',
    'Parents may visit the common courtyard lounge anytime between 9:00 AM and 8:00 PM; overnight parent guest room available on prior notice.',
    '30-day advance written notice before checkout for full security deposit refund within 7 working days.',
  ],
} as const;

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getRoomRentForTenure(room: RoomTier, tenure: TenureKey): number {
  if (tenure === 'semester') return room.semesterRentInr;
  if (tenure === 'academic') return room.academicRentInr;
  return room.monthlyRentInr;
}

export function getTotalOpenBeds(room: RoomTier): number {
  return room.boysOpen + room.girlsOpen;
}
