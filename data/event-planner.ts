export type PortfolioCategory =
  | 'Heritage Weddings'
  | 'Sangeet & Galas'
  | 'Intimate Tablescapes'
  | 'Corporate';

export interface PaletteSwatch {
  name: string;
  hex: string;
  role: string;
}

export interface ItineraryItem {
  day: string;
  title: string;
  timing: string;
  detail: string;
}

export interface CelebrationMonograph {
  slug: string;
  title: string;
  category: PortfolioCategory;
  venue: string;
  city: string;
  season: string;
  guestCount: string;
  coupleOrHost: string;
  image: string;
  imageAlt: string;
  scope: string;
  editorialLead: string;
  floralSpec: string;
  lightingSpec: string;
  investmentRange: string;
  designPalette: PaletteSwatch[];
  itinerary: ItineraryItem[];
  deliverables: string[];
}

export interface BudgetAddon {
  id: string;
  label: string;
  detail: string;
  minLakhs: number;
  maxLakhs: number;
}

export interface EstimatorScope {
  id: string;
  label: string;
  shortLabel: string;
  guestRange: string;
  duration: string;
  baseMinLakhs: number;
  baseMaxLakhs: number;
  summary: string;
  floralSpec: string;
  lightingSpec: string;
  hospitalityNote: string;
  deliverables: string[];
}

export interface ServiceDiscipline {
  number: string;
  title: string;
  subtitle: string;
  startingBudget: string;
  guestBand: string;
  image: string;
  imageAlt: string;
  description: string;
  deliverables: string[];
}

export interface InvestmentTier {
  id: string;
  name: string;
  tagline: string;
  startingFigure: string;
  guestBand: string;
  duration: string;
  featured?: boolean;
  highlights: string[];
}

export interface TeamDirector {
  name: string;
  role: string;
  focus: string;
  bio: string;
}

export interface HostNote {
  quote: string;
  author: string;
  celebration: string;
  venue: string;
}

export interface StudioFaq {
  question: string;
  answer: string;
}

export const ZAROKAAR_BRAND = {
  name: 'Velvet Marigold',
  shortName: 'VELVET MARIGOLD',
  monogram: 'VM',
  tagline: 'Bespoke Weddings & Heritage Productions, Ahmedabad',
  seasonDocket: 'WINTER–SPRING 2026–27 · 14 COMMISSIONS PER YEAR',
  address: 'CG Road Heritage House, Ahmedabad, Gujarat 380009',
  phoneDisplay: '+91 98000 00112',
  phoneHref: 'tel:+919800000112',
  whatsappNumber: '919800000112',
  email: 'dates@velvetmarigold.sample.in',
  studioHours: 'Tue – Sun · 11:00 AM – 7:30 PM (By Private Appointment)',
  copyrightYear: '2026',
} as const;

export const PROVENANCE_LEDGER = [
  {
    figure: '14',
    label: 'Commissions Per Year',
    detail: 'Strict seasonal cap ensuring senior directors remain on-site.',
  },
  {
    figure: '100%',
    label: 'In-House Floristry & Carpentry',
    detail: 'Custom arches, cane-work, and cold-chain botanicals built in Bhopal.',
  },
  {
    figure: '42',
    label: 'Heritage Venues Mapped',
    detail: 'Bhopal lakefront palaces, Maheshwar forts, Indore, and Udaipur.',
  },
  {
    figure: '72 hr',
    label: 'Continuous Show-Calling',
    detail: 'Dedicated logistics desk from airport tarmac to midnight pheras.',
  },
] as const;

