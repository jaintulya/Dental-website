export type PropertyType = 'Bungalow' | 'Courtyard Villa' | 'Penthouse' | 'Plot';

export type NeighborhoodName =
  | 'Napier Town'
  | 'Civil Lines'
  | 'Vijay Nagar'
  | 'Tilhari';

export type BudgetBracketId = 'all' | 'under-1cr' | '1cr-2.5cr' | 'above-2.5cr';

export interface PropertyImage {
  src: string;
  alt: string;
  caption: string;
}

export interface PropertySpec {
  label: string;
  value: string;
}

export interface PropertyListing {
  slug: string;
  mandateCode: string;
  title: string;
  subtitle: string;
  neighborhood: NeighborhoodName;
  microLocation: string;
  type: PropertyType;
  priceDisplay: string;
  priceInr: number;
  pricePerSqFt: string;
  areaDisplay: string;
  plotOrCarpet: string;
  configuration: string;
  facing: string;
  possession: string;
  reraId: string;
  tenure: string;
  featured?: boolean;
  summary: string;
  architecturalNotes: string[];
  floorBreakdown: { level: string; details: string }[];
  dueDiligence: string[];
  heroImage: PropertyImage;
  gallery: PropertyImage[];
}

export interface NeighborhoodProfile {
  slug: string;
  name: NeighborhoodName;
  zone: string;
  avgPricePerSqFt: string;
  priceTrend: string;
  typologies: string;
  livabilityIndex: string;
  greenCover: string;
  connectivity: string;
  overview: string;
  landmarks: string[];
}

export interface AdvisorMember {
  name: string;
  role: string;
  credential: string;
  focus: string;
  bio: string;
}

export const VERANDAH_PLINTH = {
  name: 'Skyline Atelier',
  shortName: 'Skyline Atelier',
  monogram: 'SA',
  tagline: 'Bespoke Residential & Heritage Brokerage, Sample District',
  address: '11, Napier Town Main Road, Sample District 482001',
  city: 'Sample District, Madhya Pradesh',
  phoneDisplay: '+91 98000 00105',
  phoneHref: 'tel:+919800000105',
  whatsappNumber: '919800000105',
  email: 'advisory@plinth08.sample.in',
  reraRegistration: 'MP-RERA-A-JBP-25-0418',
  officeHours: 'Mon – Sat · 10:00 AM – 6:30 PM',
  appointmentNote: 'Accompanied private viewings by prior confirmation only.',
  activeMandateSummary: '06 Active Mandates · Napier Town & Civil Lines',
} as const;

export const PROPERTY_TYPES: PropertyType[] = [
  'Bungalow',
  'Courtyard Villa',
  'Penthouse',
  'Plot',
];

export const NEIGHBORHOOD_NAMES: NeighborhoodName[] = [
  'Napier Town',
  'Civil Lines',
  'Vijay Nagar',
  'Tilhari',
];

export const BUDGET_BRACKETS: { id: BudgetBracketId; label: string }[] = [
  { id: 'all', label: 'All Budgets' },
  { id: 'under-1cr', label: 'Under ₹1 Cr' },
  { id: '1cr-2.5cr', label: '₹1 Cr – ₹2.5 Cr' },
  { id: 'above-2.5cr', label: 'Above ₹2.5 Cr' },
];

export function matchesBudgetBracket(
  priceInr: number,
  bracket: BudgetBracketId
): boolean {
  if (bracket === 'all') return true;
  if (bracket === 'under-1cr') return priceInr < 10_000_000;
  if (bracket === '1cr-2.5cr')
    return priceInr >= 10_000_000 && priceInr <= 25_000_000;
  if (bracket === 'above-2.5cr') return priceInr > 25_000_000;
  return true;
}

