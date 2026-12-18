export interface InteriorProject {
  slug: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Hospitality';
  location: string;
  areaSqFt: string;
  year: string;
  brief: string;
  spatialConcept: string;
  materialsUsed: string[];
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export interface MaterialSpec {
  id: string;
  name: string;
  origin: string;
  finish: string;
  bestApplied: string;
  careNote: string;
  swatchHex: string;
}

export const INTERIORS_DATA = {
  brand: 'Aura Interiors',
  neighborhood: 'Thaltej',
  city: 'Ahmedabad',
  address: 'Studio 02, Travertine House, Hebatpur–Thaltej Road, Ahmedabad',
  phoneDisplay: '+91 98000 00106',
  phoneHref: 'tel:+919800000106',
  whatsappNumber: '919800000106',
  email: 'studio@aurainteriors.in',
  hours: 'Studio Consultations by Appointment: Mon to Sat, 10:30 AM – 6:30 PM',

  projects: [
    {
      slug: 'house-of-filtered-light-ambli',
      title: 'House of Filtered Light',
      category: 'Residential',
      location: 'Ambli, Ahmedabad',
      areaSqFt: '5,400 sq. ft.',
      year: 'Residential Monograph · 01',
      brief:
        'Transform a raw west-facing concrete bungalow shell into a cool, dust-resistant family home anchored around lime plaster and teak.',
      spatialConcept:
        'Stripped decorative false ceilings back to expose crisp 11-foot slabs, introducing slatted Burma teak screens to tame sharp afternoon Gujarat glare.',
      materialsUsed: [
        'Hand-trowelled micro-lime plaster',
        'Unfilled honed beige travertine',
        'Brushed natural Burmese teak',
      ],
      deliverables: [
        'Complete civil re-planning & electrical layouts',
        'Custom joinery shop drawings & hardware schedule',
        'On-site soft furnishings & art curation',
      ],
      image: '/assets/interior-design/hero.jpg',
      imageAlt: 'Sunlit minimalist living room crafted in limestone and warm teak',
    },
    {
      slug: 'sindhu-bhavan-timber-penthouse',
      title: 'Timber & Clay Sky Loft',
      category: 'Residential',
      location: 'Sindhu Bhavan Road',
      areaSqFt: '3,850 sq. ft.',
      year: 'Residential Monograph · 02',
      brief:
        'Open a compartmentalized 4-BHK builder apartment into an entertainer’s island kitchen and calm library suite.',
      spatialConcept:
        'Merged two enclosed utility bays into a monolithic oak-and-stone culinary bar flowing seamlessly onto the west verandah.',
      materialsUsed: [
        'Smoked white oak veneer cabinetry',
        'Leathered Kota & Pietra Grey stone',
        'Oxidized bronze pantry hardware',
      ],
      deliverables: [
        'Kitchen island stone fabrication',
        'Integrated cove circadian lighting automation',
        'Bespoke modular wardrobe execution',
      ],
      image: '/assets/interior-design/kitchen-timber.jpg',
      imageAlt: 'Minimalist wood and stone kitchen island in bright daylight',
    },
    {
      slug: 'navrangpura-foundry-office',
      title: 'Navrangpura Architectural Office',
      category: 'Commercial',
      location: 'Navrangpura, Ahmedabad',
      areaSqFt: '2,900 sq. ft.',
      year: 'Commercial Monograph · 03',
      brief:
        'Design an acoustic, hospital-quiet private family office and material library that eschews sterile corporate glass cubicles.',
      spatialConcept:
        'Curved linen acoustic partitions, monolithic terrazzo worktables, and soft museum gallery track washers.',
      materialsUsed: [
        'Poured terrazzo work counters',
        'Belgian bouclé upholstery',
        'Acoustic mineral wool wall felts',
      ],
      deliverables: [
        'Acoustic partition detailing',
        'Custom conference table carpentry',
        'Task & ambient dimming architecture',
      ],
      image: '/assets/interior-design/suite-minimal.jpg',
      imageAlt: 'Calm quiet luxury bedroom and lounge room in warm ivory tones',
    },
    {
      slug: 'courtyard-wellness-pavilion',
      title: 'Bodakdev Stone Retreat Suite',
      category: 'Hospitality',
      location: 'Bodakdev, Ahmedabad',
      areaSqFt: '4,200 sq. ft.',
      year: 'Hospitality Monograph · 04',
      brief:
        'Create a tactile sensory suite combining private bathing courts, wet stone surfaces, and warm ambient wall grazers.',
      spatialConcept:
        'Floor-to-ceiling seamless travertine planes avoiding busy tile grout lines, paired with concealed brass spouts.',
      materialsUsed: [
        'Honed sand travertine slabs',
        'Waterproof Tadelakt Moroccan plaster',
        'Brushed satin brass fittings',
      ],
      deliverables: [
        'Wet-zone waterproofing & stone miter detailing',
        'Zero-glare 2700K hospitality lighting',
        'Turnkey contractor supervision',
      ],
      image: '/assets/interior-design/living-stone.jpg',
      imageAlt: 'Monolithic stone bath and serene architectural sanctuary',
    },
  ] as InteriorProject[],

  materials: [
    {
      id: 'lime',
      name: 'Hand-Trowelled Lime Plaster',
      origin: 'Natural Slaked Lime & Marble Dust',
      finish: 'Velvety matte mineral movement with breathability',
      bestApplied: 'Living volumes, double-height foyers, bedroom headwalls',
      careNote: 'Zero synthetic VOC smell; ages cleanly and regulates wall coolness.',
      swatchHex: '#DFD8CC',
    },
    {
      id: 'travertine',
      name: 'Honed Unfilled Travertine',
      origin: 'Quarried Sedimentary Limestone',
      finish: 'Soft dry matte grain that stays cool barefoot in Gujarat summers',
      bestApplied: 'Verandahs, formal dining floors, vanity monoliths',
      careNote: 'Penetrating fluoropolymer sealer protects against tea & coffee rings.',
      swatchHex: '#C7B8A1',
    },
    {
      id: 'teak',
      name: 'Kiln-Seasoned Burma Teak',
      origin: 'Reclaimed Structural Joinery Timber',
      finish: 'Hand-rubbed linseed & beeswax natural satin oil',
      bestApplied: 'Louvre screens, bespoke dining tables, fluted library doors',
      careNote: 'Avoids thick plastic polyurethane glare; repairs spotlessly.',
      swatchHex: '#6F4E37',
    },
    {
      id: 'bronze',
      name: 'Living Brushed Bronze',
      origin: 'Solid Sand-Cast Hardware Alloy',
      finish: 'Warm muted metallic hairline polish without lacquer coating',
      bestApplied: 'Pivot handles, custom mirror inlays, kitchen plinths',
      careNote: 'Gradually deepens with hand contact to develop quiet patina.',
      swatchHex: '#7A5D41',
    },
  ] as MaterialSpec[],

  processPhases: [
    {
      num: '01',
      title: 'Brief & Spatial Measure',
      duration: 'Weeks 1–2',
      summary: 'Laser site measurement, sunlight path audit, family habits workshop, and transparent turnkey cost range alignment.',
    },
    {
      num: '02',
      title: 'Concept, Material Board & 3D',
      duration: 'Weeks 3–6',
      summary: 'Physical tray of stone, timber, linen, and paint samples inspected under natural daylight alongside photoreal 3D studies.',
    },
    {
      num: '03',
      title: 'Working Drawings & BOQ',
      duration: 'Weeks 7–10',
      summary: 'Good-for-construction electrical, HVAC, plumbing, ceiling, and joinery shop drawings with itemized vendor BOQ.',
    },
    {
      num: '04',
      title: 'Site Craft & Millwork Fabrication',
      duration: 'Months 3–7',
      summary: 'Weekly architect site inspections checking stone miters, plaster drying cycles, and factory wardrobe tolerances.',
    },
    {
      num: '05',
      title: 'Styling, Art & Key Handover',
      duration: 'Final 2 Weeks',
      summary: 'Linen dressing, lighting scene calibration, snag-list closure, and organized as-built manual handover.',
    },
  ],
};
