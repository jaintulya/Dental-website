export type ProjectCategory = 'Residential' | 'Commercial' | 'Hospitality';

export interface MaterialScheduleRow {
  zone: string;
  material: string;
  finishSpec: string;
}

export interface TimelineMilestone {
  stage: string;
  window: string;
  milestone: string;
}

export interface MonographProject {
  slug: string;
  indexNo: string;
  plateLabel: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  areaSqFt: string;
  duration: string;
  budgetBand: string;
  image: string;
  imageAlt: string;
  summary: string;
  brief: string;
  spatialConcept: string;
  materialSchedule: MaterialScheduleRow[];
  timelineBreakdown: TimelineMilestone[];
  deliverables: string[];
}

export interface TactileMaterial {
  id: string;
  indexNo: string;
  name: string;
  shortLabel: string;
  origin: string;
  finish: string;
  maintenance: string;
  acousticThermalNotes: string;
  allowancePerSqFt: string;
  swatchHex: string;
  swatchAccentHex: string;
  grainNote: string;
}

export interface StudioService {
  indexNo: string;
  title: string;
  subtitle: string;
  description: string;
  feeStructure: string;
  typicalTimeline: string;
  deliverables: string[];
}

export interface ProcessPhase {
  indexNo: string;
  title: string;
  duration: string;
  lead: string;
  summary: string;
  outputs: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  credential: string;
  note: string;
}

export interface NavItem {
  indexNo: string;
  label: string;
  shortLabel: string;
  href: string;
}

export const STUDIO_INFO = {
  brand: 'Mitti & Line',
  monogram: 'PP',
  tagline: 'Spatial Architecture & Tactile Interiors, Sample District',
  address: 'Studio 04, Shankar Nagar Square, West High Court Road, Sample District 440010',
  phoneDisplay: '+91 98000 00106',
  phoneHref: 'tel:+919800000106',
  whatsappNumber: '919800000106',
  email: 'studio@mittiline.sample.in',
  hours: 'Mon – Sat · 10:30 AM – 6:30 PM (Walkthroughs by Appointment)',
  coaNote: 'COA Registered Practice · Turnkey & Bespoke Joinery',
  heroPlateCaption: 'PLATE 01 · CIVIL LINES VERANDAH HOUSE · NAGPUR',
  stats: [
    { value: '42', label: 'Completed Homes & Chambers' },
    { value: '100%', label: 'Itemized Fixed-BOQ Transparency' },
    { value: '10 Yr', label: 'Joinery & Waterproofing Warranty' },
  ],
} as const;

export const STUDIO_NAV: NavItem[] = [
  { indexNo: '01', label: 'Studio', shortLabel: 'Studio', href: '/interior-design' },
  { indexNo: '02', label: 'Works', shortLabel: 'Works', href: '/interior-design/projects' },
  { indexNo: '03', label: 'Scope', shortLabel: 'Scope', href: '/interior-design/services' },
  { indexNo: '04', label: 'Process', shortLabel: 'Process', href: '/interior-design/process' },
  { indexNo: '05', label: 'Enquire', shortLabel: 'Enquire', href: '/interior-design/contact' },
];

export const STUDIO_TEAM: TeamMember[] = [
  {
    name: 'Mihir Kulkarni',
    role: 'Principal Architect',
    credential: 'COA Registered · B.Arch, VNIT Sample District',
    note: 'Leads spatial planning, daylight geometry, and structural envelope modifications across residential and commercial commissions.',
  },
  {
    name: 'Tanvi Deshpande',
    role: 'Material & Furniture Lead',
    credential: 'M.Des Spatial Craft · Bespoke Millwork',
    note: 'Curates mineral plasters, quarry stone lots, reclaimed Burma teak profiles, and custom brass hardware produced in our Sample District workshop.',
  },
  {
    name: 'Rohan Joshi',
    role: 'Site Execution Director',
    credential: '14+ Years Turnkey Civil & MEP Supervision',
    note: 'Oversees line-item BOQ procurement, weekly site plumbline audits, MEP coordination, and zero-snag key handovers.',
  },
];