export const TEAM_DIRECTORS: TeamDirector[] = [
  {
    name: 'Rudrakshi Scindia-Joshi',
    role: 'Creative Director',
    focus: 'Spatial Architecture & Ceremonial Styling',
    bio: 'Trained in conservation architecture, Rudrakshi approaches every heritage lawn and courtyard through sightlines, proportion, and heirloom textiles rather than temporary props.',
  },
  {
    name: 'Kabir Sabharwal',
    role: 'Production & Floristry Head',
    focus: 'Structural Mandaps, Botanicals & Concert Lighting',
    bio: 'Leads Zarokaar’s 18,000 sq ft Shamla Hills carpentry workshop and cold-chain floral atelier, orchestrating structural steel rigs, truss-free mandaps, and theatrical dusk lighting.',
  },
  {
    name: 'Ananya Purohit',
    role: 'Hospitality Logistics Lead',
    focus: 'Guest Concierge, Fleet & Multi-Day Run-of-Show',
    bio: 'Commands 400-guest hotel rooming matrices, charter transfers, shadow-protocol for elders, and precision show-calling across three-day destination itineraries.',
  },
];

export const CELEBRATION_MONOGRAPHS: CelebrationMonograph[] = [
  {
    slug: 'jehan-numa-verandah-pheras',
    title: 'The Courtyard Colonnade Pheras',
    category: 'Heritage Weddings',
    venue: 'Deccan Courtyard Palace',
    city: 'Bhopal',
    season: 'November 2025',
    guestCount: '340 Guests',
    coupleOrHost: 'Devika & Raghavendra Singh',
    image: '/assets/event-planner/mandap.jpg',
    imageAlt:
      'Architectural sandstone and brass wedding mandap framed with ivory jasmine and deep crimson roses under twilight lamps at a heritage Bhopal courtyard',
    scope: '3-day palace buyout, carved teak mandap, floral canopy, and full guest hospitality',
    editorialLead:
      'Designed around the 19th-century colonial colonnades of Deccan Courtyard Palace, this twilight ceremony eschewed loud drapery for hand-fluted timber columns, brass urlis, and 18,000 stems of mogra and heirloom burgundy roses.',
    floralSpec: 'Madurai mogra strands, Bangalore deep-crimson roses, olive foliage, and hand-strung rajnigandha garlands',
    lightingSpec: '2700K warm architectural pin-spotting, 420 beeswax pillar candles, and zero-glare camera-balanced mandap wash',
    investmentRange: '₹42L – ₹48L',
    designPalette: [
      { name: 'Royal Burgundy', hex: '#220C10', role: 'Evening velvet accents & menu folios' },
      { name: 'Silk Ivory', hex: '#FBF7F0', role: 'Chanderi drapes & ceremonial seating' },
      { name: 'Antique Zari', hex: '#D4A84F', role: 'Hammered brass urlis & mandap finials' },
      { name: 'Deep Sindoor', hex: '#7A2032', role: 'Heirloom rose garlands & wax seals' },
    ],
    itinerary: [
      {
        day: 'Day 01 · Dusk',
        title: 'Bhopali Courtyard Welcome & Qawwali',
        timing: '6:30 PM – 11:00 PM',
        detail: 'Low velvet diwan seating under neem canopies with hand-poured attar stations and acoustic soundscaping.',
      },
      {
        day: 'Day 02 · Morning',
        title: 'Terracotta & Marigold Haldi Verandah',
        timing: '10:30 AM – 2:30 PM',
        detail: 'Sunlit shaded linen pergolas, earthen matka installations, and chilled kokum service for 260 guests.',
      },
      {
        day: 'Day 02 · Twilight',
        title: 'Candlelit Courtyard Varmala & Pheras',
        timing: '6:15 PM – 11:45 PM',
        detail: 'Architectural 22-foot teak mandap framed by live shehnai and choreographed brass-lamp lighting cues.',
      },
    ],
    deliverables: [
      'Custom 22-foot hand-fluted timber and brass mandap built in-house',
      'Cold-chain floral architecture across 4 palace lawns and 100 guest rooms',
      'Dedicated 14-member hospitality desk managing airport fleet and elder concierge',
      'Complete acoustic engineering and minute-by-minute show-calling ledger',
    ],
  },
  {
    slug: 'upper-lake-velvet-sangeet',
    title: 'Twilight Pavilion Sangeet Gala',
    category: 'Sangeet & Galas',
    venue: 'Kaveri Lakefront Pavilion',
    city: 'Bhopal',
    season: 'December 2025',
    guestCount: '460 Guests',
    coupleOrHost: 'Arundhati & Siddharth Bhargava',
    image: '/assets/event-planner/sangeet.jpg',
    imageAlt:
      'Dramatic evening Sangeet stage with arched gold light frames, mirror runway, and warm chandelier haze overlooking Upper Lake',
    scope: 'Concert-grade Sangeet stage, mirror-walkway bar lounge, artist tech-rider, and choreography show-call',
    editorialLead:
      'Conceived as an intimate chamber-concert pavilion overlooking Upper Lake, the evening layered sculpted brass arches, a 60-foot reflective runway, and theatrical haze lighting that shifted seamlessly from family performances to a midnight Sufi set.',
    floralSpec: 'Suspended burgundy amaranthus clouds, black-baccara roses, and sculptural dried palm clusters',
    lightingSpec: 'DMX-programmed warm tungsten beams, pixel-mapped brass arches, and acoustic line-array sound',
    investmentRange: '₹28L – ₹34L',
    designPalette: [
      { name: 'Velvet Wine', hex: '#321319', role: 'Stage backdrop & cocktail lounge upholstery' },
      { name: 'Burnished Brass', hex: '#D4A84F', role: 'Geometric light arches & bar facade' },
      { name: 'Smoked Mirror', hex: '#1F1315', role: '60-foot performance runway & table tops' },
      { name: 'Warm Ivory', hex: '#FAF3E8', role: 'Lounge linen & illuminated signage' },
    ],
    itinerary: [
      {
        day: 'Evening · Act I',
        title: 'Lakeside Aperitif & Mixology Pavilion',
        timing: '7:00 PM – 8:30 PM',
        detail: 'Three-sided brass cocktail island with curated botanical infusions and acoustic cello trio.',
      },
      {
        day: 'Evening · Act II',
        title: 'Choreographed Family Sangeet Showcase',
        timing: '8:30 PM – 10:15 PM',
        detail: 'Time-coded lighting and LED-free scenic arches framing 11 rehearsed family performances.',
      },
      {
        day: 'Evening · Act III',
        title: 'Live Sufi Ensemble & Midnight After-Party',
        timing: '10:30 PM – 1:30 AM',
        detail: 'Seamless stage turnaround in 12 minutes with concert-grade acoustics and late-night chaat counter.',
      },
    ],
    deliverables: [
      '48-foot curved theatrical proscenium with concealed truss architecture',
      'Full artist hospitality, soundcheck management, and DMX lighting programming',
      'Bespoke 360-degree brass bar pavilion with custom glassware styling',
      'Private green rooms and backstage cue-calling for 11 family acts',
    ],
  },
  {
    slug: 'shamla-hills-autumn-banquet',
    title: 'Candlelit Chanderi Reception Banquet',
    category: 'Intimate Tablescapes',
    venue: 'Neelkanth Heritage Lawn',
    city: 'Bhopal',
    season: 'January 2026',
    guestCount: '130 Guests',
    coupleOrHost: 'Meera & Aditya Vardhan',
    image: '/assets/event-planner/table-styling.jpg',
    imageAlt:
      'Long banquet dining table styled with silk ivory linens, tapered beeswax candles, gold flatware, and low crimson floral runners',
    scope: 'Sit-down 5-course silver-service banquet, heirloom tablescape design, and custom print stationery',
    editorialLead:
      'For an intimate 130-guest reception, we replaced buffet lines with three continuous 70-foot banquet tables dressed in handloom Chanderi runners, cut-crystal stemware, and low floral troughs designed to preserve effortless conversation across the table.',
    floralSpec: 'Low-profile English garden roses, ranunculus, burgundy dahlias, and pomegranates in antique brass bowls',
    lightingSpec: 'Overhead festoon micro-bulbs dimmed to 30% paired with 320 tall ivory taper candles',
    investmentRange: '₹14L – ₹18L',
    designPalette: [
      { name: 'Chanderi Ivory', hex: '#FBF7F0', role: 'Handloom table runners & linen napkins' },
      { name: 'Plum Umber', hex: '#5E4A4E', role: 'Letterpress menu typography & place cards' },
      { name: 'Crimson Wine', hex: '#7A2032', role: 'Floral troughs & wax-sealed keepsakes' },
      { name: 'Zari Gold', hex: '#D4A84F', role: 'Brushed brass flatware & taper holders' },
    ],
    itinerary: [
      {
        day: 'Evening · 6:45 PM',
        title: 'Verandah Champagne & Strings Reception',
        timing: '6:45 PM – 8:00 PM',
        detail: 'Sunset welcome overlooking Upper Lake with live santoor and harp duet.',
      },
      {
        day: 'Evening · 8:00 PM',
        title: 'Five-Course Plated Heritage Banquet',
        timing: '8:00 PM – 10:30 PM',
        detail: 'Synchronized white-glove course service coordinated between culinary brigades and table captains.',
      },
      {
        day: 'Evening · 10:30 PM',
        title: 'Toasts & Courtyard Dessert Salon',
        timing: '10:30 PM – 12:00 AM',
        detail: 'Intimate speeches under warm pin-spots followed by artisanal saffron mithai and single-estate coffee.',
      },
    ],
    deliverables: [
      '210 linear feet of bespoke Chanderi and raw-silk banquet tablescaping',
      'Custom cotton-rag letterpress menus, seating charts, and wax-sealed place cards',
      'Choreographed culinary pacing for 130 plated guests',
      'Live acoustic sound balance engineered for open-air heritage lawns',
    ],
  },
  {
    slug: 'central-india-founders-conclave',
    title: 'Central India Founders & Leadership Gala',
    category: 'Corporate',
    venue: 'Courtyard Ballroom & Lawn',
    city: 'Bhopal',
    season: 'February 2026',
    guestCount: '280 Guests',
    coupleOrHost: 'Vindhya Infrastructure & Industrial Forum',
    image: '/assets/event-planner/corporate.jpg',
    imageAlt:
      'Refined black-tie corporate gala ballroom with architectural amber uplighting, clean presentation stage, and formal round dining tables',
    scope: 'Executive keynote production, black-tie awards banquet, VIP protocol, and bilingual broadcast feed',
    editorialLead:
      'Designed for 280 industrialists, policy leaders, and board members, this black-tie annual conclave rejected generic vinyl backdrops in favour of architectural timber slats, warm amber uplighting, and broadcast-grade audio.',
    floralSpec: 'Architectural white phalaenopsis orchids, dark monstera foliage, and minimalist brass vessels',
    lightingSpec: 'Broadcast-balanced 3200K stage wash, warm architectural wall-grazing, and cue-synced award stingers',
    investmentRange: '₹19L – ₹24L',
    designPalette: [
      { name: 'Deep Burgundy', hex: '#220C10', role: 'Stage fascia & VIP lounge accents' },
      { name: 'Warm Parchment', hex: '#F2EAE0', role: 'Formal dining linens & dossier folders' },
      { name: 'Matte Brass', hex: '#D4A84F', role: 'Podium inlays & award monoliths' },
      { name: 'Burgundy Ink', hex: '#1F1315', role: 'Signage typography & wayfinding' },
    ],
    itinerary: [
      {
        day: 'Afternoon · 4:00 PM',
        title: 'Executive Registration & Private Board Lounge',
        timing: '4:00 PM – 5:30 PM',
        detail: 'Zero-queue QR badge desk, valet choreography, and closed-door speaker briefing suite.',
      },
      {
        day: 'Evening · 5:30 PM',
        title: 'Keynote Address & Heritage Leadership Awards',
        timing: '5:30 PM – 8:00 PM',
        detail: 'Seamless dual-screen presentation control, teleprompter ops, and live camera switching.',
      },
      {
        day: 'Evening · 8:15 PM',
        title: 'Formal Black-Tie Gala Dinner',
        timing: '8:15 PM – 11:00 PM',
        detail: 'Curated seated dinner with chamber jazz quartet and VIP departure protocol.',
      },
    ],
    deliverables: [
      'Architectural timber-and-brass keynote stage with dual-screen projection',
      'Redundant broadcast audio, teleprompter, and live photography press desk',
      'VIP protocol, security liaison, and executive fleet staging',
      'Custom-printed delegate dossiers and formal banquet styling for 280 guests',
    ],
  },
];

