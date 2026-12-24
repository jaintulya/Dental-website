export type SpaIntention = 'Ayurveda' | 'Thermal' | 'Recover' | 'Couples';

export type PressureLevel = 'Gentle' | 'Medium' | 'Deep';

export type SpaDurationMins = 60 | 90 | 120;

export interface SpaDurationOption {
  mins: SpaDurationMins;
  priceInr: number;
  ritualNote: string;
}

export interface SpaTreatment {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  intentions: SpaIntention[];
  primaryCategory: SpaIntention;
  pressure: PressureLevel;
  pressureNote: string;
  durations: SpaDurationOption[];
  botanicalBlend: string;
  oilOrigin: string;
  summary: string;
  ritualFlow: string[];
  benefits: string[];
  hygieneInclusions: string[];
  image: string;
  imageAlt: string;
}

export interface SpaTherapist {
  id: string;
  name: string;
  credentials: string;
  role: string;
  experience: string;
  modality: string;
  languages: string;
  bio: string;
}

export interface SpaPackage {
  id: string;
  code: string;
  name: string;
  durationLabel: string;
  forWhom: string;
  priceInr: number;
  includes: string[];
  note: string;
}

export const SPA_DURATIONS: readonly SpaDurationMins[] = [60, 90, 120] as const;

export const SPA_INTENTIONS: readonly ('All' | SpaIntention)[] = [
  'All',
  'Ayurveda',
  'Thermal',
  'Recover',
  'Couples',
] as const;

export const SPA_TIME_SLOTS = [
  '9:30 AM',
  '11:30 AM',
  '2:00 PM',
  '4:00 PM',
  '6:00 PM',
  '7:30 PM',
] as const;