export const MONOGRAPH_PROJECTS: MonographProject[] = [
  {
    slug: 'civil-lines-verandah-house',
    indexNo: '01',
    plateLabel: 'PLATE 01 · RESIDENTIAL · 2025',
    title: 'Civil Lines Verandah House',
    category: 'Residential',
    location: 'Civil Lines, Sample District',
    year: '2025',
    areaSqFt: '3,850 sq.ft.',
    duration: '26 Weeks',
    budgetBand: '₹1.35 Cr – ₹1.55 Cr',
    image: '/assets/interior-design/nagpur-lime-living.jpg',
    imageAlt:
      'Sunlit stone-floored living room with monolithic lime-plaster walls and low teak seating in Civil Lines, Sample District',
    summary:
      'A three-generation bungalow re-plan replacing harsh west glare with deep shaded verandahs, honed Kota floors, and breathable slaked lime walls.',
    brief:
      'The owners wanted to modernize a 1978 load-bearing residence in Civil Lines without stripping its high 12-foot ceilings or deep garden threshold. Summer heat gain along the west facade had made the central living pavilion unusable between noon and 5 PM.',
    spatialConcept:
      'We removed two non-structural partitions to restore cross-ventilation from the east neem court to the west verandah. Thick mineral lime-putty walls buffer interior humidity while continuous honed Kota stone slabs keep the floor cool underfoot throughout Sample District’s 45°C summer.',
    materialSchedule: [
      {
        zone: 'Living & Verandah Pavilion',
        material: 'Honed Kota & Shahabad Stone',
        finishSpec: '24mm river-honed 3×3 ft slabs with 2mm flush pigmented lime-cement joints',
      },
      {
        zone: 'Envelope Walls & Soffits',
        material: 'Slaked Lime Wash Plaster',
        finishSpec: 'Three-coat hand-troweled mineral lime putty with natural earth pigment',
      },
      {
        zone: 'Louvred Doors & Console',
        material: 'Reclaimed Burma Teak',
        finishSpec: 'Seasoned mortise-and-tenon shutters finished in matte cold-pressed tung oil',
      },
      {
        zone: 'Architectural Hardware',
        material: 'Hand-Patinated Brass',
        finishSpec: 'Unlacquered solid sand-cast pull handles and concealed pivot hinges',
      },
    ],
    timelineBreakdown: [
      {
        stage: '01 · Measured Survey & Structural Audit',
        window: 'Weeks 1 – 4',
        milestone: 'Laser site documentation, damp-proofing diagnosis, and spatial zoning sign-off.',
      },
      {
        stage: '02 · Civil, MEP & Stone Laying',
        window: 'Weeks 5 – 14',
        milestone: 'Concealed VRV ducting, acoustic glazing, and continuous honed stone flooring.',
      },
      {
        stage: '03 · Lime Plaster & Workshop Joinery',
        window: 'Weeks 15 – 22',
        milestone: 'Three-coat lime wash curing alongside off-site teak millwork fabrication.',
      },
      {
        stage: '04 · Brass Hardware & Key Handover',
        window: 'Weeks 23 – 26',
        milestone: 'Lighting scene calibration, custom upholstery placement, and snag-free handover.',
      },
    ],
    deliverables: [
      'Complete architectural reconfiguration & structural drawings',
      'Fixed-BOQ turnkey civil, electrical, HVAC, and plumbing execution',
      'Custom reclaimed Burma teak furniture & wardrobe millwork',
      'Natural daylighting and warm 2700K architectural lighting schedule',
    ],
  },
  {
    slug: 'shankar-nagar-courtyard-suite',
    indexNo: '02',
    plateLabel: 'PLATE 02 · RESIDENTIAL · 2025',
    title: 'Shankar Nagar Courtyard Suite',
    category: 'Residential',
    location: 'Shankar Nagar, Sample District',
    year: '2025',
    areaSqFt: '2,650 sq.ft.',
    duration: '20 Weeks',
    budgetBand: '₹88 L – ₹1.05 Cr',
    image: '/assets/interior-design/suite-minimal.jpg',
    imageAlt:
      'Calm minimalist bedroom suite with plaster alcoves, linen drapery, and recessed warm architectural lighting',
    summary:
      'A full-floor apartment pared back to quiet plaster volumes, acoustic pocket doors, and recessed linen wardrobes designed for deep rest.',
    brief:
      'A surgeon couple sought an acoustic sanctuary minutes from Shankar Nagar Square—free of glossy laminates, visual clutter, and overhead ceiling drops that compress room volume.',
    spatialConcept:
      'Every storage wall is recessed flush into hand-troweled lime plaster planes with shadow-gap reveals. Bedrooms are oriented inward toward a quiet planted balcony with double-glazed timber sliders that cut street noise by 34 dB.',
    materialSchedule: [
      {
        zone: 'Primary Suite & Study',
        material: 'Lime Wash Plaster',
        finishSpec: 'Breathable bone-putty mineral finish with rounded 18mm plaster corners',
      },
      {
        zone: 'Wardrobe & Pocket Doors',
        material: 'Reclaimed Burma Teak',
        finishSpec: 'Quarter-sawn slatted panels with concealed soft-close brass tracks',
      },
      {
        zone: 'Bath & Dressing Threshold',
        material: 'Honed Kota & Shahabad Stone',
        finishSpec: 'Leather-finished anti-slip Shahabad stone with monolithic carved basin',
      },
      {
        zone: 'Switchplates & Reading Sconces',
        material: 'Hand-Patinated Brass',
        finishSpec: 'Brushed bronze-patinated toggle plates and directional bedside brass tubes',
      },
    ],
    timelineBreakdown: [
      {
        stage: '01 · Concept & Material Board Sign-off',
        window: 'Weeks 1 – 3',
        milestone: 'Full-scale physical plaster, stone, and linen sample approval in studio.',
      },
      {
        stage: '02 · Acoustic Partitions & MEP',
        window: 'Weeks 4 – 10',
        milestone: 'Rockwool acoustic lining, concealed conduit routing, and wet-area waterproofing.',
      },
      {
        stage: '03 · Millwork & Plaster Finishes',
        window: 'Weeks 11 – 17',
        milestone: 'Flush wardrobe installation, timber sliding doors, and mineral lime coating.',
      },
      {
        stage: '04 · Soft Furnishings & Handover',
        window: 'Weeks 18 – 20',
        milestone: 'Handloom linen drapery, brass lighting installation, and maintenance dossier.',
      },
    ],
    deliverables: [
      'Acoustic insulation & double-glazed balcony enclosure',
      'Bespoke flush wardrobes, study desk, and platform bed joinery',
      'Monolithic stone bathroom detailing with concealed drainage',
      'Complete turnkey procurement & weekly site progress ledger',
    ],
  },
  {
    slug: 'ramdaspeth-timber-kitchen-house',
    indexNo: '03',
    plateLabel: 'PLATE 03 · RESIDENTIAL · 2024',
    title: 'Ramdaspeth Timber Kitchen House',
    category: 'Residential',
    location: 'Ramdaspeth, Sample District',
    year: '2024',
    areaSqFt: '3,100 sq.ft.',
    duration: '22 Weeks',
    budgetBand: '₹1.05 Cr – ₹1.22 Cr',
    image: '/assets/interior-design/kitchen-timber.jpg',
    imageAlt:
      'Architectural timber kitchen with solid Burma teak cabinetry, honed stone island, and warm plaster walls',
    summary:
      'A culinary-centered family residence anchored by a 14-foot monolithic stone island, ventilated teak pantry, and wet/dry service separation.',
    brief:
      'For an extended family who cook three fresh meals daily, typical modular kitchens warped within two monsoons. They needed a hardworking, serviceable kitchen that still opened gracefully into the dining courtyard.',
    spatialConcept:
      'We engineered a solid marine-ply and seasoned Burma teak carcass system elevated on a recessed Shahabad stone plinth, paired with a separate heavy-duty utility scullery. Warm brass rail accents and open stoneware shelves keep daily rituals visible and effortless.',
    materialSchedule: [
      {
        zone: 'Dry Kitchen & Dining Island',
        material: 'Reclaimed Burma Teak',
        finishSpec: 'Solid stile-and-rail drawer fronts with food-safe matte hardwax oil',
      },
      {
        zone: 'Counters & Backsplash',
        material: 'Honed Kota & Shahabad Stone',
        finishSpec: '30mm honed black-grey Shahabad slab with continuous coved stone splashback',
      },
      {
        zone: 'Dining Walls & Pantry',
        material: 'Lime Wash Plaster',
        finishSpec: 'Scrub-resistant silicate-mineral topcoat in warm lime-putty tone',
      },
      {
        zone: 'Pot Rails & Tapware',
        material: 'Hand-Patinated Brass',
        finishSpec: 'Unlacquered solid brass pulls and brushed warm-bronze faucet fixtures',
      },
    ],
    timelineBreakdown: [
      {
        stage: '01 · Ergonomic Kitchen & Service Planning',
        window: 'Weeks 1 – 4',
        milestone: 'Appliance integration, exhaust duct sizing, and wet/dry scullery layout.',
      },
      {
        stage: '02 · Stone Plinths & Plumbing Rough-in',
        window: 'Weeks 5 – 11',
        milestone: 'Waterproofing, under-counter drainage, and stone slab templating.',
      },
      {
        stage: '03 · Bespoke Teak Cabinetry Installation',
        window: 'Weeks 12 – 18',
        milestone: 'Workshop-built teak shutters, Blum internal hardware, and stone island fitting.',
      },
      {
        stage: '04 · Commissioning & Handover',
        window: 'Weeks 19 – 22',
        milestone: 'Exhaust testing, lighting dimming scenes, and family handover walkthrough.',
      },
    ],
    deliverables: [
      'Custom wet/dry kitchen architecture & scullery engineering',
      'Solid Burma teak joinery with lifetime-serviceable hardware',
      'Monolithic honed stone dining island & custom 8-seater table',
      'Full civil, electrical, and ventilation turnkey execution',
    ],
  },
  {
    slug: 'wardha-road-architectural-pavilion',
    indexNo: '04',
    plateLabel: 'PLATE 04 · HOSPITALITY & STUDIO · 2024',
    title: 'Wardha Road Guest Pavilion',
    category: 'Hospitality',
    location: 'Wardha Road, Sample District',
    year: '2024',
    areaSqFt: '4,200 sq.ft.',
    duration: '28 Weeks',
    budgetBand: '₹1.60 Cr – ₹1.85 Cr',
    image: '/assets/interior-design/hero.jpg',
    imageAlt:
      'Architectural salon and guest pavilion with warm plaster arches, stone floor, and curated timber furnishings',
    summary:
      'A private corporate guest house and evening salon built around shaded plaster colonnades, acoustic lounge bays, and local Vidarbha stone.',
    brief:
      'A family-run agribusiness on Wardha Road needed a dignified four-suite guest pavilion and executive dining room for visiting international partners—avoiding sterile hotel corridors.',
    spatialConcept:
      'A rhythm of thick lime-plastered portals frames views into a central gravel and frangipani court. Public lounge bays transition naturally into four private suites, each detailed with bespoke teak writing desks and zero-glare cove lighting.',
    materialSchedule: [
      {
        zone: 'Colonnade & Salon Floors',
        material: 'Honed Kota & Shahabad Stone',
        finishSpec: 'Large-format hand-dressed Kota slabs with inlaid brass expansion strips',
      },
      {
        zone: 'Portal Arches & Lounges',
        material: 'Lime Wash Plaster',
        finishSpec: 'Textured mineral lime plaster absorbing ambient dining reverberation',
      },
      {
        zone: 'Executive Dining & Suites',
        material: 'Reclaimed Burma Teak',
        finishSpec: 'Custom 12-seat conference-dining table and acoustic slatted headboards',
      },
      {
        zone: 'Signage & Architectural Strips',
        material: 'Hand-Patinated Brass',
        finishSpec: 'Engraved suite plates, floor inlays, and custom pendant luminaires',
      },
    ],
    timelineBreakdown: [
      {
        stage: '01 · Master Spatial & Hospitality Brief',
        window: 'Weeks 1 – 5',
        milestone: 'Guest circulation separation, service pantry flow, and HVAC zoning.',
      },
      {
        stage: '02 · Shell Framing & Portal Plastering',
        window: 'Weeks 6 – 16',
        milestone: 'Masonry portal arches, acoustic ceilings, and continuous stone flooring.',
      },
      {
        stage: '03 · Suite Joinery & Custom Furniture',
        window: 'Weeks 17 – 24',
        milestone: 'Four-suite millwork installation, teak dining pieces, and brass lighting.',
      },
      {
        stage: '04 · Styling & Operational Handover',
        window: 'Weeks 25 – 28',
        milestone: 'Housekeeping manuals, stone care schedule, and live hospitality commissioning.',
      },
    ],
    deliverables: [
      'Four guest suites + executive dining & salon turnkey execution',
      'Bespoke furniture manufacturing & upholstery curation',
      'Commercial-grade concealed HVAC, acoustics, and lighting controls',
      '10-year structural joinery & waterproofing warranty',
    ],
  },
];