export const BUDGET_ADDONS: BudgetAddon[] = [
  {
    id: 'mandap-architecture',
    label: 'Custom Carved Heritage Mandap',
    detail: '22-ft in-house timber & brass structure with cold-chain floral canopy',
    minLakhs: 6,
    maxLakhs: 9,
  },
  {
    id: 'sangeet-concert',
    label: 'Concert-Grade Sangeet Stage & DMX Lighting',
    detail: 'Line-array acoustics, scenic arches, and live artist technical production',
    minLakhs: 7,
    maxLakhs: 11,
  },
  {
    id: 'hospitality-fleet',
    label: 'Full Guest Hospitality Desk & Fleet Logistics',
    detail: 'Airport transfers, hotel rooming matrix, welcome hampers, and elder concierge',
    minLakhs: 4,
    maxLakhs: 7,
  },
  {
    id: 'tablescape-stationery',
    label: 'Heirloom Chanderi Tablescaping & Print Suite',
    detail: 'Handloom linens, beeswax tapers, and cotton-rag letterpress menus',
    minLakhs: 3,
    maxLakhs: 5,
  },
];

export const ESTIMATOR_SCOPES: EstimatorScope[] = [
  {
    id: 'intimate-heritage',
    label: 'Intimate Heritage 80–150 Guests',
    shortLabel: 'Intimate Heritage',
    guestRange: '80 – 150 Guests',
    duration: '1 – 2 Days · 2 Ceremonies',
    baseMinLakhs: 14,
    baseMaxLakhs: 22,
    summary:
      'Tailored for boutique courtyard weddings, sunlit Haldi verandahs, and candlelit plated receptions where every textile and floral stem is viewed up close.',
    floralSpec: 'Seasonal botanicals, heirloom roses, and hand-strung mogra canopies',
    lightingSpec: 'Warm 2700K pin-spotting, architectural uplights, and candlelit tablescapes',
    hospitalityNote: 'Dedicated 6-member on-ground styling & show-calling crew',
    deliverables: [
      'Complete 3D spatial moodboard & material swatch box',
      'Bespoke ceremony pavilion & intimate banquet tablescaping',
      'In-house floral styling, candle choreography, and acoustic setup',
      'On-site direction by Creative Director & Production Head',
    ],
  },
  {
    id: 'royal-multi-day',
    label: 'Royal Multi-Day Wedding 200–450 Guests',
    shortLabel: 'Royal Multi-Day',
    guestRange: '200 – 450 Guests',
    duration: '2 – 3 Days · 4–5 Celebrations',
    baseMinLakhs: 34,
    baseMaxLakhs: 52,
    summary:
      'Our signature Shamla Hills production for heritage palace buyouts across Bhopal, Indore, and Maheshwar—uniting architectural mandaps, Sangeet production, and full guest hospitality.',
    floralSpec: 'Cold-chain exotic & heirloom Indian florals across all venues and suites',
    lightingSpec: 'Multi-venue theatrical wash, DMX Sangeet rig, and twilight courtyard lamps',
    hospitalityNote: '16-member production, hospitality desk & shadow-concierge team',
    deliverables: [
      'End-to-end scenic architecture for Welcome, Haldi, Sangeet, and Pheras',
      'Custom in-house carpentry, Chanderi drapery, and brass decor fabrication',
      'Full hotel rooming matrix, airport fleet dispatch, and RSVP concierge',
      'Live show-calling, artist management, and vendor orchestration',
    ],
  },
  {
    id: 'grand-palace',
    label: 'Grand Palace Production 500+ Guests',
    shortLabel: 'Grand Palace 500+',
    guestRange: '500 – 900+ Guests',
    duration: '3 – 4 Days · Full Destination Takeover',
    baseMinLakhs: 65,
    baseMaxLakhs: 98,
    summary:
      'Large-scale architectural wedding productions for flagship palace estates and destination buyouts requiring multi-zone scenic builds, celebrity artist riders, and command-centre logistics.',
    floralSpec: 'Full-estate botanical installations with dedicated refrigerated floral vans',
    lightingSpec: 'Concert-scale DMX lighting grids, palace facade illumination, and broadcast audio',
    hospitalityNote: '30+ member command team led by all 3 Zarokaar Directors',
    deliverables: [
      'Multi-zone architectural scenic structures across 5+ celebration venues',
      'National/international artist production, tech riders, and green rooms',
      'Multi-hotel hospitality desks, charter transfers, and VIP security liaison',
      'Bespoke guest gifting atelier, welcome editions, and 72-hour run-of-show',
    ],
  },
  {
    id: 'executive-corporate',
    label: 'Executive Corporate Gala',
    shortLabel: 'Executive Gala',
    guestRange: '120 – 400 Guests',
    duration: '1 – 2 Days · Conclave & Awards',
    baseMinLakhs: 16,
    baseMaxLakhs: 28,
    summary:
      'Architectural keynote stages, black-tie awards banquets, and leadership summits crafted with ceremonial restraint, broadcast-grade AV, and crisp VIP protocol.',
    floralSpec: 'Minimalist architectural orchids, sculptural foliage, and brass vessels',
    lightingSpec: 'Broadcast-balanced 3200K stage wash and architectural ballroom grazing',
    hospitalityNote: '10-member protocol, AV show-calling & delegate registration crew',
    deliverables: [
      'Custom timber-and-brass keynote stage with zero vinyl clutter',
      'Redundant broadcast audio, teleprompter, and presentation control',
      'Zero-queue executive registration, VIP lounge, and fleet choreography',
      'Formal black-tie banquet styling and live entertainment curation',
    ],
  },
];