export const PROPERTIES: PropertyListing[] = [
  {
    slug: 'napier-town-banyan-verandah-bungalow',
    mandateCode: 'VP-01',
    title: 'The Banyan Verandah Bungalow',
    subtitle: 'Restored 1968 double-verandah residence on a freehold corner plot',
    neighborhood: 'Napier Town',
    microLocation: 'Off Russel Chowk, Napier Town',
    type: 'Bungalow',
    priceDisplay: '₹4.25 Cr',
    priceInr: 42_500_000,
    pricePerSqFt: '₹9,140 / sq.ft.',
    areaDisplay: '4,650 sq.ft. Plot',
    plotOrCarpet: '4,650 sq.ft. Plot · 3,420 sq.ft. Built-up',
    configuration: '5 BHK Independent',
    facing: 'East Facing',
    possession: 'Immediate Freehold',
    reraId: 'MP-RERA-P-JBP-25-1042',
    tenure: 'Freehold Clear Title (30-Year Chain Verified)',
    featured: true,
    summary:
      'Set behind mature neem and champa trees on a quiet avenue in Napier Town, this restored independent bungalow pairs a 14-foot shaded lime-plaster verandah with Burma-teak louvered shutters, Kota stone floors, and a private rear kitchen garden.',
    architecturalNotes: [
      'Deep perimeter verandahs cut peak Sample District summer heat gain while framing direct views onto a 1,400 sq.ft. walled front lawn.',
      'Original 12-foot ceiling heights preserved across the formal drawing and dining bays, paired with concealed modern VRV air-conditioning.',
      'Separate staff quarters, covered three-car bay, and a 12,000-litre rainwater harvesting recharge pit integrated beneath the drive.',
    ],
    floorBreakdown: [
      {
        level: 'Ground Level',
        details:
          'Wrap-around verandah, formal drawing room, 10-seater dining bay, two en-suite bedrooms, teak modular kitchen, utility court, and front lawn.',
      },
      {
        level: 'Upper Level',
        details:
          'Three sunlit bedrooms with cross-ventilation, family library lounge, and a 650 sq.ft. north-facing shaded terrace.',
      },
    ],
    dueDiligence: [
      '30-year non-encumbrance certificate vetted by Advocate Pradeep Dubey',
      'Sample District Municipal Corporation diversion & updated property tax receipts',
      'Sanctioned structural restoration drawings & water/power load transfer ready',
    ],
    heroImage: {
      src: '/assets/real-estate/jabalpur-bungalow.jpg',
      alt: 'The Banyan Verandah Bungalow facade with deep shaded verandah and garden in Napier Town, Sample District',
      caption: 'South-east elevation with deep colonnaded verandah and private lawn',
    },
    gallery: [
      {
        src: '/assets/real-estate/jabalpur-bungalow.jpg',
        alt: 'Front architectural view of The Banyan Verandah Bungalow in Napier Town',
        caption: '01 · Heritage front elevation and shaded verandah plinth',
      },
      {
        src: '/assets/real-estate/interior-living.jpg',
        alt: 'Sunlit formal living room with natural stone flooring and timber accents',
        caption: '02 · Formal drawing bay with 12-foot ceiling and natural daylight',
      },
      {
        src: '/assets/real-estate/villa-exterior.jpg',
        alt: 'Garden court and rear architectural wing of the residence',
        caption: '03 · Private rear garden wing and stone terrace threshold',
      },
    ],
  },
  {
    slug: 'civil-lines-teak-courtyard-villa',
    mandateCode: 'VP-02',
    title: 'Civil Lines Teak Courtyard Villa',
    subtitle: 'Contemporary brick-and-stone residence organized around a central light court',
    neighborhood: 'Civil Lines',
    microLocation: 'Near South Civil Lines Ridge',
    type: 'Courtyard Villa',
    priceDisplay: '₹2.95 Cr',
    priceInr: 29_500_000,
    pricePerSqFt: '₹9,218 / sq.ft.',
    areaDisplay: '3,200 sq.ft. Plot',
    plotOrCarpet: '3,200 sq.ft. Plot · 2,780 sq.ft. Built-up',
    configuration: '4 BHK + Study',
    facing: 'North-East Facing',
    possession: 'Ready to Move',
    reraId: 'MP-RERA-P-JBP-25-1088',
    tenure: 'Freehold TNCP Approved',
    featured: true,
    summary:
      'Designed around a double-height internal courtyard in tranquil Civil Lines, this low-slung residence brings filtered daylight into every room while maintaining complete visual privacy from the street.',
    architecturalNotes: [
      'Central planted court with operable skylights acts as a natural thermal stack throughout central Indian summers.',
      'Hand-dressed Mandla basalt plinth, solid teak doors, and low-VOC mineral lime wall finishes throughout.',
      'Dedicated ground-floor elderly-friendly suite with step-free garden access and quiet acoustic glazing.',
    ],
    floorBreakdown: [
      {
        level: 'Ground Level',
        details:
          'Foyer, living pavilion overlooking central courtyard, dining room, kitchen with pantry, guest suite, and two-car portico.',
      },
      {
        level: 'First Level',
        details:
          'Primary suite with walk-in wardrobe, two children’s suites, cantilevered study gallery, and landscaped sit-out.',
      },
    ],
    dueDiligence: [
      'TNCP layout approval & JMC building completion certificate on file',
      'MP RERA registration verified with zero developer encumbrances',
      'Independent soil & structural stability sign-off included in dossier',
    ],
    heroImage: {
      src: '/assets/real-estate/villa-exterior.jpg',
      alt: 'Civil Lines Teak Courtyard Villa architectural exterior and garden approach',
      caption: 'Street-facing stone plinth and planted forecourt in Civil Lines',
    },
    gallery: [
      {
        src: '/assets/real-estate/villa-exterior.jpg',
        alt: 'Architectural exterior of Civil Lines Teak Courtyard Villa',
        caption: '01 · Contemporary stone-and-plaster facade with mature planting',
      },
      {
        src: '/assets/real-estate/interior-living.jpg',
        alt: 'Interior living lounge opening toward the courtyard',
        caption: '02 · Double-aspect living gallery with bespoke timber joinery',
      },
      {
        src: '/assets/real-estate/jabalpur-bungalow.jpg',
        alt: 'Shaded verandah and landscaped setback',
        caption: '03 · Covered verandah threshold overlooking the perimeter garden',
      },
    ],
  },
  {
    slug: 'vijay-nagar-plinth-duplex-penthouse',
    mandateCode: 'VP-03',
    title: 'The Plinth Duplex Penthouse',
    subtitle: 'Full-floor corner penthouse with 900 sq.ft. wrap-around sky deck',
    neighborhood: 'Vijay Nagar',
    microLocation: 'Zero Degree Road, Vijay Nagar',
    type: 'Penthouse',
    priceDisplay: '₹1.78 Cr',
    priceInr: 17_800_000,
    pricePerSqFt: '₹6,054 / sq.ft.',
    areaDisplay: '2,940 sq.ft. Carpet',
    plotOrCarpet: '2,940 sq.ft. RERA Carpet · 900 sq.ft. Deck',
    configuration: '4 BHK Duplex',
    facing: 'North Facing',
    possession: 'Ready to Move',
    reraId: 'MP-RERA-P-JBP-24-0915',
    tenure: 'Freehold Undivided Land Share',
    featured: true,
    summary:
      'Occupying the top two levels of a boutique 14-residence tower in Vijay Nagar, The Plinth Duplex offers bungalow-scale volumes, private lift lobby access, and unobstructed sunset views toward Madan Mahal hills.',
    architecturalNotes: [
      'Three-side open floor plate ensures cross-ventilation and uninterrupted daylight across all four bedrooms.',
      'Private elevator foyer, Italian travertine living floor, and acoustic double-glazed sliding apertures opening to the terrace.',
      'Two dedicated stilt parking bays with EV charging conduit and full 100% power backup.',
    ],
    floorBreakdown: [
      {
        level: 'Lower Duplex (Level 6)',
        details:
          'Private lift lobby, double-height living room, formal dining, wet & dry kitchens, and two en-suite bedrooms.',
      },
      {
        level: 'Upper Duplex (Level 7)',
        details:
          'Master bedroom suite, fourth bedroom / home office, lounge landing, and 900 sq.ft. landscaped sky deck.',
      },
    ],
    dueDiligence: [
      'Occupancy Certificate (OC) & MP RERA completion record verified',
      'Registered society conveyance & undivided land share deed inspected',
      'Zero pending maintenance or municipal dues confirmed',
    ],
    heroImage: {
      src: '/assets/real-estate/interior-living.jpg',
      alt: 'Sunlit minimalist living room inside The Plinth Duplex Penthouse in Vijay Nagar',
      caption: 'Double-height corner living bay with travertine floors and daylight glazing',
    },
    gallery: [
      {
        src: '/assets/real-estate/interior-living.jpg',
        alt: 'Main living gallery of The Plinth Duplex Penthouse',
        caption: '01 · Primary living gallery and acoustic terrace glazing',
      },
      {
        src: '/assets/real-estate/villa-exterior.jpg',
        alt: 'Architectural elevation and terrace greenery',
        caption: '02 · Upper terrace deck and architectural parapet line',
      },
      {
        src: '/assets/real-estate/jabalpur-bungalow.jpg',
        alt: 'Neighborhood green canopy view from Vijay Nagar residence',
        caption: '03 · Low-density residential setting and shaded greenery',
      },
    ],
  },
  {
    slug: 'civil-lines-pachpedi-heritage-bungalow',
    mandateCode: 'VP-04',
    title: 'Pachpedi Corner Heritage Bungalow',
    subtitle: 'Single-level classic bungalow with wide front setback near MP High Court',
    neighborhood: 'Civil Lines',
    microLocation: 'Pachpedi Road, Civil Lines',
    type: 'Bungalow',
    priceDisplay: '₹3.60 Cr',
    priceInr: 36_000_000,
    pricePerSqFt: '₹8,780 / sq.ft.',
    areaDisplay: '4,100 sq.ft. Plot',
    plotOrCarpet: '4,100 sq.ft. Plot · 3,050 sq.ft. Built-up',
    configuration: '4 BHK Single-Storey',
    facing: 'East Facing',
    possession: 'Immediate Freehold',
    reraId: 'MP-RERA-P-JBP-25-1104',
    tenure: 'Freehold Nazul Converted',
    summary:
      'Five minutes from the Madhya Pradesh High Court and Civil Lines Club, this single-storey bungalow sits on a generous rectangular plot with mature mango trees, high masonry walls, and effortless potential for a second-floor studio.',
    architecturalNotes: [
      'Generous 30-foot front garden setback insulates the living quarters from street noise.',
      'Load-bearing thick brick walls keep interiors naturally cool by 4–5°C during May and June.',
      'Ideal for senior legal counsel or medical families seeking an independent chamber plus residence.',
    ],
    floorBreakdown: [
      {
        level: 'Main Plinth Level',
        details:
          'Deep entry porch, separate consultation/chamber room with independent gate access, central living hall, four bedrooms, kitchen, and rear courtyard.',
      },
      {
        level: 'Roof Terrace',
        details:
          'Full waterproofed 3,000 sq.ft. roof slab with existing stairwell and solar-panel readiness.',
      },
    ],
    dueDiligence: [
      'Complete Nazul-to-freehold conversion order verified in original',
      'Mutation (Namantaran) updated in current seller’s sole name',
      'Boundary demarcation certified by licensed municipal surveyor',
    ],
    heroImage: {
      src: '/assets/real-estate/jabalpur-bungalow.jpg',
      alt: 'Pachpedi Corner Heritage Bungalow with classical verandah columns in Civil Lines',
      caption: 'Classic single-storey verandah elevation on Pachpedi Road',
    },
    gallery: [
      {
        src: '/assets/real-estate/jabalpur-bungalow.jpg',
        alt: 'Front verandah of Pachpedi Corner Heritage Bungalow',
        caption: '01 · Colonnaded front verandah and deep setback garden',
      },
      {
        src: '/assets/real-estate/interior-living.jpg',
        alt: 'Central drawing room inside Pachpedi Heritage Bungalow',
        caption: '02 · High-ceilinged central living hall with stone flooring',
      },
      {
        src: '/assets/real-estate/villa-exterior.jpg',
        alt: 'Rear garden court and perimeter wall',
        caption: '03 · Private rear courtyard and shaded sit-out',
      },
    ],
  },
  {
    slug: 'tilhari-sanctioned-avenue-plot',
    mandateCode: 'VP-05',
    title: 'Tilhari Tree-Lined Avenue Plot',
    subtitle: '40 × 60 ft north-facing residential plot in a gated TNCP enclave',
    neighborhood: 'Tilhari',
    microLocation: 'Tilhari – Mandla Road Corridor',
    type: 'Plot',
    priceDisplay: '₹84 Lakh',
    priceInr: 8_400_000,
    pricePerSqFt: '₹3,500 / sq.ft.',
    areaDisplay: '2,400 sq.ft. Plot',
    plotOrCarpet: '2,400 sq.ft. (40 ft × 60 ft) Clear Plot',
    configuration: 'Bespoke Villa Plot',
    facing: 'North Facing',
    possession: 'Immediate Registry',
    reraId: 'MP-RERA-P-JBP-24-0774',
    tenure: 'Freehold TNCP & RERA Sanctioned',
    summary:
      'A cleanly proportioned 40×60 ft north-facing plot along a 40-foot concrete internal avenue in Tilhari, overlooking a landscaped neighborhood park with underground power cabling and municipal water lines already laid.',
    architecturalNotes: [
      'Regular rectangular 40×60 ft geometry supports a 4 BHK courtyard home with generous front and rear setbacks.',
      'Low-density neighborhood surrounded by completed architect-designed villas rather than speculative vacant tracts.',
      'Direct 12-minute drive to Civil Lines and quick connectivity to the Sample District Ring Road.',
    ],
    floorBreakdown: [
      {
        level: 'Permissible Envelope',
        details:
          'G+2 residential construction permitted under JMC / TNCP norms with up to 1.25 FAR.',
      },
      {
        level: 'Infrastructure Ready',
        details:
          'Underground 3-phase electricity feeder, stormwater drains, overhead water supply, and 24×7 gated perimeter security.',
      },
    ],
    dueDiligence: [
      'MP RERA project approval & TNCP layout sanction verified',
      'Diversion order (Section 172) & colony development completion certificate checked',
      'Clean single-owner sale deed ready for immediate sub-registrar execution',
    ],
    heroImage: {
      src: '/assets/real-estate/villa-exterior.jpg',
      alt: 'Completed architectural villa streetscape in the Tilhari gated enclave',
      caption: 'Neighboring architectural streetscape in the Tilhari gated enclave',
    },
    gallery: [
      {
        src: '/assets/real-estate/villa-exterior.jpg',
        alt: 'Architectural context of Tilhari Tree-Lined Avenue Plot',
        caption: '01 · Completed low-density villa streetscape along the 40-ft avenue',
      },
      {
        src: '/assets/real-estate/jabalpur-bungalow.jpg',
        alt: 'Reference courtyard bungalow massing suitable for a 40x60 plot',
        caption: '02 · Indicative verandah-bungalow footprint suited to 40×60 geometry',
      },
      {
        src: '/assets/real-estate/interior-living.jpg',
        alt: 'Daylit interior proportion reference',
        caption: '03 · North-facing daylight orientation across proposed living bays',
      },
    ],
  },
  {
    slug: 'napier-town-russel-marg-courtyard-residence',
    mandateCode: 'VP-06',
    title: 'Russel Marg Courtyard Residence',
    subtitle: 'Newly built minimalist villa with private rear garden in central Napier Town',
    neighborhood: 'Napier Town',
    microLocation: 'Russel Marg, Napier Town',
    type: 'Courtyard Villa',
    priceDisplay: '₹2.45 Cr',
    priceInr: 24_500_000,
    pricePerSqFt: '₹9,245 / sq.ft.',
    areaDisplay: '2,650 sq.ft. Plot',
    plotOrCarpet: '2,650 sq.ft. Plot · 2,410 sq.ft. Built-up',
    configuration: '4 BHK Independent',
    facing: 'East Facing',
    possession: 'Ready to Move',
    reraId: 'MP-RERA-P-JBP-25-1131',
    tenure: 'Freehold Clear Title',
    summary:
      'Tucked off Russel Marg within walking distance of Napier Town’s schools and clinics, this newly completed courtyard residence delivers crisp Swiss-inspired architectural proportions, warm stone surfaces, and zero wasted corridor space.',
    architecturalNotes: [
      'Clean rectilinear elevation in textured off-white mineral plaster with deep recessed timber-framed windows.',
      'Open-plan living and dining room flows onto a private 480 sq.ft. rear garden court shaded by bamboo screens.',
      'Pre-wired for 5 kW rooftop solar, rainwater harvesting, and concealed security automation.',
    ],
    floorBreakdown: [
      {
        level: 'Ground Level',
        details:
          'Covered car bay, double-height entry gallery, living/dining pavilion, modular kitchen, elderly suite, and rear garden court.',
      },
      {
        level: 'First Level',
        details:
          'Master suite with shaded balcony, two additional en-suite bedrooms, and a quiet north-lit reading alcove.',
      },
    ],
    dueDiligence: [
      'Full 30-year chain of title & municipal building sanction verified',
      'MP RERA compliant advisory dossier prepared with floor measurements',
      'Ready for immediate bank loan sanction from SBI, HDFC, and ICICI',
    ],
    heroImage: {
      src: '/assets/real-estate/interior-living.jpg',
      alt: 'Minimalist living pavilion inside Russel Marg Courtyard Residence, Napier Town',
      caption: 'Minimalist stone-and-timber living gallery opening to the rear court',
    },
    gallery: [
      {
        src: '/assets/real-estate/interior-living.jpg',
        alt: 'Interior living space of Russel Marg Courtyard Residence',
        caption: '01 · Rectilinear living pavilion with warm stone flooring',
      },
      {
        src: '/assets/real-estate/villa-exterior.jpg',
        alt: 'Exterior architectural elevation of Russel Marg Courtyard Residence',
        caption: '02 · Crisp mineral-plaster facade and private garden boundary',
      },
      {
        src: '/assets/real-estate/jabalpur-bungalow.jpg',
        alt: 'Verandah threshold and greenery',
        caption: '03 · Shaded threshold along the Napier Town residential lane',
      },
    ],
  },
];

