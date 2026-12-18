export interface HostelRoomOption {
  slug: string;
  name: string;
  sharing: 'Single Private Studio' | 'Twin Sharing Room' | 'Triple Value Sharing';
  monthlyRentInr: number;
  securityDepositInr: number;
  floorSizeSqFt: string;
  idealFor: string;
  bedsAvailable: number;
  summary: string;
  roomSpecs: string[];
  image: string;
  imageAlt: string;
}

export const HOSTEL_DATA = {
  brand: 'Aura Living',
  tagline: 'Student Hostel & Young Professional Co-Living · Vastrapur',
  city: 'Ahmedabad',
  address: 'Plot 24, Near Vastrapur Lake & University Gate, Ahmedabad',
  phoneDisplay: '+91 98000 00111',
  phoneHref: 'tel:+919800000111',
  whatsappNumber: '919800000111',
  email: 'admissions@auraliving.in',
  hours: 'Property Visits (Parents & Residents): Daily 10:00 AM – 7:30 PM',

  rooms: [
    {
      slug: 'single-private-study-room',
      name: 'Single Private Studio Room',
      sharing: 'Single Private Studio',
      monthlyRentInr: 18500,
      securityDepositInr: 18500,
      floorSizeSqFt: '165 sq. ft.',
      idealFor: 'Final-year MBA / Working Professionals / Focused Exam Prep',
      bedsAvailable: 2,
      summary:
        'Lockable private room with full-width solid wood study table, ergonomic chair, dedicated high-speed LAN port, personal mini-fridge bay, and attached en-suite bath.',
      roomSpecs: [
        'Queen storage bed + orthopedic 8-inch mattress',
        'Split inverter AC + personal sub-meter transparency',
        '3 freshly cooked home-style meals included daily',
        'Daily dry sweep + twice-weekly full bathroom sanitization',
      ],
      image: '/assets/hostel-pg/single-studio.jpg',
      imageAlt: 'Bright clean private student bedroom with study desk',
    },
    {
      slug: 'twin-sharing-sunlit-room',
      name: 'Twin Sharing Balconied Room',
      sharing: 'Twin Sharing Room',
      monthlyRentInr: 13200,
      securityDepositInr: 13200,
      floorSizeSqFt: '215 sq. ft.',
      idealFor: 'Engineering / Design / Undergraduate University Students',
      bedsAvailable: 5,
      summary:
        'Well-spaced dual occupancy layout separating two study zones on opposite walls, twin lockable almirahs, attached dry balcony, and zero cramped bunk beds.',
      roomSpecs: [
        '2 separate ergonomic study desks with overhead warm task lamps',
        'Individual steel-framed wardrobes with biometric pin locks',
        'Shared attached en-suite washroom + solar geyser backup',
        '300 Mbps dual-band floor mesh Wi-Fi + 3 daily meals',
      ],
      image: '/assets/hostel-pg/hero.jpg',
      imageAlt: 'Clean daylight twin student hostel bedroom with separate study desks',
    },
    {
      slug: 'triple-sharing-value-room',
      name: 'Triple Value Sharing Residence',
      sharing: 'Triple Value Sharing',
      monthlyRentInr: 10500,
      securityDepositInr: 10500,
      floorSizeSqFt: '275 sq. ft.',
      idealFor: 'First-Year College Batches & Budget Internship Stays',
      bedsAvailable: 7,
      summary:
        'Airy three-bed corner room engineered with individual reading lamps, lockable under-bed trunk storage, shared study table annex, and full tiffin access.',
      roomSpecs: [
        '3 single grounded frames (zero squeaky upper bunks)',
        'Dedicated individual charging shelf & pin board per resident',
        'Weekly laundry washing bay + ironing counter included',
        'Full hostel security, 24/7 resident warden & RO drinking stations',
      ],
      image: '/assets/hostel-pg/twin-room.jpg',
      imageAlt: 'Bright spacious student co-living dorm room with tidy bedding',
    },
  ] as HostelRoomOption[],

  includedInRent: [
    '3 Fresh Vegetarian Meals Daily (Breakfast + Tiffin/Lunch + Hot Dinner)',
    '300 Mbps Symmetric Fiber Wi-Fi Across Rooms & Study Lounge',
    'Biometric Fingerprint Main Gate + 24/7 Common Corridor CCTV',
    'On-Site Automated Laundry Machines & Filtered RO Cold Water',
    'Zero Brokerage Direct Owner Management (1-Month Refundable Deposit)',
    'Weekly Floor Deep-Cleaning & Bed Linen Fresh Swap Every 10 Days',
  ],

  weeklyMealSample: [
    { day: 'Mon', breakfast: 'Poha, Sprouts & Chai', lunch: 'Dal Tadka, Jeera Rice, Paneer Bhurji, Rotis', dinner: 'Gujarati Kadhi, Khichdi, Bhindi Fry, Salad' },
    { day: 'Tue', breakfast: 'Methi Thepla, Curd & Pickle', lunch: 'Rajma Chawal, Boondi Raita, Seasonal Sabzi', dinner: 'Mix Veg Sabzi, Tawa Roti, Moong Dal' },
    { day: 'Wed', breakfast: 'Upma, Coconut Chutney & Fruit', lunch: 'Chole, Pulav, Phulka, Pickle', dinner: 'Aloo Gobhi, Dal Fry, Bhakri, Buttermilk' },
    { day: 'Thu', breakfast: 'Moong Chilla, Mint Chutney, Milk', lunch: 'Sev Tameta, Rotis, Steamed Rice, Dal', dinner: 'Palak Paneer, Jeera Rice, Tawa Rotis' },
    { day: 'Fri', breakfast: 'Idli Sambhar & Coffee / Chai', lunch: 'Black Chana Masala, Curd, Rotis, Rice', dinner: 'Pao Bhaji & Veg Pulav Night (Resident Favorite)' },
    { day: 'Sat', breakfast: 'Aloo Paratha, Curd & Butter', lunch: 'Kadi Pakoda, Aloo Jeera, Rotis, Rice', dinner: 'Light Dal Khichdi, Roasted Papad & Veg Kofta' },
    { day: 'Sun', breakfast: 'Chole Bhature / Fruit Plate', lunch: 'Sunday Thali + Sweet (Gulab Jamun)', dinner: 'Masala Dosa / Light Tiffin Service' },
  ],

  nearbyLandmarks: [
    { place: 'Gujarat University Main Campus', dist: '1.8 km · 6 min cycle / auto', note: 'Direct morning shuttle stop' },
    { place: 'IIM Ahmedabad Campus', dist: '2.1 km · 7 min commute', note: 'Shaded tree-lined approach' },
    { place: 'LD College of Engineering & CEPT', dist: '2.4 km · 9 min commute', note: 'Academic corridor' },
    { place: 'Commerce Six Roads Metro Station', dist: '2.6 km · 8 min ride', note: 'Connects straight to IT hubs' },
    { place: 'S.G. Highway Corporate Towers', dist: '3.9 km · 12 min commute', note: 'Easy BRTS lane access' },
    { place: 'Vastrapur Lake Walk & Pharmacies', dist: '450 m · 4 min walk', note: '24-hour medical & grocery stores' },
  ],

  safetyRules: [
    {
      title: 'Biometric Access & Warden Desk',
      detail: 'Dedicated wing floors with fingerprint entry, 24/7 ground-floor warden assistance, and lobby parent-guest register.',
    },
    {
      title: 'Visitor & Late-Shift Transparency',
      detail: 'Working professionals returning from IT shifts scan in seamlessly via biometric log; guests welcome inside lobby lounges 9 AM–8 PM.',
    },
    {
      title: 'Transparent Electricity & Deposit',
      detail: 'Non-AC utilities are 100% included. AC sub-meters bill transparently at actual society tariff; 30-day notice guarantees full deposit refund.',
    },
  ],
};