export const TACTILE_MATERIALS: TactileMaterial[] = [
  {
    id: 'lime-wash',
    indexNo: 'M·01',
    name: 'Lime Wash Plaster',
    shortLabel: 'Lime Wash Plaster',
    origin: 'Slaked natural limestone from Rajasthan & Central Indian mineral earth pigments',
    finish: 'Hand-troweled 3-coat breathable matte mineral surface with soft tonal movement',
    maintenance:
      'Zero peeling or bubbling in monsoon humidity; spot-refreshable with diluted lime wash every 6–8 years.',
    acousticThermalNotes:
      'High vapor permeability regulates indoor humidity and reduces radiant wall heat retention by 2–3°C during Sample District summers.',
    allowancePerSqFt: '₹185 – ₹260 / sq.ft.',
    swatchHex: '#DDD3C4',
    swatchAccentHex: '#C7B9A5',
    grainNote: 'Chalk-matte mineral depth · Zero VOC',
  },
  {
    id: 'kota-shahabad',
    indexNo: 'M·02',
    name: 'Honed Kota & Shahabad Stone',
    shortLabel: 'Kota & Shahabad Stone',
    origin: 'Selected olive-grey & warm-charcoal quarry lots from Kota and Deccan Shahabad belts',
    finish: 'River-honed satin matte (no high-gloss mirror polish) with 2mm flush pigmented joints',
    maintenance:
      'Neutral pH stone soap mop; sealed once every 3 years with breathable penetrating matte sealer.',
    acousticThermalNotes:
      'Dense thermal mass stays noticeably cool barefoot in 45°C heat while avoiding the harsh glare of vitrified tiles.',
    allowancePerSqFt: '₹240 – ₹380 / sq.ft.',
    swatchHex: '#7A7972',
    swatchAccentHex: '#5B5A53',
    grainNote: 'Cool barefoot thermal mass · Satin honed',
  },
  {
    id: 'burma-teak',
    indexNo: 'M·03',
    name: 'Reclaimed Burma Teak',
    shortLabel: 'Reclaimed Burma Teak',
    origin: 'Salvaged structural beams from heritage Vidarbha & Deccan dismantlings, kiln-stabilized',
    finish: 'Wire-brushed open grain sealed with matte cold-pressed tung oil and natural beeswax',
    maintenance:
      'Dry dust weekly; re-oil high-touch armrests or dining tops in 20 minutes once every 18–24 months.',
    acousticThermalNotes:
      'High natural oil content resists dry summer cracking and monsoon swelling; slatted profiles dampen mid-frequency room echo.',
    allowancePerSqFt: '₹1,450 – ₹2,200 / sq.ft. (joinery)',
    swatchHex: '#7D5A3C',
    swatchAccentHex: '#5B3E26',
    grainNote: 'Seasoned dense timber · Warm matte oil',
  },
  {
    id: 'patinated-brass',
    indexNo: 'M·04',
    name: 'Hand-Patinated Brass',
    shortLabel: 'Hand-Patinated Brass',
    origin: 'Solid sand-cast and extruded brass crafted with Moradabad & Sample District metal artisans',
    finish: 'Unlacquered oil-rubbed bronze-brass patina that deepens gracefully where hands touch',
    maintenance:
      'Wipe with dry cotton cloth; intentionally left unlacquered so living patina develops without flaking.',
    acousticThermalNotes:
      'Solid weighted hardware delivers crisp tactile damping on heavy teak doors and flush cabinetry.',
    allowancePerSqFt: '₹650 – ₹1,150 / running ft. (inlays & pulls)',
    swatchHex: '#8E6D3B',
    swatchAccentHex: '#634822',
    grainNote: 'Living unlacquered metal · Solid cast',
  },
];