export const NEIGHBORHOODS: NeighborhoodProfile[] = [
  {
    slug: 'napier-town',
    name: 'Napier Town',
    zone: 'Central Heritage Core',
    avgPricePerSqFt: '₹8,800 – ₹10,500',
    priceTrend: '+7.4% YoY',
    typologies: 'Independent Bungalows, Courtyard Villas',
    livabilityIndex: '9.4 / 10',
    greenCover: 'Mature Avenue Canopy',
    connectivity: '5 min to Russel Chowk · 10 min to Railway Station',
    overview:
      'Sample District’s premier central residential address, prized for wide tree-lined avenues, generational freehold plots, and immediate proximity to top schools, hospitals, and established family clubs.',
    landmarks: [
      'Russel Chowk & Bhawartal Garden',
      'St. Aloysius & Christ Church Schools',
      'Leading Multi-Specialty Clinics',
    ],
  },
  {
    slug: 'civil-lines',
    name: 'Civil Lines',
    zone: 'Cantonment & Judicial Enclave',
    avgPricePerSqFt: '₹8,400 – ₹9,800',
    priceTrend: '+6.8% YoY',
    typologies: 'Heritage Bungalows, Large Plot Estates',
    livabilityIndex: '9.6 / 10',
    greenCover: 'High Density Heritage Greens',
    connectivity: '4 min to MP High Court · 8 min to Sadar',
    overview:
      'The quietest, lowest-density residential quarter (Sample Demo). Preferred by High Court senior advocates, senior civil servants, and industrialist families seeking deep plot setbacks and enduring tranquility.',
    landmarks: [
      'Madhya Pradesh High Court',
      'Civil Lines Club & Ridge Walk',
      'Pachpedi & South Civil Lines',
    ],
  },
  {
    slug: 'vijay-nagar',
    name: 'Vijay Nagar',
    zone: 'Planned Western Residential Grid',
    avgPricePerSqFt: '₹5,600 – ₹6,900',
    priceTrend: '+8.2% YoY',
    typologies: 'Boutique Penthouses, 4 BHK Apartments, Modern Plots',
    livabilityIndex: '8.9 / 10',
    greenCover: 'Sector Parks & Wide Boulevards',
    connectivity: '12 min to Napier Town · Direct MR-4 Link',
    overview:
      'A well-planned JDA residential grid offering wider modern roads, contemporary boutique apartment towers, and easy connectivity to medical hubs, cafés, and retail corridors.',
    landmarks: [
      'Zero Degree Road & Ekta Chowk',
      'JDA Sector Parks',
      'MR-4 Arterial Connector',
    ],
  },
  {
    slug: 'tilhari',
    name: 'Tilhari',
    zone: 'Southern Low-Density Growth Corridor',
    avgPricePerSqFt: '₹3,200 – ₹4,100',
    priceTrend: '+11.5% YoY',
    typologies: 'TNCP Villa Plots, Gated Courtyard Homes',
    livabilityIndex: '8.7 / 10',
    greenCover: 'Open Peripheral Greens',
    connectivity: '12 min to Civil Lines · 6 min to Ring Road',
    overview:
      'Sample District’s strongest-performing corridor for bespoke villa construction, combining clean TNCP/RERA-sanctioned gated layouts, underground utilities, and brisk capital appreciation.',
    landmarks: [
      'Mandla Road – Ring Road Junction',
      'Gated Villa Enclaves',
      'International Schools Corridor',
    ],
  },
];

