export type EventCategory =
  | 'Haldi & Mehendi'
  | 'Sangeet & Cocktail'
  | 'Wedding Mandap'
  | 'Destination'
  | 'Corporate Gala'
  | 'Milestone';

export interface EventService {
  slug: string;
  title: string;
  category: EventCategory;
  startingPriceInr: number;
  guestRange: string;
  summary: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export interface EventPackage {
  id: string;
  name: string;
  tier: string;
  startingPriceInr: number;
  idealFor: string;
  highlights: string[];
  popular?: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Weddings' | 'Sangeet & Haldi' | 'Corporate' | 'Intimate & Dining';
  venue: string;
  city: string;
  guestCount: string;
  scope: string;
  image: string;
  imageAlt: string;
}

export interface EventTestimonial {
  name: string;
  eventType: string;
  venue: string;
  quote: string;
}

export interface EventFaq {
  question: string;
  answer: string;
}

export const EVENT_PLANNER_DATA = {
  brand: 'Utsav Events & Weddings',
  shortBrand: 'Utsav Events',
  tagline: 'Bespoke Indian Weddings, Decor & Corporate Galas',
  locality: 'Arera Colony, Bhopal',
  serviceArea: 'Bhopal, Indore, Udaipur & Destination Weddings across MP',
  address: 'E-4/72, Arera Colony, Near 10 Number Market, Bhopal, MP 462016',
  phoneDisplay: '+91 98000 00112',
  phoneHref: 'tel:+919800000112',
  whatsappNumber: '919800000112',
  email: 'celebrate@utsaveventsbhopal.in',
  hours: 'Studio Consultations: Mon – Sun, 10:30 AM – 8:00 PM (By Appointment)',
  mapsQuery: 'Arera Colony 10 Number Market Bhopal Madhya Pradesh',

  trustMetrics: [
    { value: '4.9 ★', label: 'Google Rating (310+ Reviews)' },
    { value: '350+', label: 'Weddings & Galas Delivered' },
    { value: '100%', label: 'In-House Floral & Production' },
    { value: '14 Cities', label: 'Bhopal, Indore, Udaipur & MP' },
  ],

  services: [
    {
      slug: 'haldi-mehendi-decor',
      title: 'Haldi & Mehendi Marigold Styling',
      category: 'Haldi & Mehendi',
      startingPriceInr: 85000,
      guestRange: '80 – 250 Guests',
      summary:
        'Sunlit marigold canopies, brass urli backdrops, cane lounge seating, folk-artist staging, and custom phoolon-ki-chadar walkways.',
      deliverables: [
        'Fresh marigold & mogra floral stage with brass accents',
        'Printed cushion baithak & shaded daytime canopy',
        'Custom welcome signage, bangle bar & photo corner',
        'Dhol, folk music & acoustic sound setup',
      ],
      image: '/assets/event-planner/table-styling.jpg',
      imageAlt: 'Warm sunlit floral table styling and brass decor accents',
    },
    {
      slug: 'sangeet-cocktail-production',
      title: 'Sangeet & Cocktail Production',
      category: 'Sangeet & Cocktail',
      startingPriceInr: 185000,
      guestRange: '150 – 500 Guests',
      summary:
        'Concert-grade LED trussing, kinetic warm lighting, custom dancefloor vinyls, cocktail bar facade, and seamless artist choreography cues.',
      deliverables: [
        '3D-designed stage facade with warm architectural lighting',
        'Concert line-array audio, DJ console & wireless mics',
        'Bespoke lounge pods, bar counter styling & cold pyro',
        'Dedicated show-caller & family performance coordination',
      ],
      image: '/assets/event-planner/sangeet.jpg',
      imageAlt: 'Illuminated Indian sangeet and cocktail evening stage production',
    },
    {
      slug: 'complete-wedding-mandap',
      title: 'Complete Wedding Mandap & Reception',
      category: 'Wedding Mandap',
      startingPriceInr: 275000,
      guestRange: '250 – 800 Guests',
      summary:
        'Architectural four-pillar carved mandaps, fresh rose and tuberose floral ceilings, varmala staging, and candlelit reception dining.',
      deliverables: [
        'Custom architectural mandap with fresh flower ceiling',
        'Grand baraat entrance tunnel & varmala hydraulic/floral stage',
        'Curated VIP family dining tablescape with linen & florals',
        'Full on-ground decor production & midnight teardown crew',
      ],
      image: '/assets/event-planner/mandap.jpg',
      imageAlt: 'Grand carved floral Indian wedding mandap with warm lighting',
    },
    {
      slug: 'destination-wedding-management',
      title: 'Destination Wedding Planning & Hospitality',
      category: 'Destination',
      startingPriceInr: 450000,
      guestRange: '120 – 400 Guests',
      summary:
        'End-to-end palace and resort wedding management across Bhopal, Pachmarhi, Indore, Maheshwar, and Udaipur — from RSVPs to airport transfers.',
      deliverables: [
        'Venue scouting, room-block negotiation & hospitality desk',
        'Airport/station fleet logistics & custom room hampers',
        'All-function decor design (Haldi, Sangeet, Pheras, Reception)',
        'Dedicated 8-member shadow team for bride, groom & elders',
      ],
      image: '/assets/event-planner/hero.jpg',
      imageAlt: 'Luxury Indian destination wedding venue draped in florals and gold lights',
    },
    {
      slug: 'corporate-galas-conferences',
      title: 'Corporate Galas, Summits & Product Launches',
      category: 'Corporate Gala',
      startingPriceInr: 160000,
      guestRange: '100 – 600 Guests',
      summary:
        'Brand-aligned stage fabrication, wide-format LED walls, registration desks, executive dining, and crisp run-of-show management.',
      deliverables: [
        'Custom branded stage backdrop, podium & 4K LED screen',
        'VIP registration lounge, badge desk & sponsor zones',
        'Gala dinner ambient lighting & live acoustic band',
        'Minute-by-minute technical rehearsal & AV production',
      ],
      image: '/assets/event-planner/corporate.jpg',
      imageAlt: 'Refined corporate gala dinner and conference stage setup',
    },
    {
      slug: 'milestone-birthdays-anniversaries',
      title: 'Milestone Birthdays & Silver Anniversaries',
      category: 'Milestone',
      startingPriceInr: 65000,
      guestRange: '40 – 180 Guests',
      summary:
        'Intimate lawn or ballroom celebrations with curated candlelit tablescapes, custom floral arches, live acoustic ensembles, and family memory walls.',
      deliverables: [
        'Themed floral arch & personalized monogram backdrop',
        'Curated seated dinner tablescapes with taper candles',
        'Live singer / instrumental trio & photography coordination',
        'Seamless venue setup 4 hours prior to guest arrival',
      ],
      image: '/assets/event-planner/team.jpg',
      imageAlt: 'Utsav Events planning team reviewing event floor plans and floral swatches',
    },
  ] as EventService[],

  packages: [
    {
      id: 'intimate-celebration',
      name: 'Intimate Celebration & Decor',
      tier: 'Single Function',
      startingPriceInr: 85000,
      idealFor: 'Haldi, Mehendi, Engagements, or 50th Anniversaries (up to 150 guests)',
      highlights: [
        'Bespoke floral backdrop & entrance styling',
        'Seated dining table accents & ambient fairy lighting',
        'On-site decor supervisor from setup to wrap',
        '3D moodboard & floral color palette sign-off',
      ],
    },
    {
      id: 'signature-wedding',
      name: 'Signature 2-Day Wedding Production',
      tier: 'Most Chosen',
      startingPriceInr: 485000,
      idealFor: 'Complete Haldi, Sangeet, Pheras Mandap & Reception (250–500 guests)',
      popular: true,
      highlights: [
        'Custom architectural mandap + Sangeet LED stage production',
        'In-house fresh flower styling (roses, mogra, rajnigandha)',
        'Hospitality & vendor coordination across all 4 functions',
        'Dedicated bride/groom shadow coordinators + show-caller',
      ],
    },
    {
      id: 'destination-turnkey',
      name: 'Destination Palace Turnkey',
      tier: 'Full-Service Planning',
      startingPriceInr: 950000,
      idealFor: '3-Day Resort / Heritage Weddings across MP & Rajasthan',
      highlights: [
        'End-to-end planning, RSVP concierge & airport transfers',
        'Bespoke multi-function architectural decor & lighting design',
        'Entertainment curation (live bands, folk artists, DJ, emcee)',
        'Complete budget ledger, vendor contracts & 10-person crew',
      ],
    },
  ] as EventPackage[],

  portfolio: [
    {
      id: 'jehan-numa-mandap',
      title: 'Aarav & Niharika — Heritage Courtyard Pheras',
      category: 'Weddings',
      venue: 'Jehan Numa Palace',
      city: 'Bhopal',
      guestCount: '380 Guests',
      scope: 'Carved ivory mandap, brass bells & 40,000 fresh mogra stems',
      image: '/assets/event-planner/mandap.jpg',
      imageAlt: 'Heritage courtyard wedding mandap at Jehan Numa Palace Bhopal',
    },
    {
      id: 'taj-lakefront-sangeet',
      title: 'Raghav & Devika — Starlight Sangeet Gala',
      category: 'Sangeet & Haldi',
      venue: 'Taj Lakefront',
      city: 'Bhopal',
      guestCount: '420 Guests',
      scope: '60-ft arched LED stage, mirrored aisle & live Sufi-pop ensemble',
      image: '/assets/event-planner/sangeet.jpg',
      imageAlt: 'Starlight Sangeet stage production at Taj Lakefront Bhopal',
    },
    {
      id: 'courtyard-royal-wedding',
      title: 'Vikramaditya & Kriti — Lakeside Destination Wedding',
      category: 'Weddings',
      venue: 'Noor-Us-Sabah Palace',
      city: 'Bhopal',
      guestCount: '500 Guests',
      scope: '3-day turnkey planning, hospitality desk & floral reception pavilion',
      image: '/assets/event-planner/hero.jpg',
      imageAlt: 'Grand floral wedding pavilion at Noor-Us-Sabah Palace Bhopal',
    },
    {
      id: 'marriott-corporate-summit',
      title: 'Central India FinTech Leadership Summit',
      category: 'Corporate',
      venue: 'Courtyard by Marriott',
      city: 'Bhopal',
      guestCount: '320 Guests',
      scope: 'Widescreen LED stage, executive roundtable lounges & awards dinner',
      image: '/assets/event-planner/corporate.jpg',
      imageAlt: 'Corporate leadership gala dinner setup at Courtyard by Marriott',
    },
    {
      id: 'intimate-tablescape',
      title: 'Mehta Family — Candlelit Anniversary Soirée',
      category: 'Intimate & Dining',
      venue: 'Jehan Numa Retreat',
      city: 'Bhopal',
      guestCount: '110 Guests',
      scope: 'Long-table botanical dining, gold flatware & live santoor recital',
      image: '/assets/event-planner/table-styling.jpg',
      imageAlt: 'Candlelit botanical tablescape at Jehan Numa Retreat',
    },
    {
      id: 'indore-destination-prep',
      title: 'Shrivastava Wedding — Full Production & Shadow Team',
      category: 'Sangeet & Haldi',
      venue: 'Sayaji Hotel Lawns',
      city: 'Indore',
      guestCount: '450 Guests',
      scope: 'Complete floral production, Haldi carnival & guest logistics',
      image: '/assets/event-planner/team.jpg',
      imageAlt: 'Utsav Events on-ground wedding production team coordinating setup',
    },
  ] as PortfolioItem[],

  planningSteps: [
    {
      step: '01',
      title: 'Discovery & Budget Blueprint',
      detail:
        'Meet at our Arera Colony studio or on video to lock your dates, guest count, venue shortlists, and a transparent itemised budget.',
    },
    {
      step: '02',
      title: '3D Moodboards & Floral Swatches',
      detail:
        'See exact 3D renders of your mandap, sangeet stage, fabrics, and fresh flower palettes weeks before the celebration.',
    },
    {
      step: '03',
      title: 'In-House Production & Vendor Lock',
      detail:
        'Our own carpentry, lighting, and floral workshops build custom structures while we coordinate caterers, photographers, and artists.',
    },
    {
      step: '04',
      title: 'On-Ground Execution & Family Shadowing',
      detail:
        'Dedicated floor managers handle every cue, entry, and elder hospitality so your family stays 100% present in the celebrations.',
    },
  ],

  testimonials: [
    {
      name: 'Niharika & Aarav Tiwari',
      eventType: '2-Day Palace Wedding',
      venue: 'Jehan Numa Palace, Bhopal',
      quote:
        'From the marigold Haldi to our midnight pheras, every single render came alive down to the candle placement. My parents actually got to enjoy the wedding without chasing a single vendor.',
    },
    {
      name: 'Rajeshwari Verma',
      eventType: 'Daughter’s Sangeet & Reception',
      venue: 'Taj Lakefront, Bhopal',
      quote:
        'Their pricing was refreshingly honest — no surprise last-night generator or flower markups. Guests are still talking about the floral ceiling and warm hospitality desk.',
    },
    {
      name: 'Siddharth Malhotra',
      eventType: 'Annual Dealer Gala (320 Guests)',
      venue: 'Courtyard by Marriott, Bhopal',
      quote:
        'Crisp AV rehearsals, elegant table styling, and zero delays on stage cues. Utsav handles corporate events with the same warmth and precision as luxury weddings.',
    },
  ] as EventTestimonial[],

  faqs: [
    {
      question: 'How far in advance should we book for peak wedding season?',
      answer:
        'For November–February wedding dates in Bhopal, Indore, or Udaipur, we recommend booking 4 to 8 months ahead. Intimate functions and corporate galas can be executed with 3 to 6 weeks of lead time.',
    },
    {
      question: 'Do you work with venues outside Bhopal?',
      answer:
        'Yes. While our design studio and production warehouse are in Bhopal, we regularly execute destination weddings across Indore, Pachmarhi, Maheshwar, Khajuraho, Jaipur, and Udaipur.',
    },
    {
      question: 'Are your package prices customizable if we only need decor?',
      answer:
        'Completely. You can book us strictly for architectural decor and floral styling, or opt for full turnkey wedding planning including hospitality, logistics, and artist management.',
    },
    {
      question: 'How is payment structured and are there hidden vendor commissions?',
      answer:
        'We share an itemised line-by-line quote upfront before you sign. Payments are split into 3 milestones (booking, 3D design sign-off, and pre-event setup) with zero hidden markups.',
    },
  ] as EventFaq[],
};