export const SERVICE_DISCIPLINES: ServiceDiscipline[] = [
  {
    number: '01',
    title: 'Architectural Mandaps & Ceremonial Scenography',
    subtitle: 'In-House Timber, Cane & Brass Fabrication',
    startingBudget: 'From ₹12L',
    guestBand: '100 – 800 Guests',
    image: '/assets/event-planner/mandap.jpg',
    imageAlt: 'Carved timber and brass wedding mandap with warm candlelit floral canopy',
    description:
      'Every mandap is drafted to the proportions of its host palace or lakefront lawn. Our Shamla Hills carpentry atelier builds custom fluted columns, jali screens, and hammered-brass structures from scratch.',
    deliverables: [
      'CAD sightline elevations and scaled 3D lighting renders',
      'Structural steel-reinforced timber and brass pavilions',
      'Camera-calibrated warm twilight illumination',
    ],
  },
  {
    number: '02',
    title: 'Sangeet Concert & Evening Gala Production',
    subtitle: 'Theatrical Stages, Acoustics & Artist Riders',
    startingBudget: 'From ₹15L',
    guestBand: '200 – 900 Guests',
    image: '/assets/event-planner/sangeet.jpg',
    imageAlt: 'Evening Sangeet gala stage with arched gold light structures and runway',
    description:
      'We design Sangeet nights like intimate European chamber concerts—hiding industrial trusswork behind sculptural arches, calibrating line-array sound for open-air lawns, and cue-calling every family act.',
    deliverables: [
      'Custom proscenium arches and reflective performance runways',
      'DMX time-coded lighting and concert acoustic engineering',
      'Backstage artist management and family rehearsal cue sheets',
    ],
  },
  {
    number: '03',
    title: 'Couture Floristry & Heirloom Tablescaping',
    subtitle: 'Cold-Chain Botanicals & Chanderi Textiles',
    startingBudget: 'From ₹8L',
    guestBand: '80 – 450 Guests',
    image: '/assets/event-planner/table-styling.jpg',
    imageAlt: 'Silk ivory banquet table styled with beeswax candles and low crimson floral runners',
    description:
      'From handloom Maheshwari and Chanderi table linens to refrigerated shipments of Bangalore roses and Madurai mogra, our floral studio styles intimate banquets meant to be experienced at arm’s length.',
    deliverables: [
      'Custom dyed handloom table linens and raw-silk drapery',
      'Refrigerated floral sourcing and on-site master florists',
      'Bespoke letterpress stationery, wax seals, and glassware curation',
    ],
  },
  {
    number: '04',
    title: 'Multi-Day Hospitality & Guest Logistics',
    subtitle: 'Hotel Rooming, Airport Fleet & Shadow Concierge',
    startingBudget: 'From ₹6L',
    guestBand: '100 – 800 Guests',
    image: '/assets/event-planner/hero.jpg',
    imageAlt: 'Twilight heritage palace courtyard prepared for multi-day wedding guest hospitality',
    description:
      'True luxury is felt by a guest who never has to ask where their car or room key is. Ananya Purohit’s hospitality desk manages RSVP matrices, welcome editions, fleet dispatch, and elder care around the clock.',
    deliverables: [
      'Dedicated WhatsApp RSVP desk and digital guest itinerary cards',
      'Airport tarmac reception, luggage tagging, and 24/7 fleet dispatch',
      'Curated room hampers and dedicated senior-guest shadows',
    ],
  },
  {
    number: '05',
    title: 'Executive Corporate Galas & Leadership Summits',
    subtitle: 'Board-Level Production & VIP Protocol',
    startingBudget: 'From ₹16L',
    guestBand: '120 – 400 Guests',
    image: '/assets/event-planner/corporate.jpg',
    imageAlt: 'Formal black-tie corporate gala ballroom with architectural amber lighting',
    description:
      'For industrial forums, milestone anniversaries, and C-suite summits, we replace generic conference booths with architectural timber stages, broadcast-grade AV, and white-glove black-tie dining.',
    deliverables: [
      'Architectural keynote staging and dual-screen broadcast control',
      'VIP protocol, security coordination, and speaker green rooms',
      'Formal plated gala dining and curated chamber entertainment',
    ],
  },
  {
    number: '06',
    title: 'Destination Buyouts Across MP & Rajasthan',
    subtitle: 'Bhopal, Maheshwar, Indore, Pachmarhi & Udaipur',
    startingBudget: 'From ₹38L',
    guestBand: '150 – 600 Guests',
    image: '/assets/event-planner/team.jpg',
    imageAlt: 'Zarokaar Celebrations creative and production directors reviewing architectural plans',
    description:
      'We conduct full venue technical recces, power-load audits, and heritage conservation clearances across Central India and Rajasthan, transporting our Bhopal workshop crew directly to your chosen estate.',
    deliverables: [
      'Venue shortlisting, contract negotiation, and technical site recces',
      'Silent acoustic generator grids and heritage-safe structural rigging',
      'Unified single-ledger budgeting across all local and travelling vendors',
    ],
  },
];

