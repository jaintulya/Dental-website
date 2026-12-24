export type VehicleClassId = 'hatchback' | 'sedan' | 'suv' | 'coupe';

export type PackageId =
  | 'paint-correction'
  | 'ceramic-shield'
  | 'full-ppf'
  | 'track-pack-ppf';

export type GalleryCategory = 'All' | 'PPF' | 'Paint Correction' | 'Ceramic';

export interface VehicleClassOption {
  id: VehicleClassId;
  label: string;
  shortLabel: string;
  examples: string;
}

export interface ProtectionPackage {
  id: PackageId;
  code: string;
  name: string;
  subtitle: string;
  specBadge: string;
  warranty: string;
  bayDuration: string;
  featured?: boolean;
  pricing: Record<VehicleClassId, number>;
  deliverables: string[];
}

export interface ServiceOffering {
  id: string;
  code: string;
  title: string;
  spec: string;
  duration: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface ProtocolStage {
  step: string;
  title: string;
  instrument: string;
  description: string;
}

export interface TeamSpecialist {
  name: string;
  role: string;
  credential: string;
  focus: string;
}

export interface BayDossier {
  id: string;
  jobCode: string;
  vehicle: string;
  finish: string;
  category: Exclude<GalleryCategory, 'All'>;
  service: string;
  bayHours: string;
  specNote: string;
  image: string;
  imageAlt: string;
}

export const TARMAC_BRAND = {
  name: 'Apex Gloss Lab',
  shortName: 'Apex Gloss Lab',
  monogram: 'AG',
  tagline: 'Paint Correction, Self-Healing PPF & Ceramic Lab, Sample District',
  address: 'Bay 04, Shaheed Path Service Corridor, Gomti Nagar Extension, Sample District 226010',
  shortLocation: 'Bay 04 · Shaheed Path · Sample District',
  phoneDisplay: '+91 98000 00109',
  phoneHref: 'tel:+919800000109',
  whatsappNumber: '919800000109',
  email: 'bay@micronlab.sample.in',
  hours: 'Tue – Sun · 09:30 – 20:00 (Mon: Closed for Bay Filtration)',
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '/car-detailing/services' },
  { label: 'Packages', href: '/car-detailing/packages' },
  { label: 'Gallery', href: '/car-detailing/gallery' },
  { label: 'Book Bay', href: '/car-detailing/booking' },
] as const;

export const HERO_TELEMETRY = [
  {
    value: '190–200 µm',
    label: 'TPU PPF Thickness',
    detail: 'Self-healing aliphatic film',
  },
  {
    value: '2-Stage',
    label: 'Swirl Correction',
    detail: 'Ultrasonic depth-mapped',
  },
  {
    value: '9H',
    label: 'SiO2 Coating',
    detail: 'IR-cured quartz matrix',
  },
  {
    value: 'ISO-7',
    label: 'Dust-Controlled Bay',
    detail: 'Positive-pressure filtration',
  },
] as const;

export const VEHICLE_CLASSES: VehicleClassOption[] = [
  {
    id: 'hatchback',
    label: 'Hatchback / Compact',
    shortLabel: 'Hatchback',
    examples: 'VW Polo GT, i20 N Line, Mini Cooper, Nexon',
  },
  {
    id: 'sedan',
    label: 'Executive Sedan',
    shortLabel: 'Sedan',
    examples: 'Skoda Slavia, Virtus GT, BMW 3 Series, Mercedes C-Class',
  },
  {
    id: 'suv',
    label: 'Full-Size SUV',
    shortLabel: 'Full-Size SUV',
    examples: 'Toyota Fortuner, Jeep Meridian, Defender, BMW X5',
  },
  {
    id: 'coupe',
    label: 'Performance / Coupe',
    shortLabel: 'Performance',
    examples: 'BMW M340i, Porsche 718 Cayman, Audi RS5, AMG C43',
  },
];

