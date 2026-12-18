export type VehicleClassKey = 'hatchback' | 'sedan' | 'suv' | 'luxury';

export interface AutoPackage {
  id: string;
  name: string;
  warrantyNote: string;
  cureTime: string;
  summary: string;
  pricing: Record<VehicleClassKey, number>;
  inclusions: string[];
  popular?: boolean;
}

export interface AutoServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  image: string;
  imageAlt: string;
}

export const AUTO_DATA = {
  brand: 'Aura Auto Studio',
  neighborhood: 'S.G. Highway',
  city: 'Ahmedabad',
  address: 'Bay 04, Carbon Court, Near Rajpath Club, S.G. Highway, Ahmedabad',
  phoneDisplay: '+91 98000 00109',
  phoneHref: 'tel:+919800000109',
  whatsappNumber: '919800000109',
  email: 'bay@auraautostudio.in',
  hours: 'Studio Bays Open: Mon to Sat, 9:30 AM – 8:00 PM · Sunday By Booking',

  vehicleClasses: [
    { key: 'hatchback', label: 'Hatch / Compact' },
    { key: 'sedan', label: 'Executive Sedan' },
    { key: 'suv', label: 'Full-Size SUV' },
    { key: 'luxury', label: 'Luxury / Sports' },
  ] as { key: VehicleClassKey; label: string }[],

  packages: [
    {
      id: 'ceramic-9h',
      name: '2-Stage Correction + 9H Ceramic Armor',
      warrantyNote: 'Up to 3 Years Coating Care',
      cureTime: '36 Hours IR Curing',
      summary:
        'Decontaminates showroom micro-marring via rotary & DA polishing before locking deep candy gloss with hydrophobic SiO2 armor.',
      pricing: { hatchback: 18500, sedan: 22500, suv: 26500, luxury: 34000 },
      inclusions: [
        'Iron fallout & clay decontamination wash',
        'Two-stage swirl & hologram correction',
        '9H ceramic barrier on body panels + trim + glass',
        'Quarterly pH-neutral maintenance wash schedule',
      ],
    },
    {
      id: 'self-heal-ppf',
      name: 'Full-Body Self-Healing TPU PPF',
      warrantyNote: '7 Years Non-Yellowing Film Spec',
      cureTime: '4–5 Days Dust-Free Bay',
      popular: true,
      summary:
        'Precision plotter-cut 190-micron optical TPU film wrapped seamlessly into panel edges to stop gravel stone chips and highway scratches.',
      pricing: { hatchback: 78000, sedan: 94000, suv: 112000, luxury: 148000 },
      inclusions: [
        'Plotter-cut patterns (minimal blade-on-paint risk)',
        'Wrapped edges on bonnet, fenders, bumpers & doors',
        'Heat-activated self-healing topcoat',
        'Complimentary ceramic top seal over film',
      ],
    },
    {
      id: 'interior-concours',
      name: 'Cabin Leather & Paint Refresh',
      warrantyNote: 'Single Visit Revival',
      cureTime: '1 Full Studio Day',
      summary:
        'Engine bay dressing, pH-neutral matte leather conditioning (zero greasy shine), AC duct ozone sanitization, and 1-stage gloss enhancement.',
      pricing: { hatchback: 7500, sedan: 9200, suv: 11500, luxury: 15500 },
      inclusions: [
        'Matte OEM-finish leather & Alcantara cleaning',
        'Steam extraction of carpets & seat bolsters',
        'Single-stage gloss machine polish + sealant',
      ],
    },
  ] as AutoPackage[],

  services: [
    {
      id: 'ppf',
      title: 'Optical TPU Paint Protection Film',
      subtitle: '190-Micron Gloss or Stealth Satin',
      description:
        'Engineered against Gujarat highway gravel, door dings, and harsh UV yellowing using plotter-cut patterns and tucked edges.',
      specs: ['190 microns thickness', 'Self-healing topcoat', 'UV stabilized adhesive'],
      image: '/assets/car-detailing/ppf-apply.jpg',
      imageAlt: 'Technician polishing and applying protection film inside detailing bay',
    },
    {
      id: 'correction',
      title: 'Multi-Stage Swirl & Paint Correction',
      subtitle: 'Micron-Measured Clearcoat Leveling',
      description:
        'Ultrasonic paint thickness mapping before compounding and jeweling to safely remove spider-web wash swirls without thinning clearcoat.',
      specs: ['Ultrasonic depth gauges', 'Zero silicone fillers', 'Inspection under Scangrip CRI+'],
      image: '/assets/car-detailing/paint-after.jpg',
      imageAlt: 'Mirror-gloss black hood reflection after ceramic correction',
    },
    {
      id: 'studio-wash',
      title: 'Cabin Restoration & Alloy Armor',
      subtitle: 'Matte Factory Interior Feel',
      description:
        'Calipers, wheel barrels, suede headliners, and Nappa perforated seats restored cleanly without shiny silicone dressing.',
      specs: ['pH-neutral chemistry', 'Alloy ceramic heat shield', 'Ozone odor neutralization'],
      image: '/assets/car-detailing/hero.jpg',
      imageAlt: 'Black sports coupe under precision overhead lighting inside studio bay',
    },
  ] as AutoServiceItem[],

  processSteps: [
    { step: '01', title: 'Ultrasound Paint Audit', detail: 'Every panel’s clearcoat thickness is mapped under daylight & 4500K LED bays.' },
    { step: '02', title: 'Chemical Decontamination', detail: 'Two-bucket wash, tar dissolver, and synthetic clay lift embedded iron rail dust.' },
    { step: '03', title: 'Dust-Controlled Masking', detail: 'Trim rubber and textured plastics isolated prior to rotary/dual-action cutting.' },
    { step: '04', title: 'IR Baking & QC Handover', detail: 'Infrared lamps bake ceramic coatings evenly inside temperature-stabilized bays.' },
  ],
};