export const INVESTMENT_TIERS: InvestmentTier[] = [
  {
    id: 'atelier-intimate',
    name: 'Intimate Heritage Monograph',
    tagline: 'Boutique courtyard weddings & plated evening receptions',
    startingFigure: '₹14L – ₹22L',
    guestBand: '80 – 150 Guests',
    duration: '1 – 2 Days',
    highlights: [
      'Full spatial design & physical material swatch box',
      'Custom ceremony pavilion & heirloom Chanderi banquet tablescapes',
      'Cold-chain floristry & 2700K candlelit lighting design',
      'On-ground direction by Creative Director & Production Head',
    ],
  },
  {
    id: 'royal-commission',
    name: 'Royal Multi-Day Commission',
    tagline: 'Complete 3-day palace wedding design, production & hospitality',
    startingFigure: '₹34L – ₹52L',
    guestBand: '200 – 450 Guests',
    duration: '2 – 3 Days',
    featured: true,
    highlights: [
      '4–5 bespoke celebration environments (Welcome, Haldi, Sangeet, Pheras)',
      'In-house carved mandap & concert-grade Sangeet stage production',
      '16-member guest hospitality desk, airport fleet & RSVP concierge',
      'Full vendor orchestration, show-calling & single-ledger transparency',
    ],
  },
  {
    id: 'grand-estate',
    name: 'Grand Palace Takeover',
    tagline: 'Flagship destination buyouts & executive multi-day productions',
    startingFigure: '₹65L+',
    guestBand: '500+ Guests',
    duration: '3 – 4 Days',
    highlights: [
      'Multi-zone architectural builds across palace lawns & courtyards',
      'National artist technical production & palace facade illumination',
      '30+ member command team led on-site by all 3 Zarokaar Directors',
      'Bespoke gifting atelier, charter coordination & VIP protocol',
    ],
  },
];