export const PROTECTION_PACKAGES: ProtectionPackage[] = [
  {
    id: 'paint-correction',
    code: 'TIER 01',
    name: '2-Stage Paint Correction',
    subtitle: 'Swirl, haze & hard-water etch removal with ultrasonic clearcoat telemetry.',
    specBadge: '85–95% Defect Removal',
    warranty: '12-Month Gloss Audit',
    bayDuration: '2 Days in Bay',
    pricing: {
      hatchback: 18500,
      sedan: 24000,
      suv: 29500,
      coupe: 34000,
    },
    deliverables: [
      '42-point ultrasonic paint thickness map (before & after)',
      'Two-stage rotary cut + orbital jeweling polish',
      'Zero silicone fillers — verified under Scangrip CRI+ LEDs',
      'SiO2 polymer sealant & trim conditioning',
    ],
  },
  {
    id: 'ceramic-shield',
    code: 'TIER 02',
    name: '9H Ceramic Shield',
    subtitle: 'Single-stage gloss refinement sealed under dual-layer 9H SiO2 quartz.',
    specBadge: '9H Dual-Layer SiO2',
    warranty: '5-Year E-Warranty',
    bayDuration: '2–3 Days in Bay',
    pricing: {
      hatchback: 28000,
      sedan: 35000,
      suv: 44000,
      coupe: 49500,
    },
    deliverables: [
      'Iron fallout decontamination + clay bar preparation',
      '1-stage machine gloss enhancement across all panels',
      '2 layers of 9H SiO2 ceramic baked under short-wave IR',
      'Hydrophobic glass, wheel face & piano-black pillar seal',
    ],
  },
  {
    id: 'full-ppf',
    code: 'TIER 03 · FLAGSHIP',
    name: 'Full-Body 200 µm Gloss/Matte PPF',
    subtitle: 'Complete stone-chip armor in optical-grade gloss or stealth satin TPU.',
    specBadge: '190–200 µm Aliphatic TPU',
    warranty: '10-Year Film Warranty',
    bayDuration: '4–5 Days in Bay',
    featured: true,
    pricing: {
      hatchback: 118000,
      sedan: 148000,
      suv: 178000,
      coupe: 196000,
    },
    deliverables: [
      'Computer plotter-cut templates — zero blade on factory paint',
      'Wrapped edges on bonnet, fenders, doors & bumpers',
      'Heat-activated self-healing topcoat (gloss or satin stealth)',
      'Post-install 14-day edge inspection & ISO-7 bay sign-off',
    ],
  },
  {
    id: 'track-pack-ppf',
    code: 'TIER 04',
    name: 'Track-Pack Front PPF',
    subtitle: 'Targeted expressway & gravel impact armor for high-velocity frontal zones.',
    specBadge: '200 µm High-Impact Zone',
    warranty: '10-Year Film Warranty',
    bayDuration: '2 Days in Bay',
    pricing: {
      hatchback: 46000,
      sedan: 56000,
      suv: 68000,
      coupe: 76000,
    },
    deliverables: [
      'Full bonnet, front bumper & both front fenders in 200 µm TPU',
      'Headlamps, ORVM caps, A-pillars & leading roof strip',
      'Lower rocker panels & rear arch splash zones',
      '9H ceramic topcoat over remaining painted panels optional',
    ],
  },
];