export const STUDIO_SERVICES: StudioService[] = [
  {
    indexNo: '01',
    title: 'Spatial Architecture & Turnkey Interiors',
    subtitle: 'Full-scope residential & chamber execution under one fixed BOQ',
    description:
      'From structural wall re-planning and daylight analysis to civil work, concealed MEP, flooring, lime plaster, and final styling—managed end-to-end by our in-house architecture and site engineering team.',
    feeStructure: 'Turnkey ₹2,800 – ₹4,600 / sq.ft. (or 12% design-only fee)',
    typicalTimeline: '18 – 28 Weeks depending on carpet area',
    deliverables: [
      'Laser site measure, spatial zoning & 3D daylight studies',
      'Itemized line-by-line Bill of Quantities (BOQ) before site start',
      'Weekly plumbline & waterproofing site audits by Rohan Joshi',
      '10-year warranty on structural joinery & wet-area waterproofing',
    ],
  },
  {
    indexNo: '02',
    title: 'Bespoke Timber Joinery & Furniture',
    subtitle: 'Workshop-crafted millwork engineered for Vidarbha’s climate',
    description:
      'We design and fabricate flush wardrobes, louvered west-sun shutters, monolithic dining tables, and serviceable wet/dry kitchens using seasoned reclaimed Burma teak, marine ply, and solid brass hardware.',
    feeStructure: 'Custom BOQ per piece / running foot',
    typicalTimeline: '6 – 12 Weeks off-site workshop fabrication',
    deliverables: [
      'Full-scale 1:1 joinery section drawings & timber lot selection',
      'Off-site fabrication to minimize on-site dust and noise',
      'Solid sand-cast brass hardware and concealed German runners',
      'Natural tung-oil & beeswax finishing with care kit',
    ],
  },
  {
    indexNo: '03',
    title: 'Material, Lighting & Acoustic Curation',
    subtitle: 'Architectural envelopes that age with calm permanence',
    description:
      'For homeowners or builders with an existing structural shell, we author the complete surface palette—mineral lime plasters, quarry stone selection, glare-free 2700K architectural lighting, and acoustic treatment.',
    feeStructure: 'Fixed studio fee starting ₹4.5 L',
    typicalTimeline: '6 – 10 Weeks design & specification',
    deliverables: [
      'Physical in-studio material board with quarry & artisan contacts',
      'Reflected ceiling, switching & warm architectural lighting plan',
      'Acoustic glazing and soft-furnishing specification schedule',
      'Six scheduled on-site supervision visits during finishes',
    ],
  },
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    indexNo: '01',
    title: 'Site Measure & Spatial Brief',
    duration: 'Weeks 1 – 2',
    lead: 'Mihir Kulkarni',
    summary:
      'We walk the raw site or bungalow with you, record sun angles, cross-ventilation paths, and structural columns, and translate family routines into a disciplined spatial brief.',
    outputs: [
      'Laser-measured as-built floor plan & photo log',
      'Sun-path, heat-gain & daylighting diagnosis',
      'Preliminary budget band & milestone calendar',
    ],
  },
  {
    indexNo: '02',
    title: 'Monograph Concept & Material Tray',
    duration: 'Weeks 3 – 6',
    lead: 'Mihir Kulkarni & Tanvi Deshpande',
    summary:
      'Rather than glossy CGI renders that hide real textures, we present architectural plans alongside physical trays of slaked lime wash, honed stone slabs, teak profiles, and patinated brass.',
    outputs: [
      'Finalized spatial zoning & furniture layout plans',
      'Physical approved material & hardware specimen board',
      'Architectural mood elevations & lighting intent',
    ],
  },
  {
    indexNo: '03',
    title: 'Working Drawings & Fixed BOQ',
    duration: 'Weeks 7 – 10',
    lead: 'Rohan Joshi',
    summary:
      'Every electrical point, concealed AC drain, stone joint, and cabinet hinge is drawn to millimeter precision and priced in a transparent, line-item BOQ before demolition begins.',
    outputs: [
      'Good-for-Construction (GFC) civil, MEP & joinery drawings',
      'Locked line-item BOQ with zero hidden contractor markups',
      'Procurement schedule for stone lots and reclaimed timber',
    ],
  },
  {
    indexNo: '04',
    title: 'Turnkey Site Execution & Workshop Joinery',
    duration: 'Weeks 11 – 22',
    lead: 'Rohan Joshi & Tanvi Deshpande',
    summary:
      'Civil, waterproofing, stone laying, and lime plastering advance on site while bespoke teak cabinetry and brass fittings are fabricated simultaneously in our Sample District workshop.',
    outputs: [
      'Weekly site plumbline & quality sign-off reports',
      'Workshop mock-up inspections before site dispatch',
      'Stage-wise billing tied strictly to verified milestones',
    ],
  },
  {
    indexNo: '05',
    title: 'Lighting Calibration & Key Handover',
    duration: 'Weeks 23 – 26',
    lead: 'Full Studio Team',
    summary:
      'We commission evening lighting scenes, place custom drapery and furniture, complete a 60-point snag inspection, and hand over a bound Material & Maintenance Dossier.',
    outputs: [
      '60-point architectural snag clearance certificate',
      'Bound stone, timber & lime-plaster care dossier',
      '10-year joinery & waterproofing warranty certificate',
    ],
  },
];
