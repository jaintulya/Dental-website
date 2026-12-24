export type MealPlanId = 'breakfast' | 'half-board' | 'all-inclusive';

export interface Pavilion {
  slug: string;
  pavilionRange: string;
  tier: string;
  name: string;
  tagline: string;
  summary: string;
  architectureNote: string;
  sizeSqFt: string;
  waterFeature: string;
  riverView: string;
  maxGuests: string;
  nightlyRateInr: number;
  image: string;
  imageAlt: string;
  inclusions: string[];
  amenities: string[];
}

export interface MealPlan {
  id: MealPlanId;
  label: string;
  shortLabel: string;
  supplementPerNightInr: number;
  description: string;
}

export interface ChronologyChapter {
  id: string;
  order: string;
  time: string;
  title: string;
  location: string;
  duration: string;
  host: string;
  summary: string;
  detail: string;
  inclusionNote: string;
}

export interface DiningRitual {
  id: string;
  serviceWindow: string;
  venue: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface EstateSteward {
  name: string;
  role: string;
  note: string;
}

export interface TravelConnection {
  hub: string;
  distance: string;
  duration: string;
  note: string;
}

export const MEAL_PLANS: MealPlan[] = [
  {
    id: 'breakfast',
    label: 'Breakfast Only',
    shortLabel: 'Breakfast',
    supplementPerNightInr: 0,
    description: 'Slow Sarang River morning breakfast & orchard infusions included in the seasonal pavilion tariff.',
  },
  {
    id: 'half-board',
    label: 'Half Board',
    shortLabel: 'Half Board',
    supplementPerNightInr: 4200,
    description: 'Morning breakfast plus Executive Chef Maitreyi Joshi’s lantern-lit Bundela courtyard supper.',
  },
  {
    id: 'all-inclusive',
    label: 'All-Inclusive',
    shortLabel: 'All-Inclusive',
    supplementPerNightInr: 7800,
    description: 'All seasonal meals, sunset ghat high tea, and one daily naturalist-led Sarang River ritual.',
  },
];

export const RIVERHOUSE_DATA = {
  brand: 'Kothi 11',
  shortBrand: 'Kothi 11',
  monogram: 'C9',
  tagline: 'Nine Sandstone Pavilions on the Sarang River, Sample Town',
  coordinates: '25.3519° N, 78.6406° E',
  locationShort: 'Sample Town, Madhya Pradesh',
  address: 'Riverbank Lane 09, Near Old Sandstone Chhatris, Sample Town, Madhya Pradesh 472246',
  phoneDisplay: '+91 98000 00107',
  phoneHref: 'tel:+919800000107',
  whatsappNumber: '919800000107',
  email: 'stay@kothi11.sample.in',
  deskHours: 'Reservations Desk: Daily 08:00 – 21:00 IST · Private transfers arranged 24/7',
  checkInOut: 'Check-in 14:00 · Check-out 11:00 (Flexible arrival for direct bookings)',
  heroImage: '/assets/hotel-resort/hero.jpg',
  heroAlt: 'Dusk reflections across the sandstone pavilions of Kothi 11 along the Sarang River (Sample Demo)',
  diningImage: '/assets/hotel-resort/dining-pavilion.jpg',
  diningAlt: 'Lantern-lit riverside dining pavilion at Kothi 11 (Sample Demo)',
  experiencesImage: '/assets/hotel-resort/lake-suite.jpg',
  experiencesAlt: 'Morning mist over the Sarang River and cenotaph silhouettes viewed from Kothi 11',
  stewards: [
    {
      name: 'Devendra Bundela',
      role: 'General Manager',
      note: 'Oversees the nine-pavilion estate, private transfers from Jhansi, and unhurried guest hosting.',
    },
    {
      name: 'Maitreyi Joshi',
      role: 'Executive Chef',
      note: 'Leads the clay-hearth Bundela kitchen, seasonal millet menus, and lantern courtyard suppers.',
    },
    {
      name: 'Harshvardhan Singh',
      role: 'Chief Naturalist',
      note: 'Guides dawn Sarang River kayaking, cenotaph architectural walks, and Sample Town riverbird trails.',
    },
  ] as EstateSteward[],
  pavilions: [
    {
      slug: 'betwa-pool-villa',
      pavilionRange: 'Pavilions 01 – 03',
      tier: 'Flagship Riverfront Villa',
      name: 'Riverfront Pool Villa',
      tagline: 'Heated sandstone plunge court open to the Sarang River current.',
      summary:
        'Our three signature freestanding villas sit directly above the granite river ledge, each with a private 24-foot heated plunge pool, shaded sandstone colonnade, and uninterrupted views of the 17th-century cenotaph spires.',
      architectureNote:
        'Constructed in hand-dressed local Datia sandstone with lime-plastered vaulted interiors, deep overhanging chhajjas that temper afternoon heat, and a sunken stone verandah oriented strictly toward the dusk silhouette of the Old Sandstone Chhatris.',
      sizeSqFt: '1,480 sq.ft.',
      waterFeature: 'Private 24 ft Heated Plunge Pool',
      riverView: 'Direct Sarang River & Cenotaphs',
      maxGuests: '2 Adults (+1 Child)',
      nightlyRateInr: 32000,
      image: '/assets/hotel-resort/pool-villa.jpg',
      imageAlt: 'Private heated sandstone plunge pool villa overlooking the Sarang River at Kothi 11',
      inclusions: [
        'Private heated sandstone plunge pool & riverfront deck',
        'Daily Bundela morning breakfast in-villa or at the pavilion',
        'Complimentary sunset ghat tea service',
        'Priority Dawn Kayaking slot with Chief Naturalist Harshvardhan Singh',
      ],
      amenities: [
        'King teak four-poster bed with unbleached organic cotton linens',
        'Indoor rain shower & open-air carved stone soaking tub',
        'Hand-beaten brass tea service & single-estate Indian pour-over bar',
        'Dedicated pavilion butler & nocturnal turndown with vetiver oil',
      ],
    },
    {
      slug: 'chhatri-jharokha-suite',
      pavilionRange: 'Pavilions 04 – 06',
      tier: 'Upper Sandstone Suite',
      name: 'Chhatri Jharokha Suite',
      tagline: 'Cantilevered carved stone balcony framing the royal cenotaphs.',
      summary:
        'Elevated on the riverhouse’s upper stone terrace, these three suites feature deep cushioned jharokha alcoves, hand-chiseled lattice screens, and sweeping twilight vistas across the Sarang River bends.',
      architectureNote:
        'Modeled after Bundela riverfront baradaris, each suite balances cross-ventilated stone arches with warm teak joinery, letting morning mist drift across the reading alcove while keeping the sleeping chamber hushed and cool.',
      sizeSqFt: '1,060 sq.ft.',
      waterFeature: 'Sunken Carved Stone Soaking Bath',
      riverView: 'Elevated Royal Cenotaphs Panorama',
      maxGuests: '2 Adults',
      nightlyRateInr: 24500,
      image: '/assets/hotel-resort/lake-suite.jpg',
      imageAlt: 'Chhatri Jharokha Suite overlooking the Sarang River and historic Sample Town skyline',
      inclusions: [
        'Cantilevered carved sandstone jharokha lounge',
        'Daily Bundela morning breakfast at the River Pavilion',
        'Guided morning Cenotaph architectural walk',
        'Evening brass-lantern turndown & artisanal Bundelkhand sweets',
      ],
      amenities: [
        'Hand-carved teak writing desk facing the river bend',
        'Deep sunken stone soaking tub with botanical bath salts',
        'Curated library of Central Indian architecture & natural history',
        'Silent climate control & acoustic lime-plaster walls',
      ],
    },
    {
      slug: 'bagh-courtyard-chamber',
      pavilionRange: 'Pavilions 07 – 09',
      tier: 'Walled Garden Pavilion',
      name: 'Bagh Courtyard Chamber',
      tagline: 'Private frangipani courtyard and shaded sandstone verandah.',
      summary:
        'Tucked within our quiet mango and frangipani orchard steps from the river path, these three walled chambers offer total seclusion, birdsong at dawn, and an intimate sandstone veranda for unhurried afternoons.',
      architectureNote:
        'Each chamber opens onto its own high-walled charbagh court with a carved sandstone water rill, shaded charpai daybed, and tactile kota-stone floors cooled naturally beneath mature neem canopies.',
      sizeSqFt: '840 sq.ft.',
      waterFeature: 'Private Courtyard Water Rill & Rain Shower',
      riverView: 'Frangipani Orchard & River Grove',
      maxGuests: '2 Adults',
      nightlyRateInr: 18500,
      image: '/assets/hotel-resort/hero.jpg',
      imageAlt: 'Bagh Courtyard Chamber surrounded by sandstone walls and evening lanterns at Kothi 11',
      inclusions: [
        'Private walled frangipani courtyard & shaded verandah',
        'Daily Bundela morning breakfast at the River Pavilion',
        'Access to the riverfront stone ghat & reading terrace',
        'Complimentary evening herbal infusions by the courtyard hearth',
      ],
      amenities: [
        'Custom teak king bed with hand-woven Maheshwari throw',
        'Outdoor courtyard rain shower & indoor stone vanity',
        'Natural stone-cooled flooring & brass oil-lamp lighting',
        'Flexible check-in coordination for early Jhansi rail arrivals',
      ],
    },
  ] as Pavilion[],
  chronology: [
    {
      id: 'dawn-kayaking',
      order: '01',
      time: '06:15 – 08:00',
      title: 'Dawn Kayaking',
      location: 'Private River Stone Ghat',
      duration: '1 hr 45 mins',
      host: 'Led by Chief Naturalist Harshvardhan Singh',
      summary:
        'Slip onto the glass-calm Sarang River at first light as river terns, kingfishers, and granite boulders emerge through silver mist.',
      detail:
        'Launching directly from our private steps before the town wakes, paddle quiet backwaters beneath the cantilevered silhouettes of the royal cenotaphs. Includes stable tandem or solo kayaks, dry bags, and hot ginger-jaggery kahwa back on the ghat.',
      inclusionNote: 'Complimentary for Riverfront Pool Villa & All-Inclusive stays; ₹2,400 per guest otherwise.',
    },
    {
      id: 'cenotaph-walk',
      order: '02',
      time: '09:30 – 11:30',
      title: 'Cenotaph Walk',
      location: 'Old Sandstone Chhatris & Sample Town',
      duration: '2 hours',
      host: 'Led by Chief Naturalist Harshvardhan Singh',
      summary:
        'An architectural walk through the fourteen 17th-century Bundela chhatris and riverside shrines, timed before midday heat.',
      detail:
        'Trace the evolution of Sample Town’s sandstone craftsmanship—from lime-mortar frescoes and lotus domes to the river’s monsoon high-water marks—concluding with cold-pressed seasonal bel sharbat beneath the banyan shade.',
      inclusionNote: 'Included for all Kothi 11 guests.',
    },
    {
      id: 'sundowner-tea',
      order: '03',
      time: '17:00 – 18:30',
      title: 'Sundowner Tea',
      location: 'Lower Riverbank Terrace',
      duration: '1 hr 30 mins',
      host: 'Curated by Executive Chef Maitreyi Joshi',
      summary:
        'As dusk turns the Sarang River to deep river-teal, settle on stone bolsters for single-estate teas and warm Bundelkhand savouries.',
      detail:
        'Served as the first brass lanterns are lit along the ghat: smoked mahua-glazed roasted roots, crisp millet mathri, green-chilli paneer toasties, and first-flush Kangra or spiced Assam chai poured from hammered copper kettles.',
      inclusionNote: 'Complimentary for Riverfront Pool Villa & All-Inclusive stays.',
    },
    {
      id: 'lantern-courtyard-dinner',
      order: '04',
      time: '20:00 – 22:30',
      title: 'Lantern Courtyard Dinner',
      location: 'Sandstone Dining Pavilion',
      duration: '2 hrs 30 mins',
      host: 'Prepared by Executive Chef Maitreyi Joshi',
      summary:
        'Slow clay-hearth Bundela suppers cooked over tamarind wood embers and served beneath hand-pierced brass lanterns.',
      detail:
        'A nightly changing five-course menu rooted in local seasonal farms: slow-simmered urad dal in earthen handis, wood-charred river-bank greens, hand-pounded bajra rotis brushed with cultured ghee, and warm jaggery-cardamom kheer.',
      inclusionNote: 'Included on Half Board & All-Inclusive plans; ₹3,600 per guest à la carte.',
    },
  ] as ChronologyChapter[],
  diningRituals: [
    {
      id: 'morning-pavilion',
      serviceWindow: '07:30 – 10:30',
      venue: 'Riverfront Pavilion',
      title: 'Slow Riverfront Breakfast',
      summary:
        'Unhurried mornings overlooking the water—stone-ground millet dosas, hand-rolled parathas, seasonal Sample Town orchard fruit, and single-estate South Indian filter coffee.',
      highlights: [
        'Warm jowar & methi flatbreads with cultured white butter',
        'Heirloom Bundela spiced poha with roasted peanuts & pomegranate',
        'Farm eggs cooked over cast iron with charred heirloom tomatoes',
      ],
    },
    {
      id: 'ghat-sundowner',
      serviceWindow: '17:00 – 18:30',
      venue: 'Stone Ghat Terrace',
      title: 'Dusk Tea & River Savouries',
      summary:
        'Timed to the blue hour when the chhatri spires mirror in the Sarang River—featuring artisanal Indian teas, botanical coolers, and warm clay-oven small plates.',
      highlights: [
        'Smoked sweet-potato chaat with wild mahua & tamarind glaze',
        'Crisp kodo-millet tartlets with spiced lentil mash',
        'First-flush Kangra oolong & crushed cardamom chai',
      ],
    },
    {
      id: 'hearth-supper',
      serviceWindow: '20:00 – 22:30',
      venue: 'Lantern Courtyard Hearth',
      title: 'Clay-Hearth Bundela Supper',
      summary:
        'Executive Chef Maitreyi Joshi’s nightly five-course tasting table celebrating forgotten Central Indian grains, slow-braised curries, and fire-roasted vegetables.',
      highlights: [
        'Twelve-hour earthen-pot black urad & smoked garlic dal',
        'Tamarind-wood roasted seasonal gourd & heirloom mustard greens',
        'Hand-pounded bajra & makki rotis with toasted sesame chutney',
      ],
    },
  ] as DiningRitual[],
  travelConnections: [
    {
      hub: 'Virangana Lakshmibai Jhansi Junction (VGLJ)',
      distance: '18 km',
      duration: '30 mins',
      note: 'Direct Vande Bharat & Shatabdi Express connections from New Delhi (4.5 hrs) and Bhopal (3 hrs). Private estate car transfer arranged on request.',
    },
    {
      hub: 'Gwalior Airport (GWL)',
      distance: '125 km',
      duration: '2 hrs 30 mins',
      note: 'Daily flights from Delhi, Mumbai, and Bengaluru. Smooth highway drive through Datia to Sample Town.',
    },
    {
      hub: 'Khajuraho Airport (HJR)',
      distance: '170 km',
      duration: '3 hrs 15 mins',
      note: 'Ideal for pairing Kothi 11 with the Khajuraho temple circuit and Panna Tiger Reserve.',
    },
  ] as TravelConnection[],
};

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getPavilionBySlug(slug: string): Pavilion | undefined {
  return RIVERHOUSE_DATA.pavilions.find((p) => p.slug === slug);
}

export function getMealPlanById(id: MealPlanId): MealPlan {
  return MEAL_PLANS.find((m) => m.id === id) ?? MEAL_PLANS[0];
}

export function calculateStayTariff(
  pavilionSlug: string,
  nights: number,
  mealPlanId: MealPlanId,
) {
  const pavilion = getPavilionBySlug(pavilionSlug) ?? RIVERHOUSE_DATA.pavilions[0];
  const mealPlan = getMealPlanById(mealPlanId);
  const clampedNights = Math.min(7, Math.max(1, Math.round(nights)));
  const nightlyTotal = pavilion.nightlyRateInr + mealPlan.supplementPerNightInr;
  const pavilionSubtotal = pavilion.nightlyRateInr * clampedNights;
  const mealSubtotal = mealPlan.supplementPerNightInr * clampedNights;
  const grandTotal = nightlyTotal * clampedNights;

  return {
    pavilion,
    mealPlan,
    nights: clampedNights,
    nightlyTotal,
    pavilionSubtotal,
    mealSubtotal,
    grandTotal,
  };
}