export const SERVICES_LIST: ServiceOffering[] = [
  {
    id: 'paint-correction',
    code: 'LAB 01',
    title: 'Multi-Stage Paint Correction',
    spec: 'Ultrasonic Gauge · Scangrip CRI+ 96',
    duration: '16–28 Bay Hours',
    summary:
      'Every panel is mapped with an ultrasonic depth gauge before a pad touches clearcoat. We level wash swirls, dealership rotary holograms, and Sample District hard-water mineral etches permanently — never masked with glaze fillers.',
    highlights: [
      'Panel-by-panel micron reading ledger handed to the owner',
      'Dedicated German foam & microfiber pad systems per paint hardness',
      'IPA panel wipe inspection under 4500K–6500K colour-match lamps',
    ],
    image: '/assets/car-detailing/paint-after.jpg',
    imageAlt: 'Corrected mirror-gloss black clearcoat after two-stage polishing in Apex Gloss Lab bay',
  },
  {
    id: 'self-healing-ppf',
    code: 'LAB 02',
    title: 'Self-Healing 200 µm TPU PPF',
    spec: '190–200 µm Aliphatic TPU · Plotter-Cut',
    duration: '3–5 Days Enclosed',
    summary:
      'Engineered for Purvanchal and Agra–Sample District Expressway stone chips. Our optically clear gloss and stealth matte films are precision-cut on an in-house plotter and laid inside our ISO-7 positive-pressure bay with seamless wrapped edges.',
    highlights: [
      'Zero blades on paintwork — pattern-cut to exact vehicle VIN',
      'Self-healing elastomeric topcoat erases fine swirls with heat',
      'Non-yellowing UV inhibitors backed by a 10-year digital warranty',
    ],
    image: '/assets/car-detailing/ppf-apply.jpg',
    imageAlt: 'Technician applying precision-cut paint protection film inside enclosed bay',
  },
  {
    id: 'ceramic-architecture',
    code: 'LAB 03',
    title: '9H SiO2 Ceramic Architecture',
    spec: '9H Quartz Matrix · IR Lamp Cured',
    duration: '2–3 Days Enclosed',
    summary:
      'Chemical-resistant SiO2 quartz layers bonded to corrected clearcoat and baked under short-wave infrared lamps. Locks in liquid-glass depth while repelling road tar, bird droppings, and monsoon grime.',
    highlights: [
      '112°+ water contact angle for effortless touchless rinsing',
      'Dedicated high-temp caliper & alloy wheel ceramic options',
      'Annual decontamination maintenance washes at Bay 04',
    ],
    image: '/assets/car-detailing/led-tunnel-hero.jpg',
    imageAlt: 'Supercar finished in 9H ceramic coating under Apex Gloss Lab LED light tunnel',
  },
  {
    id: 'defect-diagnostics',
    code: 'LAB 04',
    title: 'Clearcoat Audit & Pre-Delivery Inspection',
    spec: '42-Point Paint Telemetry · 30 Min',
    duration: 'By Appointment',
    summary:
      'Before signing off on a new showroom delivery or choosing a protection package, bring your car into our LED inspection tunnel for an objective clearcoat audit, repaint check, and written protection roadmap.',
    highlights: [
      'Detects hidden transit resprays and factory orange-peel zones',
      'Clearcoat depth baseline recorded for future resale provenance',
      'Zero-obligation written estimate across PPF and ceramic tiers',
    ],
    image: '/assets/car-detailing/paint-before.jpg',
    imageAlt: 'Close-up of unpolished swirled dark automotive clearcoat under inspection light',
  },
];

export const BAY_PROTOCOL_STAGES: ProtocolStage[] = [
  {
    step: '01',
    title: 'Ultrasonic Audit & Scangrip Map',
    instrument: 'PosiTector 200 · CRI+ Tunnel',
    description:
      'We log 42 clearcoat thickness points across every panel, identify prior repaints or thin edges, and inspect defects under high-CRI LED banks.',
  },
  {
    step: '02',
    title: 'Chemical Decon & Plotter Pre-Cut',
    instrument: 'pH-Neutral Foam · Graphtec Plotter',
    description:
      'Two-bucket snow foam, iron fallout dissolution, and clay decontamination precede precision CNC pattern plotting matched to your exact chassis.',
  },
  {
    step: '03',
    title: 'ISO-7 Enclosed Correction & Install',
    instrument: 'Positive-Pressure Bay 04',
    description:
      'Dual-stage machine polishing, IPA wipe-down, and dust-free PPF or 9H SiO2 installation executed under controlled temperature and humidity.',
  },
  {
    step: '04',
    title: 'Short-Wave IR Curing & Handover',
    instrument: 'IR Bake · Digital E-Warranty',
    description:
      'Infrared curing locks ceramic bonds and PPF edge adhesion. Vehicles exit with a printed depth ledger, care kit briefing, and 14-day edge check.',
  },
];