export const HOST_NOTES: HostNote[] = [
  {
    quote:
      'Rudrakshi and Kabir understood the palace’s colonial arches instinctively. Nothing looked rented or loud—our guests still speak about walking into a courtyard lit solely by brass lamps and jasmine.',
    author: 'Rajeshwari & Mahendra Singh',
    celebration: '3-Day Heritage Wedding · 340 Guests',
    venue: 'Deccan Courtyard Palace, Bhopal',
  },
  {
    quote:
      'Ananya’s hospitality desk handled 420 guests arriving on 19 flights without a single missed transfer. My parents were able to sit through every ceremony without once checking their phones.',
    author: 'Dr. Shashank & Kavita Bhargava',
    celebration: 'Lakefront Sangeet & Wedding · 460 Guests',
    venue: 'Kaveri Lakefront Pavilion, Bhopal',
  },
  {
    quote:
      'Our annual founders conclave finally felt like an international leadership forum. Zero clutter, razor-sharp show-calling, and a black-tie dinner that ran to the minute.',
    author: 'Vikramjit Malviya, Managing Director',
    celebration: 'Executive Founders Gala · 280 Guests',
    venue: 'Shamla Hills, Bhopal',
  },
];

export const STUDIO_FAQS: StudioFaq[] = [
  {
    question: 'Why does Zarokaar accept only 14 commissions per year?',
    answer:
      'Every celebration we undertake is drafted, fabricated, and show-called directly by our three senior directors—Rudrakshi Scindia-Joshi, Kabir Sabharwal, and Ananya Purohit. Capping our calendar ensures we never hand your wedding over to junior coordinators or recycle designs.',
  },
  {
    question: 'How far in advance should families reserve dates for the Winter–Spring season?',
    answer:
      'For November–February heritage dates in Bhopal, Indore, and Maheshwar, we recommend initiating a private consultation 6 to 10 months prior. Intimate receptions and executive corporate galas can be commissioned 8 to 12 weeks ahead, subject to studio availability.',
  },
  {
    question: 'Are floristry, carpentry, and lighting handled in-house?',
    answer:
      'Yes. Our 18,000 sq ft Shamla Hills workshop houses our own structural carpenters, painters, drapery tailors, and cold-chain floristry team. For concert-grade audio and DMX lighting, we partner exclusively with vetted technical directors under Kabir’s supervision.',
  },
  {
    question: 'Do you produce destination weddings outside Bhopal?',
    answer:
      'Regularly. While our atelier is anchored in Shamla Hills, Bhopal, we travel with our core production crew across Indore, Maheshwar, Pachmarhi, Orchha, Udaipur, and Jaipur.',
  },
];

export const PORTFOLIO_CATEGORIES: Array<'All' | PortfolioCategory> = [
  'All',
  'Heritage Weddings',
  'Sangeet & Galas',
  'Intimate Tablescapes',
  'Corporate',
];
