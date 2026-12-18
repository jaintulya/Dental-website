export interface BusinessShowcaseEntry {
  number: string;
  id: string;
  simpleTitle: string;
  sampleLabel: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  route: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  previewImage: string;
  previewAlt: string;
  palette: {
    bg: string;
    surface: string;
    accent: string;
    text: string;
  };
  pages: { label: string; href: string }[];
  sectorGroup:
    | 'Health & Beauty'
    | 'Food & Hospitality'
    | 'Real Estate & Living'
    | 'Fitness & Auto'
    | 'Education'
    | 'Events & Weddings';
}

export const AGENCY_BRAND = {
  studioName: 'Website Samples',
  phoneDisplay: '+91 79844 97635',
  phoneHref: 'tel:+917984497635',
  whatsappNumber: '917984497635',
  email: 'hello@sampleshowcase.in',
} as const;

export const SHOWCASE_BUSINESSES: BusinessShowcaseEntry[] = [
  {
    number: '01',
    id: 'dentist',
    simpleTitle: 'Dental Website',
    sampleLabel: 'Dental Clinic Website Sample',
    name: 'Éclat Dental Atelier',
    category: 'Dental Website',
    tagline: 'Smile care, treatments & appointment booking',
    description:
      'Complete dental clinic website with treatment guide, before/after slider, doctor profiles, FAQ, and appointment request form.',
    route: '/dentist',
    phoneDisplay: '+91 98000 00000',
    phoneHref: 'tel:+919800000000',
    whatsappNumber: '919800000000',
    email: 'care@eclatdental.in',
    previewImage: '/images/hero.jpg',
    previewAlt: 'Smiling patient at dental clinic',
    palette: {
      bg: '#F6F3ED',
      surface: '#E8E3DA',
      accent: '#8E4B63',
      text: '#28251F',
    },
    sectorGroup: 'Health & Beauty',
    pages: [
      { label: 'Home', href: '/dentist' },
      { label: 'Our Work', href: '/dentist#results' },
      { label: 'Treatments', href: '/dentist#treatments' },
      { label: 'Doctors', href: '/dentist#team' },
      { label: 'Book Visit', href: '/dentist#book' },
    ],
  },
  {
    number: '02',
    id: 'gym',
    simpleTitle: 'Gym Website',
    sampleLabel: 'Gym & Fitness Website Sample',
    name: 'Aura Iron Club',
    category: 'Gym Website',
    tagline: 'Strength programs, memberships & class timetable',
    description:
      'Bold dark fitness studio site with training programs, monthly/annual membership toggle, coaches, and weekly class schedule.',
    route: '/gym',
    phoneDisplay: '+91 98000 00102',
    phoneHref: 'tel:+919800000102',
    whatsappNumber: '919800000102',
    email: 'hello@auraironclub.in',
    previewImage: '/assets/gym/hero.jpg',
    previewAlt: 'Athlete strength training inside fitness studio',
    palette: {
      bg: '#09090B',
      surface: '#141417',
      accent: '#C8F135',
      text: '#F4F4F0',
    },
    sectorGroup: 'Fitness & Auto',
    pages: [
      { label: 'Home', href: '/gym' },
      { label: 'Programs', href: '/gym/programs' },
      { label: 'Memberships', href: '/gym/memberships' },
      { label: 'Coaches', href: '/gym/trainers' },
      { label: 'Schedule', href: '/gym/schedule' },
      { label: 'Trial Pass', href: '/gym/contact' },
    ],
  },
  {
    number: '03',
    id: 'salon',
    simpleTitle: 'Salon Website',
    sampleLabel: 'Beauty Salon Website Sample',
    name: 'Aura Beauty Atelier',
    category: 'Salon Website',
    tagline: 'Hair styling, bridal artistry & service menu',
    description:
      'Editorial beauty salon website with curated service menu, bridal lookbook gallery, stylist profiles, and appointment booking.',
    route: '/salon',
    phoneDisplay: '+91 98000 00103',
    phoneHref: 'tel:+919800000103',
    whatsappNumber: '919800000103',
    email: 'desk@aurabeautyatelier.in',
    previewImage: '/assets/salon/hero.jpg',
    previewAlt: 'Luxury salon hair styling portrait',
    palette: {
      bg: '#FAF6F2',
      surface: '#EFE5DC',
      accent: '#9C6B4E',
      text: '#23171B',
    },
    sectorGroup: 'Health & Beauty',
    pages: [
      { label: 'Home', href: '/salon' },
      { label: 'Services', href: '/salon/services' },
      { label: 'Stylists', href: '/salon/stylists' },
      { label: 'Gallery', href: '/salon/gallery' },
      { label: 'Book', href: '/salon/booking' },
    ],
  },
  {
    number: '04',
    id: 'restaurant',
    simpleTitle: 'Restaurant Website',
    sampleLabel: 'Restaurant & Cafe Website Sample',
    name: 'Aura Kitchen & Courtyard',
    category: 'Restaurant Website',
    tagline: 'Seasonal dishes, filterable menu & table booking',
    description:
      'Warm restaurant site featuring dietary menu filters, kitchen story chapters, dining ambience gallery, and table reservation form.',
    route: '/restaurant',
    phoneDisplay: '+91 98000 00104',
    phoneHref: 'tel:+919800000104',
    whatsappNumber: '919800000104',
    email: 'tables@aurakitchen.in',
    previewImage: '/assets/restaurant/hero.jpg',
    previewAlt: 'Plated dishes inside warm evening restaurant',
    palette: {
      bg: '#1B231D',
      surface: '#242E27',
      accent: '#C25938',
      text: '#F6EFE6',
    },
    sectorGroup: 'Food & Hospitality',
    pages: [
      { label: 'Home', href: '/restaurant' },
      { label: 'Menu', href: '/restaurant/menu' },
      { label: 'Story', href: '/restaurant/story' },
      { label: 'Gallery', href: '/restaurant/gallery' },
      { label: 'Reserve', href: '/restaurant/reservations' },
    ],
  },
  {
    number: '05',
    id: 'real-estate',
    simpleTitle: 'Real Estate Website',
    sampleLabel: 'Real Estate Website Sample',
    name: 'Aura Realty',
    category: 'Real Estate Website',
    tagline: 'Property listings, floor details & EMI estimator',
    description:
      'Clean real estate showcase with property type filters, full property detail pages, interactive EMI calculator, and viewing request.',
    route: '/real-estate',
    phoneDisplay: '+91 98000 00105',
    phoneHref: 'tel:+919800000105',
    whatsappNumber: '919800000105',
    email: 'mandates@aurarealty.in',
    previewImage: '/assets/real-estate/hero.jpg',
    previewAlt: 'Modern architectural villa exterior',
    palette: {
      bg: '#F7F7F4',
      surface: '#EAE8E1',
      accent: '#A68446',
      text: '#132238',
    },
    sectorGroup: 'Real Estate & Living',
    pages: [
      { label: 'Home', href: '/real-estate' },
      { label: 'Properties', href: '/real-estate/properties' },
      { label: 'Areas', href: '/real-estate/neighborhoods' },
      { label: 'About', href: '/real-estate/about' },
      { label: 'Contact', href: '/real-estate/contact' },
    ],
  },
  {
    number: '06',
    id: 'interior-design',
    simpleTitle: 'Interior Design Website',
    sampleLabel: 'Interior Design Website Sample',
    name: 'Aura Interiors',
    category: 'Interior Design Website',
    tagline: 'Project portfolio, materials & design process',
    description:
      'Architectural interior studio site featuring completed project portfolios, interactive material swatches, process steps, and consultation.',
    route: '/interior-design',
    phoneDisplay: '+91 98000 00106',
    phoneHref: 'tel:+919800000106',
    whatsappNumber: '919800000106',
    email: 'studio@aurainteriors.in',
    previewImage: '/assets/interior-design/hero.jpg',
    previewAlt: 'Sunlit modern living room interior design',
    palette: {
      bg: '#EFECE6',
      surface: '#E2DDD4',
      accent: '#8C5E46',
      text: '#1D1D1B',
    },
    sectorGroup: 'Real Estate & Living',
    pages: [
      { label: 'Home', href: '/interior-design' },
      { label: 'Projects', href: '/interior-design/projects' },
      { label: 'Services', href: '/interior-design/services' },
      { label: 'Process', href: '/interior-design/process' },
      { label: 'Consult', href: '/interior-design/contact' },
    ],
  },
  {
    number: '07',
    id: 'hotel-resort',
    simpleTitle: 'Hotel & Resort Website',
    sampleLabel: 'Hotel & Resort Website Sample',
    name: 'Aura Retreat',
    category: 'Hotel & Resort Website',
    tagline: 'Suites, experiences & direct stay enquiry',
    description:
      'Resort and hospitality website with suite rate calculator, individual room detail pages, dining overview, and stay booking form.',
    route: '/hotel-resort',
    phoneDisplay: '+91 98000 00107',
    phoneHref: 'tel:+919800000107',
    whatsappNumber: '919800000107',
    email: 'stays@auraretreat.in',
    previewImage: '/assets/hotel-resort/hero.jpg',
    previewAlt: 'Boutique resort pool and courtyard view',
    palette: {
      bg: '#FAF7F0',
      surface: '#1B362D',
      accent: '#B89352',
      text: '#1B362D',
    },
    sectorGroup: 'Food & Hospitality',
    pages: [
      { label: 'Home', href: '/hotel-resort' },
      { label: 'Rooms', href: '/hotel-resort/rooms' },
      { label: 'Experiences', href: '/hotel-resort/experiences' },
      { label: 'Dining', href: '/hotel-resort/dining' },
      { label: 'Reserve', href: '/hotel-resort/contact' },
    ],
  },
  {
    number: '08',
    id: 'coaching',
    simpleTitle: 'Coaching Website',
    sampleLabel: 'Coaching Institute Website Sample',
    name: 'Aura Academy',
    category: 'Coaching Website',
    tagline: 'Courses, faculty, batch finder & admissions',
    description:
      'Coaching institute website featuring a batch finder tool, course syllabus pages, faculty profiles, student stories, and counselling.',
    route: '/coaching',
    phoneDisplay: '+91 98000 00108',
    phoneHref: 'tel:+919800000108',
    whatsappNumber: '919800000108',
    email: 'admissions@auraacademy.in',
    previewImage: '/assets/coaching/hero.jpg',
    previewAlt: 'Modern coaching classroom lecture room',
    palette: {
      bg: '#F8FAFC',
      surface: '#E2E8F0',
      accent: '#D97706',
      text: '#0F2447',
    },
    sectorGroup: 'Education',
    pages: [
      { label: 'Home', href: '/coaching' },
      { label: 'Courses', href: '/coaching/courses' },
      { label: 'Faculty', href: '/coaching/faculty' },
      { label: 'Stories', href: '/coaching/results' },
      { label: 'Admissions', href: '/coaching/admissions' },
      { label: 'Contact', href: '/coaching/contact' },
    ],
  },
  {
    number: '09',
    id: 'car-detailing',
    simpleTitle: 'Car Detailing Website',
    sampleLabel: 'Car Detailing Website Sample',
    name: 'Aura Auto Studio',
    category: 'Car Detailing Website',
    tagline: 'PPF armor, ceramic packages & paint comparison',
    description:
      'Automotive detailing website with before/after gloss slider, vehicle-type package selector, detailing workflow, and bay booking.',
    route: '/car-detailing',
    phoneDisplay: '+91 98000 00109',
    phoneHref: 'tel:+919800000109',
    whatsappNumber: '919800000109',
    email: 'bay@auraautostudio.in',
    previewImage: '/assets/car-detailing/hero.jpg',
    previewAlt: 'Black sports coupe inside car detailing bay',
    palette: {
      bg: '#07080B',
      surface: '#12141B',
      accent: '#E12D39',
      text: '#F1F5F9',
    },
    sectorGroup: 'Fitness & Auto',
    pages: [
      { label: 'Home', href: '/car-detailing' },
      { label: 'Services', href: '/car-detailing/services' },
      { label: 'Packages', href: '/car-detailing/packages' },
      { label: 'Gallery', href: '/car-detailing/gallery' },
      { label: 'Book Bay', href: '/car-detailing/booking' },
    ],
  },
  {
    number: '10',
    id: 'spa',
    simpleTitle: 'Spa Website',
    sampleLabel: 'Spa & Wellness Website Sample',
    name: 'Aura Wellness',
    category: 'Spa Website',
    tagline: 'Therapies, wellness suites & ritual booking',
    description:
      'Tranquil spa & wellness website featuring treatment matching tabs, therapy menus, therapist bios, packages, and session booking.',
    route: '/spa',
    phoneDisplay: '+91 98000 00110',
    phoneHref: 'tel:+919800000110',
    whatsappNumber: '919800000110',
    email: 'sanctuary@aurawellness.in',
    previewImage: '/assets/spa/hero.jpg',
    previewAlt: 'Serene sunlit spa treatment suite',
    palette: {
      bg: '#F3EFE9',
      surface: '#D8DDD1',
      accent: '#9E6B43',
      text: '#243428',
    },
    sectorGroup: 'Health & Beauty',
    pages: [
      { label: 'Home', href: '/spa' },
      { label: 'Treatments', href: '/spa/treatments' },
      { label: 'Therapists', href: '/spa/therapists' },
      { label: 'Packages', href: '/spa/packages' },
      { label: 'Book', href: '/spa/booking' },
    ],
  },
  {
    number: '11',
    id: 'hostel-pg',
    simpleTitle: 'Hostel & PG Website',
    sampleLabel: 'Hostel & PG Website Sample',
    name: 'Aura Living',
    category: 'Hostel & PG Website',
    tagline: 'Room sharing options, meals, Wi-Fi & property visit',
    description:
      'Student & working professional accommodation site with room comparisons, 7-day dining schedule, safety rules, commute times, and visit booking.',
    route: '/hostel-pg',
    phoneDisplay: '+91 98000 00111',
    phoneHref: 'tel:+919800000111',
    whatsappNumber: '919800000111',
    email: 'admissions@auraliving.in',
    previewImage: '/assets/hostel-pg/hero.jpg',
    previewAlt: 'Bright clean student bedroom with study area',
    palette: {
      bg: '#FAF9F6',
      surface: '#EEF5F6',
      accent: '#E36414',
      text: '#0F4C5C',
    },
    sectorGroup: 'Real Estate & Living',
    pages: [
      { label: 'Home', href: '/hostel-pg' },
      { label: 'Rooms', href: '/hostel-pg/rooms' },
      { label: 'Amenities', href: '/hostel-pg/amenities' },
      { label: 'Commute', href: '/hostel-pg/location' },
      { label: 'Book Visit', href: '/hostel-pg/visit' },
    ],
  },
  {
    number: '12',
    id: 'event-planner',
    simpleTitle: 'Event Planner Website',
    sampleLabel: 'Event & Wedding Planner Website Sample',
    name: 'Utsav Events & Weddings',
    category: 'Event Planner Website',
    tagline: 'Weddings, haldi-sangeet decor, corporate galas & date enquiry',
    description:
      'Editorial Indian wedding & event planning website with transparent starting packages, venue-tagged celebration portfolio, planning process, and date availability form.',
    route: '/event-planner',
    phoneDisplay: '+91 98000 00112',
    phoneHref: 'tel:+919800000112',
    whatsappNumber: '919800000112',
    email: 'celebrations@utsavevents.in',
    previewImage: '/assets/event-planner/hero.jpg',
    previewAlt: 'Grand outdoor Indian wedding venue lit with marigold floral arches and fairy lights',
    palette: {
      bg: '#FCF9F4',
      surface: '#F3ECE1',
      accent: '#8C2332',
      text: '#231B17',
    },
    sectorGroup: 'Events & Weddings',
    pages: [
      { label: 'Home', href: '/event-planner' },
      { label: 'Services', href: '/event-planner/services' },
      { label: 'Portfolio', href: '/event-planner/portfolio' },
      { label: 'Packages', href: '/event-planner/packages' },
      { label: 'Contact', href: '/event-planner/contact' },
    ],
  },
];