export const TEAM_SPECIALISTS: TeamSpecialist[] = [
  {
    name: 'Armaan Siddiqui',
    role: 'Lead Paint Correction Specialist',
    credential: 'IDA Certified Detailer (CD-SV)',
    focus: 'Ultrasonic clearcoat mapping, wet-sanding texture leveling & German hard-clear compounding.',
  },
  {
    name: 'Gurpreet Gill',
    role: 'PPF Master Installer',
    credential: '11+ Years Aliphatic TPU Specialist',
    focus: 'Seamless wrapped-edge full-body installs, stealth matte conversions & complex aero bumpers.',
  },
  {
    name: 'Pratik Srivastava',
    role: 'Bay Operations Manager',
    credential: 'ISO-7 Cleanroom & QC Lead',
    focus: 'Bay scheduling, short-wave IR curing verification, warranty registration & client handovers.',
  },
];

export const BAY_DOSSIERS: BayDossier[] = [
  {
    id: 'dossier-m340i',
    jobCode: 'JOB #T91-408',
    vehicle: 'BMW M340i xDrive',
    finish: 'Black Sapphire Metallic',
    category: 'PPF',
    service: 'Full-Body 200 µm Gloss PPF',
    bayHours: '42 Bay Hours',
    specNote: 'Wrapped bonnet & M-Sport bumper edges · 10-yr warranty',
    image: '/assets/car-detailing/led-tunnel-hero.jpg',
    imageAlt: 'Dark performance coupe inside Apex Gloss Lab LED light tunnel after full-body PPF',
  },
  {
    id: 'dossier-cayman',
    jobCode: 'JOB #T91-412',
    vehicle: 'Porsche 718 Cayman',
    finish: 'Jet Black Metallic',
    category: 'PPF',
    service: 'Track-Pack Front 200 µm TPU + 9H Rear',
    bayHours: '26 Bay Hours',
    specNote: 'Plotter-cut aero ducts · Zero blade contact',
    image: '/assets/car-detailing/ppf-apply.jpg',
    imageAlt: 'Master installer laying optical TPU paint protection film on hood and fender',
  },
  {
    id: 'dossier-eclass',
    jobCode: 'JOB #T91-419',
    vehicle: 'Mercedes-Benz E 350d',
    finish: 'Obsidian Black',
    category: 'Paint Correction',
    service: '2-Stage Swirl Correction + 9H Ceramic',
    bayHours: '22 Bay Hours',
    specNote: 'Clearcoat 108 µm → 105 µm · 94% swirl elimination',
    image: '/assets/car-detailing/paint-after.jpg',
    imageAlt: 'Mirror-clarity black automotive panel after two-stage paint correction',
  },
  {
    id: 'dossier-fortuner',
    jobCode: 'JOB #T91-425',
    vehicle: 'Toyota Fortuner Legender',
    finish: 'Attitude Black',
    category: 'Ceramic',
    service: 'Hard-Water Etch Correction + 9H Shield',
    bayHours: '20 Bay Hours',
    specNote: 'Dual-layer SiO2 IR-cured · Glass & alloy seal',
    image: '/assets/car-detailing/paint-before.jpg',
    imageAlt: 'Pre-correction swirled dark paint baseline documented in Apex Gloss Lab audit',
  },
];

