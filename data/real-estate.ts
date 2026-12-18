export interface RealEstateListing {
  slug: string;
  title: string;
  type: 'Gated Villa' | 'Sky Residence' | 'Duplex Penthouse' | 'Courtyard Plot';
  neighborhood: 'Ambli–Bopal' | 'Sindhu Bhavan Road' | 'Science City' | 'Thaltej';
  priceCr: number;
  priceDisplay: string;
  config: string;
  carpetSqFt: string;
  superBuiltUpSqFt: string;
  facing: string;
  possession: 'Ready Possession' | 'Early 2027 Handover' | 'Under Construction';
  summary: string;
  highlights: string[];
  floorBreakdown: { level: string; spaces: string }[];
  image: string;
  gallery: string[];
  imageAlt: string;
}

export const REALTY_DATA = {
  brand: 'Aura Realty',
  neighborhood: 'Ambli–Bopal',
  city: 'Ahmedabad',
  address: 'Level 03, Brasswood Pavilion, Ambli–Bopal Road, Ahmedabad',
  phoneDisplay: '+91 98000 00105',
  phoneHref: 'tel:+919800000105',
  whatsappNumber: '919800000105',
  email: 'mandates@aurarealty.in',
  hours: 'Private Gallery Viewings: Tue to Sun, 10:30 AM – 7:00 PM',

  listings: [
    {
      slug: 'verandah-sandstone-villa-ambli',
      title: 'The Verandah Sandstone Villa',
      type: 'Gated Villa',
      neighborhood: 'Ambli–Bopal',
      priceCr: 11.4,
      priceDisplay: '₹11.40 Cr',
      config: '5 BHK · Double-Height Courtyard',
      carpetSqFt: '4,820 sq. ft.',
      superBuiltUpSqFt: '7,450 sq. ft.',
      facing: 'East Entry · North Lawn',
      possession: 'Ready Possession',
      summary:
        'A low-density gated bungalow off Ambli Road pairing warm Dholpur sandstone cladding with shaded veranda colonnades, private lap pool, and dedicated parents’ ground suite.',
      highlights: [
        'Private 42-ft lap court shaded by neem canopy',
        'Two-car enclosed basement bay + EV charging conduit',
        'Italian travertine living pavilion with 22-ft void',
        'Zero-brokerage buyer representation on developer mandate',
      ],
      floorBreakdown: [
        { level: 'Ground Floor', spaces: 'Double-height foyer, formal drawing room, courtyard dining, guest/parents’ suite, wet kitchen' },
        { level: 'First Floor', spaces: 'Master bedroom overlooking lawn, two children suites, quiet study library' },
        { level: 'Terrace Deck', spaces: 'Covered pergola lounge & solar utility enclosure' },
      ],
      image: '/assets/real-estate/villa-exterior.jpg',
      gallery: [
        '/assets/real-estate/villa-exterior.jpg',
        '/assets/real-estate/hero.jpg',
        '/assets/real-estate/interior-living.jpg',
      ],
      imageAlt: 'Sunlit sandstone contemporary bungalow villa with glass courtyard',
    },
    {
      slug: 'twilight-sky-villa-sindhu-bhavan',
      title: 'Belvedere Sky Villa',
      type: 'Duplex Penthouse',
      neighborhood: 'Sindhu Bhavan Road',
      priceCr: 7.85,
      priceDisplay: '₹7.85 Cr',
      config: '4 BHK Duplex · 270° Sunset Terrace',
      carpetSqFt: '3,650 sq. ft.',
      superBuiltUpSqFt: '5,900 sq. ft.',
      facing: 'West Sunset Promenade',
      possession: 'Early 2027 Handover',
      summary:
        'Private keycard lift opening straight into a double-volume living deck high above Sindhu Bhavan Boulevard with cantilever balcony overhangs.',
      highlights: [
        'Direct elevator vestibule privacy (1 residence per floorplate)',
        'Acoustic double-glazed curtain wall glazing',
        'Dedicated home cinema room & staff utility quarters',
        'Walkable access to international schools & dining',
      ],
      floorBreakdown: [
        { level: 'Lower Sky Level', spaces: 'Lift foyer, cantilevered sky deck, show kitchen, guest suite' },
        { level: 'Upper Sky Level', spaces: 'Primary bedroom terrace, two kids suites, family den' },
      ],
      image: '/assets/real-estate/hero.jpg',
      gallery: [
        '/assets/real-estate/hero.jpg',
        '/assets/real-estate/villa-exterior.jpg',
        '/assets/real-estate/interior-living.jpg',
      ],
      imageAlt: 'Architectural twilight sky residence reflecting over lap pool',
    },
    {
      slug: 'limestone-park-residence-thaltej',
      title: 'Aurelia Park-Facing Residence',
      type: 'Sky Residence',
      neighborhood: 'Thaltej',
      priceCr: 4.9,
      priceDisplay: '₹4.90 Cr',
      config: '4 BHK · All-Corner Natural Ventilation',
      carpetSqFt: '2,680 sq. ft.',
      superBuiltUpSqFt: '4,350 sq. ft.',
      facing: 'North-East Corner',
      possession: 'Ready Possession',
      summary:
        'Thoughtfully proportioned all-corner residence bordering mature community gardens in Thaltej, crafted for multi-generational joint families.',
      highlights: [
        'Unobstructed three-side greenery & cross-breeze geometry',
        'VRV climate zoning across all rooms',
        '2.5-acre vehicle-free landscaped central podium',
        'Three covered allotted basement bays',
      ],
      floorBreakdown: [
        { level: 'Single Plate', spaces: 'Foyer, wide formal lounge, puja alcove, 4 en-suite bedrooms, dry yard' },
      ],
      image: '/assets/real-estate/interior-living.jpg',
      gallery: [
        '/assets/real-estate/interior-living.jpg',
        '/assets/real-estate/hero.jpg',
      ],
      imageAlt: 'Expansive contemporary limestone living residence overlooking park',
    },
    {
      slug: 'solstice-courtyard-home-science-city',
      title: 'Solstice Courtyard Home',
      type: 'Gated Villa',
      neighborhood: 'Science City',
      priceCr: 6.2,
      priceDisplay: '₹6.20 Cr',
      config: '4 BHK Twin Bungalow · Internal Lightwell',
      carpetSqFt: '3,120 sq. ft.',
      superBuiltUpSqFt: '4,880 sq. ft.',
      facing: 'East Entry',
      possession: 'Under Construction',
      summary:
        'Clean modern brickwork and concrete canopy twin bungalow anchored around an open central tulsi courtyard bringing filtered northern light inside.',
      highlights: [
        'Biophilic central atrium with operable skylight louvres',
        'Private side sit-out lawn & outdoor utility deck',
        'Close to S.P. Ring Road & Metro link corridors',
      ],
      floorBreakdown: [
        { level: 'Ground & First', spaces: 'Atrium living, formal dining, 4 bedrooms, open star terrace' },
      ],
      image: '/assets/real-estate/villa-exterior.jpg',
      gallery: [
        '/assets/real-estate/villa-exterior.jpg',
        '/assets/real-estate/interior-living.jpg',
      ],
      imageAlt: 'Modern daylight gated bungalow with sandstone facade',
    },
  ] as RealEstateListing[],

  neighborhoods: [
    {
      name: 'Ambli–Bopal Corridor',
      profile: 'Ultra-Low Density Villas & Farm Estates',
      avgBand: '₹12,500 – ₹17,500 / sq.ft.',
      note: 'Tree-lined avenues preferred by industrial families seeking large independent land parcels.',
    },
    {
      name: 'Sindhu Bhavan Road',
      profile: 'Flagship Sky Towers & Penthouses',
      avgBand: '₹11,000 – ₹15,500 / sq.ft.',
      note: 'West Ahmedabad’s active social spine with direct connectivity to S.G. Highway and boutique retail.',
    },
    {
      name: 'Thaltej & Shilaj Edge',
      profile: 'Family Park-Facing 4 & 5 BHK Plates',
      avgBand: '₹9,500 – ₹13,000 / sq.ft.',
      note: 'Balanced access to hospitals, top IB/CBSE campuses, and peaceful residential pockets.',
    },
    {
      name: 'Science City Enclave',
      profile: 'Emerging Gated Bungalow Townships',
      avgBand: '₹8,500 – ₹11,800 / sq.ft.',
      note: 'Strong capital appreciation zone driven by wide town-planning roads and modern infrastructure.',
    },
  ],
};