export const ADVISORY_TEAM: AdvisorMember[] = [
  {
    name: 'Siddharth Bajpai',
    role: 'Managing Partner',
    credential: 'MP RERA Registered · 16 Years in Central India Realty',
    focus: 'Heritage Bungalows & Private Mandates',
    bio: 'Leads valuation, discreet seller representation, and private buyer mandates across Napier Town and Civil Lines. Known for factual pricing memos and unhurried, high-trust negotiations.',
  },
  {
    name: 'Nandini Tiwari',
    role: 'Senior Residential Advisor',
    credential: 'B.Arch · Residential Advisory & Space Planning',
    focus: 'Courtyard Villas, Penthouses & NRI Acquisitions',
    bio: 'Brings an architect’s eye to every walkthrough — evaluating daylight orientation, structural integrity, renovation scope, and real carpet-to-super-built ratios for local and NRI families.',
  },
  {
    name: 'Advocate Pradeep Dubey',
    role: 'Legal & Title Desk',
    credential: 'LL.B · 22 Years Property & Revenue Law',
    focus: '30-Year Title Chains, Nazul Conversion & RERA Audits',
    bio: 'Audits every Skyline Atelier mandate before listing — verifying non-encumbrance records, TNCP sanctions, mutation continuity, and municipal compliance prior to any token commitment.',
  },
];

export const DILIGENCE_PILLARS = [
  {
    index: '01',
    title: '30-Year Chain of Title Audit',
    detail:
      'Every mandate is cleared through Advocate Pradeep Dubey’s desk for original sale deeds, Nazul-to-freehold conversion orders, and zero litigation before it enters our ledger.',
  },
  {
    index: '02',
    title: 'Verified Area & RERA Measurement',
    detail:
      'We publish exact plot dimensions, RERA carpet area, and built-up figures side by side — eliminating inflated super-built-up claims.',
  },
  {
    index: '03',
    title: 'Accompanied Private Viewings',
    detail:
      'No crowded open houses or cold-call handoffs. Every inspection is led directly by Siddharth Bajpai or Nandini Tiwari with the complete dossier in hand.',
  },
];

export function getPropertyBySlug(slug: string): PropertyListing | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatShortINR(amount: number): string {
  if (amount >= 10_000_000) {
    return `₹${(amount / 10_000_000).toFixed(2)} Cr`;
  }
  if (amount >= 100_000) {
    return `₹${(amount / 100_000).toFixed(1)} Lakh`;
  }
  return formatINR(amount);
}