export const PACKAGE_FAQS = [
  {
    question: 'Do you cut PPF directly on the car paint?',
    answer:
      'Never. All templates are precision-cut off-vehicle on our in-house plotter matched to your exact model and trim, with extended tabs added digitally so edges wrap cleanly behind panels.',
  },
  {
    question: 'How much clearcoat is removed during 2-Stage Paint Correction?',
    answer:
      'Typically only 2 to 4 µm out of a 40–55 µm factory clearcoat layer. We record 42 ultrasonic readings before and after correction so you have permanent proof of clearcoat safety.',
  },
  {
    question: 'Should I choose Full-Body PPF or 9H Ceramic Coating for a new car?',
    answer:
      'PPF (190–200 µm TPU) stops physical stone chips, highway gravel, and parking scuffs. 9H Ceramic Coating excels at chemical resistance, UV gloss, and hydrophobic ease of washing. Many Sample District owners pair Track-Pack Front PPF with 9H Ceramic on the remaining panels.',
  },
  {
    question: 'How long does my vehicle stay inside Bay 04?',
    answer:
      'Paint correction and 9H Ceramic packages require 2–3 days including infrared curing. Full-body PPF requires 4–5 days so every wrapped edge sets inside our dust-controlled ISO-7 bay.',
  },
] as const;

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/**
 * Legacy type & data compatibility exports so untouched `components/auto/*`
 * files continue to type-check during repository-wide `tsc --noEmit`.
 * All values reflect Apex Gloss Lab exclusively.
 */
export type VehicleClassKey = 'hatchback' | 'sedan' | 'suv' | 'luxury';

export const AUTO_DATA = {
  brand: TARMAC_BRAND.name,
  address: TARMAC_BRAND.address,
  hours: TARMAC_BRAND.hours,
  phoneDisplay: TARMAC_BRAND.phoneDisplay,
  phoneHref: TARMAC_BRAND.phoneHref,
  whatsappNumber: TARMAC_BRAND.whatsappNumber,
  email: TARMAC_BRAND.email,
  copyrightYear: '2026',
  masterDetailer: TEAM_SPECIALISTS[0].name,
  masterCredential: TEAM_SPECIALISTS[0].credential,
  vehicleClasses: VEHICLE_CLASSES.map((vc) => ({
    key: (vc.id === 'coupe' ? 'luxury' : vc.id) as VehicleClassKey,
    label: vc.label,
    examples: vc.examples,
  })),
  packages: PROTECTION_PACKAGES.map((pkg) => ({
    id: pkg.id as string,
    name: pkg.name,
    tagline: pkg.code,
    summary: pkg.subtitle,
    micronSpec: {
      hatchback: pkg.specBadge,
      sedan: pkg.specBadge,
      suv: pkg.specBadge,
      luxury: pkg.specBadge,
    } as Record<VehicleClassKey, string>,
    eWarranty: pkg.warranty,
    bayDuration: {
      hatchback: pkg.bayDuration,
      sedan: pkg.bayDuration,
      suv: pkg.bayDuration,
      luxury: pkg.bayDuration,
    } as Record<VehicleClassKey, string>,
    popular: Boolean(pkg.featured),
    pricing: {
      hatchback: pkg.pricing.hatchback,
      sedan: pkg.pricing.sedan,
      suv: pkg.pricing.suv,
      luxury: pkg.pricing.coupe,
    } as Record<VehicleClassKey, number>,
    inclusions: pkg.deliverables,
  })),
  processSteps: BAY_PROTOCOL_STAGES.map((stage) => ({
    step: stage.step,
    title: stage.title,
    detail: stage.description,
  })),
  galleryBuilds: BAY_DOSSIERS.map((d) => ({
    id: d.id,
    carModel: d.vehicle,
    paintColor: d.finish,
    serviceTag: d.category,
    specSummary: d.service,
    bayHours: d.bayHours,
    notes: d.specNote,
    vehicleClass: 'luxury' as VehicleClassKey,
    image: d.image,
    imageAlt: d.imageAlt,
  })),
};