export const SPA_THERAPIST_PREFERENCES = [
  'No preference (matched by ritual)',
  'Dr. Lopamudra Mohanty (BAMS — Vaidya Consultation & Ayurveda)',
  'Subhashree Nayak (Senior Hydrotherapist)',
  'Pallavi Das (Sanctuary Hostess & Arrival Care)',
  'Female Practitioner Preferred',
  'Male Practitioner Preferred',
] as const;

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const SPA_DATA = {
  brand: 'Neer & Clay',
  shortBrand: 'Neer & Clay',
  monogram: 'PB',
  tagline: 'Ayurvedic & Thermal Sanctuary, Sample District',
  neighborhood: 'Forest Park',
  city: 'Sample District',
  state: 'Odisha',
  address: 'Plot 08, Forest Park Botanical Lane, Sample District, Odisha 751009',
  landmark: 'Quiet banyan-lined lane off Forest Park, 5 minutes from Biju Patnaik Park',
  phoneDisplay: '+91 98000 00110',
  phoneHref: 'tel:+919800000110',
  whatsappNumber: '919800000110',
  email: 'sanctuary@neerclay.sample.in',
  hours: 'Open Daily · 9:00 AM – 8:30 PM',
  lastSitting: 'Last 120-minute thermal ritual begins at 6:30 PM',
  leadDoctors: 'Lead Vaidya Dr. Lopamudra Mohanty (BAMS) & Senior Hydrotherapist Subhashree Nayak',

  heroCadence: [
    { label: 'Location', value: 'FOREST PARK · SAMPLE DISTRICT' },
    { label: 'Thermal & Oil', value: 'HERBAL STEAM · WARM SESAME' },
    { label: 'Admission', value: 'BY APPOINTMENT ONLY' },
  ],

  arrivalProtocol: [
    {
      step: '01',
      title: 'Warm Vetiver Foot Wash & Phone Lockbox',
      detail:
        'Pallavi Das greets you in our mossy stone vestibule with warm khus-root water, crushed Odisha rock salt, and a brass lockbox so devices stay silent outside the thermal corridor.',
    },
    {
      step: '02',
      title: 'Vaidya Pulse Check & Botanical Oil Match',
      detail:
        'Dr. Lopamudra Mohanty (BAMS) reviews sleep quality, muscular guarding, and coastal humidity fatigue before warming your single-batch medicated oil to 38°C.',
    },
    {
      step: '03',
      title: 'Thermal Rest & Unhurried Herbal Tea',
      detail:
        'Every sitting concludes with 15 unbilled minutes in the botanical courtyard with warm ginger-tulsi broth after your private rain shower.',
    },
  ],

  etiquetteStandards: [
    'Strictly silent, phone-free thermal chambers and acoustic timber therapy suites',
    'Freshly laundered, steam-pressed unbleached cotton linen changed after every guest',
    'Private en-suite warm rain shower, herbal ubtan wash, and brass oil vessels per sitting',
    'Mineral clay and herbal steam chambers sanitized and vented between every appointment',
  ],

  vaidyaNote: {
    quote:
      'True restoration is never loud. Warm sesame oil, mineral steam, and measured silence allow an overworked nervous system to remember its own cadence.',
    attribution: 'Dr. Lopamudra Mohanty, BAMS · Lead Vaidya',
  },

  treatments: [
    {
      slug: 'warm-sesame-abhyanga-ritual',
      code: '01',
      title: 'Warm Sesame & Bala Abhyanga',
      subtitle: 'Classical rhythmic warm-oil bodywork for restless sleep and nervous fatigue',
      intentions: ['Ayurveda', 'Recover'],
      primaryCategory: 'Ayurveda',
      pressure: 'Medium',
      pressureNote: 'Long, even synchronized strokes calibrated to quiet vata restlessness.',
      durations: [
        { mins: 60, priceInr: 3400, ritualNote: 'Full-body warm sesame abhyanga + herbal shower' },
        { mins: 90, priceInr: 4600, ritualNote: 'Extended marma bodywork + 15-min herbal steam' },
        { mins: 120, priceInr: 5900, ritualNote: 'Vaidya pulse check, full abhyanga, steam & warm foot soak' },
      ],
      botanicalBlend: 'Slow-infused Bala root, Ashwagandha & cold-pressed black sesame oil',
      oilOrigin: 'Small-batch Odisha & Kerala herb decoction warmed in brass vessels to 38°C',
      summary:
        'Our signature Ayurvedic full-body oil ritual performed with warm medicated sesame oil along meridian pathways, easing nervous exhaustion, air-conditioned dryness, and shallow sleep.',
      ritualFlow: [
        'Warm vetiver foot wash and brief Vaidya comfort check',
        'Synchronized head, spine, limb, and marma-point warm oil abhyanga',
        'Optional eucalyptus herbal steam chamber followed by private warm rain shower',
        'Quiet courtyard pause with warm ginger-tulsi infusion',
      ],
      benefits: [
        'Down-regulates an overworked nervous system and late-night screen fatigue',
        'Deeply nourishes dry skin and stiff lower-back joints',
        'Supports deeper, uninterrupted sleep on the evening of your sitting',
      ],
      hygieneInclusions: [
        'Single-guest warmed brass oil vessel (never reused)',
        'Freshly steamed unbleached cotton drape and disposable innerwear',
        'Private en-suite rain shower with chickpea-turmeric herbal cleanser',
      ],
      image: '/assets/spa/abhyanga-suite.jpg',
      imageAlt: 'Quiet sunlit stone Abhyanga suite at Neer & Clay',
    },
    {
      slug: 'shirodhara-sleep-stillness',
      code: '02',
      title: 'Brahmi & Warm Oil Shirodhara',
      subtitle: 'Continuous warm forehead stream to quiet racing thoughts and tension headaches',
      intentions: ['Ayurveda'],
      primaryCategory: 'Ayurveda',
      pressure: 'Gentle',
      pressureNote: 'Feather-light scalp preparation followed by a steady, weightless oil stream.',
      durations: [
        { mins: 60, priceInr: 3800, ritualNote: 'Upper-back release + 30-min Brahmi shirodhara stream' },
        { mins: 90, priceInr: 5100, ritualNote: 'Neck/shoulder bodywork + 40-min shirodhara + scalp marma' },
        { mins: 120, priceInr: 6400, ritualNote: 'Full abhyanga prelude + 45-min shirodhara + warm towel wrap' },
      ],
      botanicalBlend: 'Brahmi leaf, Jatamansi root & light cold-pressed sesame-coconut oil',
      oilOrigin: 'Formulated under Dr. Lopamudra Mohanty (BAMS) for Sample District’s coastal climate',
      summary:
        'Begins with an unhurried neck, shoulder, and scalp release before a continuous, warm stream of Brahmi-infused oil flows across the forehead in a slow pendulum rhythm.',
      ritualFlow: [
        'Seated shoulder and upper-back tension release',
        'Continuous warm Brahmi oil shirodhara stream in acoustic stillness',
        'Gentle marma scalp compression and warm cotton towel wrap',
        'Silent rest in the courtyard with warm nutmeg-cardamom infusion',
      ],
      benefits: [
        'Quiets cognitive overload, tension headaches, and travel jetlag',
        'Softens jaw clenching and eye strain from prolonged desk hours',
        'Leaves the scalp nourished without heavy residue',
      ],
      hygieneInclusions: [
        'Dedicated sterilized copper dhara vessel per guest',
        'Organic cotton eye pads soaked in chilled rose hydrosol',
        'En-suite herbal hair rinse and warm linen towels',
      ],
      image: '/assets/spa/botanical-oils.jpg',
      imageAlt: 'Botanical oil vessels and folded organic cotton linen at Neer & Clay',
    },
    {
      slug: 'herbal-steam-clay-bathhouse',
      code: '03',
      title: 'Herbal Steam & Clay Bathhouse',
      subtitle: 'Thermal contrast circuit with mineral clay wrap, eucalyptus steam, and cool stone drench',
      intentions: ['Thermal', 'Recover'],
      primaryCategory: 'Thermal',
      pressure: 'Medium',
      pressureNote: 'Guided hydrotherapy cadence alternating warm herbal vapour, mineral clay, and cool rinse.',
      durations: [
        { mins: 60, priceInr: 3600, ritualNote: 'Private herbal steam + mineral clay veil + warm rain drench' },
        { mins: 90, priceInr: 4900, ritualNote: 'Full thermal contrast circuit + clay wrap + 30-min back release' },
        { mins: 120, priceInr: 6200, ritualNote: 'Complete bathhouse circuit + clay wrap + 60-min restorative bodywork' },
      ],
      botanicalBlend: 'Multani mineral clay, crushed vetiver root, neem leaf steam & Himalayan bath salts',
      oilOrigin: 'Guided by Senior Hydrotherapist Subhashree Nayak inside our private stone steam suite',
      summary:
        'A restorative bathhouse thermal ritual inspired by classical water sanctuaries. Alternating eucalyptus-tulsi steam, mineral-rich botanical clay, and tepid rain showers flushes coastal sluggishness and muscular heaviness.',
      ritualFlow: [
        'Warm rock-salt foot soak and hydration with copper-vessel tulsi water',
        'Private herbal vapour chamber infused with eucalyptus and lemongrass',
        'Full-body mineral clay and vetiver veil with slow lymphatic brushing',
        'Cool-to-warm contrast rain shower and quiet courtyard electrolyte tea',
      ],
      benefits: [
        'Stimulates peripheral circulation and relieves post-travel water retention',
        'Deeply clarifies humidity-congested skin without harsh exfoliants',
        'Leaves the body light, grounded, and thermally balanced',
      ],
      hygieneInclusions: [
        'Thermal stone chamber steam-sanitized and ventilated between guests',
        'Fresh single-batch mineral clay mixed minutes before your arrival',
        'Unbleached cotton bath sheets, robe, and single-use footwear',
      ],
      image: '/assets/spa/hero.jpg',
      imageAlt: 'Warm stone bathhouse thermal chamber at Neer & Clay',
    },
    {
      slug: 'couples-thermal-sanctuary',
      code: '04',
      title: 'Couples Thermal Sanctuary',
      subtitle: 'Side-by-side warm oil bodywork and private mineral stone soaking bath for two',
      intentions: ['Couples', 'Thermal'],
      primaryCategory: 'Couples',
      pressure: 'Gentle',
      pressureNote: 'Individually customized per guest—one may choose gentle while the other chooses deep.',
      durations: [
        { mins: 60, priceInr: 6400, ritualNote: 'Side-by-side 45-min tailored oil ritual + 15-min tea alcove (for two)' },
        { mins: 90, priceInr: 8200, ritualNote: '60-min side-by-side bodywork + 30-min floral stone soak (for two)' },
        { mins: 120, priceInr: 10400, ritualNote: '90-min synchronized bodywork + 30-min cedar & jasmine bath + fruit tray' },
      ],
      botanicalBlend: 'Himalayan cedarwood, jasmine blossom, magnesium salts & warm sesame oil',
      oilOrigin: 'Prepared fresh for two inside our walled sandstone courtyard suite',
      summary:
        'An unhurried shared retreat inside our largest acoustic stone suite. Two senior practitioners perform synchronized customized bodywork, followed by a warm floral mineral soak and seasonal Odisha fruit service.',
      ritualFlow: [
        'Private arrival welcome by Pallavi Das with warm vetiver foot wash for two',
        'Side-by-side tailored oil bodywork with individualized pressure and oil temperature',
        'Warm cedarwood and jasmine mineral soak in the private carved stone tub',
        'Unhurried herbal tea and seasonal fruit tray in the walled garden alcove',
      ],
      benefits: [
        'Complete acoustic and visual privacy inside a walled sanctuary suite',
        'Tailored pressure and botanical oil blend selected individually per partner',
        'Thoughtful choice for anniversaries, pre-wedding calm, or quiet weekends',
      ],
      hygieneInclusions: [
        'Stone soaking tub scrubbed, sanitized, and drawn fresh 15 minutes before use',
        'Two private rain showers stocked with organic herbal bath cleansers',
        'Freshly pressed cotton robes and single-use slippers for both guests',
      ],
      image: '/assets/spa/couples-sanctuary.jpg',
      imageAlt: 'Private limestone soaking tub inside the Neer & Clay couples sanctuary suite',
    },
    {
      slug: 'patra-pinda-herbal-bolus',
      code: '05',
      title: 'Patra Pinda Herbal Bolus',
      subtitle: 'Warm medicinal leaf poultices for locked shoulders, stiff joints, and deep recovery',
      intentions: ['Ayurveda', 'Recover'],
      primaryCategory: 'Recover',
      pressure: 'Deep',
      pressureNote: 'Rhythmic warm poultice compression paired with deliberate myofascial release.',
      durations: [
        { mins: 60, priceInr: 3900, ritualNote: 'Focused spine, shoulder & knee herbal bolus therapy' },
        { mins: 90, priceInr: 5200, ritualNote: 'Full-body oil prelude + warm herbal bolus recovery' },
        { mins: 120, priceInr: 6600, ritualNote: 'Vaidya structural check + full bolus therapy + herbal steam' },
      ],
      botanicalBlend: 'Nirgundi leaves, drumstick leaf, crushed turmeric & Mahanarayan oil',
      oilOrigin: 'Freshly hand-tied cotton boluses warmed in medicated oil immediately prior to arrival',
      summary:
        'Hand-tied muslin bundles filled with roasted medicinal leaves and rock salt are dipped in warm Mahanarayan oil and rhythmically pressed along stiff joints, trapezius knots, and fatigued lumbar muscles.',
      ritualFlow: [
        'Postural check-in to map tight trigger zones and tenderness',
        'Warm oil application to soften superficial fascia',
        'Rhythmic warm herbal bolus (kizhi) compression along spine and joints',
        'Soothing dry-towel rest and warm turmeric-pepper infusion in the courtyard',
      ],
      benefits: [
        'Eases chronic lower-back stiffness, desk posture guarding, and runner fatigue',
        'Improves local circulation with deep, comforting herbal heat',
        'Guided by Dr. Lopamudra Mohanty’s BAMS musculoskeletal protocols',
      ],
      hygieneInclusions: [
        'Single-use hand-tied fresh leaf boluses—discarded immediately after your ritual',
        'Copper oil pan sanitized and filled fresh for each sitting',
        'Private en-suite warm rain shower and fresh cotton robe',
      ],
      image: '/assets/spa/abhyanga-suite.jpg',
      imageAlt: 'Treatment table prepared for Patra Pinda warm herbal bolus therapy',
    },
    {
      slug: 'kansa-sandalwood-marma-facial',
      code: '06',
      title: 'White Sandalwood & Kansa Facial',
      subtitle: 'Cooling bronze-wand marma drainage and botanical clay veil for humid climates',
      intentions: ['Ayurveda', 'Thermal'],
      primaryCategory: 'Ayurveda',
      pressure: 'Gentle',
      pressureNote: 'Cooling, feathery lymphatic sweeps with a hand-cast bronze kansa wand.',
      durations: [
        { mins: 60, priceInr: 3500, ritualNote: 'Botanical cleanse, bronze kansa drainage & vetiver clay veil' },
        { mins: 90, priceInr: 4700, ritualNote: 'Full kansa marma facial + 30-min neck, scalp & foot release' },
        { mins: 120, priceInr: 6000, ritualNote: 'Complete kansa facial + warm back abhyanga & rose hydrosol rest' },
      ],
      botanicalBlend: 'Mysore white sandalwood, Kashmiri saffron, vetiver hydrosol & raw forest honey',
      oilOrigin: '100% botanical—zero synthetic acids, retinoids, or aggressive clinical steam',
      summary:
        'A restorative non-clinical facial ritual using cooling bronze kansa marma drainage and fine sandalwood-oat clay to calm sun heat, soften under-eye puffiness, and unwind jaw tension.',
      ritualFlow: [
        'Raw milk and rose-water double cleanse with warm muslin compresses',
        'Gentle white sandalwood and finely milled chickpea enzyme polish',
        'Bronze kansa wand marma massage across jaw, temples, and cheekbones',
        'Chilled vetiver clay veil accompanied by a quiet hand and foot massage',
      ],
      benefits: [
        'Visibly de-puffs tired under-eyes and releases tight jaw muscles',
        'Calms coastal humidity, sun heat, and pollution sensitivity gently',
        'Zero redness or clinical downtime—step straight back into your evening',
      ],
      hygieneInclusions: [
        'Autoclaved bronze kansa wands sanitized between every guest',
        'Single-serving freshly mixed sandalwood and botanical masks',
        'Unbleached cotton headbands and steamed muslin facial cloths',
      ],
      image: '/assets/spa/botanical-oils.jpg',
      imageAlt: 'Botanical facial oils, stone bowls, and folded linen towels',
    },
  ] as SpaTreatment[],

  therapists: [
    {
      id: 'dr-lopamudra-mohanty',
      name: 'Dr. Lopamudra Mohanty',
      credentials: 'BAMS · Lead Vaidya',
      role: 'Lead Ayurvedic Physician & Sanctuary Director',
      experience: '15 years in classical Ayurvedic bodywork & preventive care',
      modality: 'Pulse Assessment, Warm Sesame Abhyanga, Shirodhara & Dosha Regimens',
      languages: 'Odia, English, Hindi',
      bio: 'Trained in classical Odisha and Kerala Ayurvedic lineages, Dr. Mohanty oversees every botanical decoction at Neer & Clay and personally guides guests navigating sleep disruption, chronic back fatigue, or seasonal imbalance.',
    },
    {
      id: 'subhashree-nayak',
      name: 'Subhashree Nayak',
      credentials: 'Certified Thermal & Hydrotherapy Specialist',
      role: 'Senior Hydrotherapist',
      experience: '11 years in thermal bathhouse circuits & synchronized bodywork',
      modality: 'Herbal Steam & Clay Bathhouse, Contrast Hydrotherapy & Patra Pinda Sweda',
      languages: 'Odia, Hindi, English',
      bio: 'Known for her calm pacing and precision with thermal contrast protocols, Subhashree leads our bathhouse chambers—calibrating herbal vapour temperature, mineral clay consistency, and breath-led recovery work.',
    },
    {
      id: 'pallavi-das',
      name: 'Pallavi Das',
      credentials: 'Sanctuary Hospitality & Botanical Concierge',
      role: 'Sanctuary Hostess',
      experience: '9 years in quiet luxury wellness & ritual hospitality',
      modality: 'Arrival Foot Wash, Acoustic Etiquette, Couples Suites & Gift Folios',
      languages: 'Odia, English, Hindi',
      bio: 'Pallavi orchestrates the unhurried rhythm of Forest Park Botanical Lane—from preparing warm vetiver arrival water and ginger-tulsi broths to coordinating private couples suites and bespoke sanctuary vouchers.',
    },
  ] as SpaTherapist[],

  retreatPackages: [
    {
      id: 'forest-park-thermal-immersion',
      code: 'I',
      name: 'Forest Park Thermal Immersion',
      durationLabel: '2.5 Hours · Solo Sanctuary',
      forWhom: 'Deep mid-week nervous system reset or visiting guests',
      priceInr: 7200,
      includes: [
        'Warm vetiver foot wash & Vaidya pulse consultation with Dr. Lopamudra Mohanty (BAMS)',
        '60-min Herbal Steam & Clay Bathhouse circuit with Subhashree Nayak',
        '90-min Warm Sesame & Bala Abhyanga',
        'Courtyard ginger-tulsi broth and seasonal Odisha fruit plate',
      ],
      note: 'Recommended between 9:00 AM and 12:30 PM when the stone courtyard holds soft morning light.',
    },
    {
      id: 'stillness-sleep-sabbatical',
      code: 'II',
      name: 'Stillness & Sleep Sabbatical',
      durationLabel: '2 Hours · Solo Evening Ritual',
      forWhom: 'Designed for screen fatigue, tension headaches, and restless sleep',
      priceInr: 5900,
      includes: [
        'Phone lockbox check-in and warm rock-salt foot soak',
        '60-min Brahmi & Warm Oil Shirodhara',
        '60-min White Sandalwood & Kansa Facial',
        'Warm nutmeg-cardamom herbal infusion in the silent verandah',
      ],
      note: 'Ideal for 4:00 PM or 6:00 PM sittings so you return home ready for deep sleep.',
    },
    {
      id: 'couples-monolith-retreat',
      code: 'III',
      name: 'Couples Botanical Bathhouse Retreat',
      durationLabel: '2.5 Hours · Private Walled Suite for Two',
      forWhom: 'Anniversaries, pre-wedding calm, and unhurried weekend stillness',
      priceInr: 11800,
      includes: [
        'Private arrival welcome and warm vetiver foot wash for two',
        '90-min synchronized tailored oil bodywork (custom pressure per guest)',
        '30-min private cedarwood & jasmine stone soaking bath',
        '30-min private courtyard tea and seasonal fruit service',
      ],
      note: 'Limited to three couples sittings per day to preserve complete acoustic privacy.',
    },
    {
      id: 'letterpress-sanctuary-folio',
      code: 'IV',
      name: 'Letterpress Sanctuary Gift Folio',
      durationLabel: 'Valid 6 Months · Redeemable for Any Ritual',
      forWhom: 'Parents, weddings, anniversaries, and thoughtful executive gifting',
      priceInr: 4800,
      includes: [
        'Cotton-paper invitation sealed in moss-olive linen with dried vetiver sprig',
        'Redeemable toward any 60, 90, or 120-minute solo or couples ritual',
        'Pickup at Forest Park Botanical Lane or same-day Sample District courier',
      ],
      note: 'Custom denominations from ₹3,400 to ₹15,000 can be arranged via Pallavi Das on WhatsApp.',
    },
  ] as SpaPackage[],
};
