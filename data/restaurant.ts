export type CourseCategoryId =
  | 'small-plates'
  | 'wood-fire-mains'
  | 'breads-ferments'
  | 'tasting-menu'
  | 'zero-proof-elixirs';

export interface CourseCategory {
  id: CourseCategoryId;
  label: string;
  subtitle: string;
}

export interface MenuDish {
  slug: string;
  name: string;
  category: CourseCategoryId;
  priceInr: number;
  isVeg: boolean;
  isSignature: boolean;
  provenance: string;
  shortDescription: string;
  fullDescription: string;
  hearthMethod: string;
  pairingNote: string;
  allergens: string[];
  spiceLevel: 'Gentle' | 'Warm' | 'Ember-Spiced';
  image: string;
  imageAlt: string;
}

export interface HearthChapter {
  number: string;
  title: string;
  subtitle: string;
  body: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface TeamMember {
  name: string;
  role: string;
  focus: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface DiningSpace {
  id: string;
  name: string;
  capacity: string;
  atmosphere: string;
  bestFor: string;
  image: string;
  imageAlt: string;
}

export interface GalleryPlate {
  id: string;
  title: string;
  chapter: string;
  caption: string;
  image: string;
  imageAlt: string;
  span: 'tall' | 'wide' | 'standard';
}

export const restaurantInfo = {
  brandName: 'Saffron Smoke',
  shortName: 'Saffron Smoke',
  monogram: 'SS',
  tagline: 'Wood-Fired Hearth & Regional Dining, Sample District',
  editionStrip: 'SECTOR D · SAMPLE DISTRICT · WOOD-FIRE HEARTH',
  address: '18B, Sawai Ram Singh Marg, Sector D (Sample) 302001',
  neighborhood: 'Sector D (Sample)',
  phone: '+91 98000 00104',
  phoneHref: 'tel:+919800000104',
  whatsapp: '919800000104',
  email: 'table@koyla09.sample.in',
  hoursSummary:
    'Tue – Sun · Dinner 18:30 – 23:30 · Sat–Sun Lunch 12:30 – 15:30 · Mondays Closed',
  dinnerHours: 'Tue – Sun · 18:30 – 23:30',
  weekendLunchHours: 'Sat – Sun · 12:30 – 15:30',
  closedDay: 'Mondays Closed',
  tonightWood: 'Babul & Khejri Embers',
  tastingSeatings: '19:00 & 21:30',
  seatingPolicy:
    'We hold reservations for 15 minutes past the booked seating. For tables of 7 or more, please note private courtyard seating in your request.',
} as const;

export const courseCategories: CourseCategory[] = [
  {
    id: 'small-plates',
    label: 'Small Plates',
    subtitle: 'Coal-blistered starters, ember chutneys, and heirloom snacks from the open grill.',
  },
  {
    id: 'wood-fire-mains',
    label: 'Wood-Fire Mains',
    subtitle: 'Slow-braised brass handis, live-fire roasts, and regional desert harvests.',
  },
  {
    id: 'breads-ferments',
    label: 'Regional Breads & Ferments',
    subtitle: 'Stone-milled millet rotis, hearth-puffed breads, and clay-jar ferments.',
  },
  {
    id: 'tasting-menu',
    label: 'Tasting Menu',
    subtitle: 'Chef-Patron Raghavendra Rathore’s seasonal progression served at 19:00 & 21:30.',
  },
  {
    id: 'zero-proof-elixirs',
    label: 'Zero-Proof & Elixirs',
    subtitle: 'Smoked botanicals, lacto-fermented sherbets, and house-steeped infusions by Devika Pareek.',
  },
];

export const menuDishes: MenuDish[] = [
  {
    slug: 'charred-ker-sangri-tartlet',
    name: 'Charred Ker & Sangri Tartlet',
    category: 'small-plates',
    priceInr: 680,
    isVeg: true,
    isSignature: true,
    provenance: 'Jodhpur sun-dried desert berries & pods · Smoked dahi · Bikaner bajra pastry',
    shortDescription:
      'Crisp roasted bajra shell filled with ember-tossed ker sangri, hung smoked curd, and wild mustard oil.',
    fullDescription:
      'Foraged ker berries and sangri beans from Marwar are rehydrated in spiced whey, blistered over dying babul coals, and folded into a thin stone-milled bajra pastry with smoked hung curd and toasted coriander seed.',
    hearthMethod: 'Flash-blistered in cast-iron over white babul embers',
    pairingNote: 'Pairs cleanly with the Smoked Kokum & Vetiver Shrub.',
    allergens: ['Dairy', 'Mustard'],
    spiceLevel: 'Warm',
    image: '/assets/restaurant/dish-thali.jpg',
    imageAlt: 'Brass platter presenting charred ker sangri tartlets and regional accompaniments',
  },
  {
    slug: 'babul-smoked-lamb-seekh',
    name: 'Babul-Smoked Shekhawati Seekh',
    category: 'small-plates',
    priceInr: 920,
    isVeg: false,
    isSignature: true,
    provenance: 'Hand-minced shoulder of lamb · Pounded Mathania chilli · Green mango relish',
    shortDescription:
      'Hand-chopped lamb skewered over live babul wood, brushed with browned ghee and served with charred raw mango.',
    fullDescription:
      'Hand-minced lamb shoulder seasoned with roasted cumin, stone-pounded Mathania red chilli, and crushed black cardamom. Turned slowly over glowing babul and khejri embers until lacquered in its own juices.',
    hearthMethod: 'Open iron-skewer roasting at 380°C over babul coals',
    pairingNote: 'Best alongside Charred Tamarind & Black Salt Highball.',
    allergens: ['Dairy (ghee)'],
    spiceLevel: 'Ember-Spiced',
    image: '/assets/restaurant/brass-hearth.jpg',
    imageAlt: 'Glowing babul wood hearth with copper and brass cookware in warm ember light',
  },
  {
    slug: 'ember-roasted-heirloom-carrots',
    name: 'Ember-Roasted Winter Carrots & White Makhan',
    category: 'small-plates',
    priceInr: 640,
    isVeg: true,
    isSignature: false,
    provenance: 'Chomu farm red carrots · Whipped cultured butter · Roasted fennel dukkah',
    shortDescription:
      'Whole carrots buried in warm ash until sweet and smoky, finished with cultured white butter and fennel crunch.',
    fullDescription:
      'Heirloom Sample District red carrots are salt-crusted and roasted directly in the hearth’s outer ash bed for ninety minutes, then glazed in reduced carrot-ginger jus over whipped white makhan and toasted fennel seed.',
    hearthMethod: 'Ash-buried slow roast followed by direct flame caramelization',
    pairingNote: 'Complements the Pushkar Rose & Green Cardamom Tonic.',
    allergens: ['Dairy', 'Sesame'],
    spiceLevel: 'Gentle',
    image: '/assets/restaurant/hero.jpg',
    imageAlt: 'Candlelit evening spread of wood-fired small plates and brass vessels',
  },
  {
    slug: 'brass-handi-laal-maas',
    name: 'Brass Handi Laal Maas',
    category: 'wood-fire-mains',
    priceInr: 1480,
    isVeg: false,
    isSignature: true,
    provenance: 'Slow-braised goat shoulder · Whole Mathania chillies · Smoked clove dhungar',
    shortDescription:
      'Six-hour tin-lined brass handi braise steeped in velvety Mathania chilli paste, garlic, and babul smoke.',
    fullDescription:
      'Our house benchmark: bone-in goat shoulder seared in mustard oil and simmered gently for six hours inside a kalai-lined brass handi with soaked Mathania chillies, fermented curd, and whole desert garlic, finished with a brief clove-coal smoke.',
    hearthMethod: 'Six-hour indirect ember braise in tin-lined brass handi',
    pairingNote: 'Essential with Khoba Roti or Stone-Milled Bajra Bhakri.',
    allergens: ['Dairy', 'Mustard'],
    spiceLevel: 'Ember-Spiced',
    image: '/assets/restaurant/brass-hearth.jpg',
    imageAlt: 'Tin-lined brass handi simmering slowly beside glowing wood-fire embers',
  },
  {
    slug: 'smoked-govind-gatta-curry',
    name: 'Smoked Govind Gatta in Saffron Kadhi',
    category: 'wood-fire-mains',
    priceInr: 1080,
    isVeg: true,
    isSignature: true,
    provenance: 'Chana dal dumplings · Pistachio & mawa centre · Fermented buttermilk gravy',
    shortDescription:
      'Char-finished gram-flour dumplings stuffed with roasted pistachio and khoya, resting in tangy saffron-fenugreek kadhi.',
    fullDescription:
      'Hand-rolled besan dumplings filled with toasted pistachio, dried ginger, and house khoya are poached, lightly kissed over embers, and served in a slow-tempered sour buttermilk kadhi perfumed with Kasuri methi and Kashmiri saffron.',
    hearthMethod: 'Poached in whey, finished on cast-iron skillet over coals',
    pairingNote: 'Balanced by Smoked Kokum & Vetiver Shrub.',
    allergens: ['Dairy', 'Tree Nuts (Pistachio)'],
    spiceLevel: 'Warm',
    image: '/assets/restaurant/dish-thali.jpg',
    imageAlt: 'Traditional brass service showing smoked gatta curry and accompaniments',
  },
  {
    slug: 'hearth-charred-malabar-pomfret',
    name: 'Hearth-Charred Pomfret & Green Chilli Thecha',
    category: 'wood-fire-mains',
    priceInr: 1620,
    isVeg: false,
    isSignature: false,
    provenance: 'Line-caught silver pomfret · Mortar-pounded green chilli & garlic · Kokum butter',
    shortDescription:
      'Whole pomfret roasted on the iron grate with crushed green chilli-garlic thecha and warm kokum-infused butter.',
    fullDescription:
      'Scored whole silver pomfret brined in Sambhar sea salt and turmeric, roasted over high khejri coals until the skin blisters, then basted with house kokum butter and coarse mortar-pounded green chilli relish.',
    hearthMethod: 'High-heat iron grate roast over khejri embers',
    pairingNote: 'Lift with Raw Mango & Roasted Cumin Kanji.',
    allergens: ['Fish', 'Dairy'],
    spiceLevel: 'Warm',
    image: '/assets/restaurant/chef.jpg',
    imageAlt: 'Chef-Patron Raghavendra Rathore tending live embers at the wood-fire hearth',
  },
  {
    slug: 'khoba-roti-cultured-ghee',
    name: 'Pinched Khoba Roti & Cultured Ghee',
    category: 'breads-ferments',
    priceInr: 340,
    isVeg: true,
    isSignature: true,
    provenance: 'Sharbati heirloom wheat · Hand-pinched pockets · Bilona cow ghee',
    shortDescription:
      'Thick hand-pinched Rajasthani flatbread baked on clay griddle and finished over glowing coals with bilona ghee.',
    fullDescription:
      'Sharbati whole-wheat dough is rolled thick, rhythmically pinched across its surface to form deep pockets that trap melted bilona ghee, cooked slowly on a clay tawa, and blistered directly beside the hearth fire.',
    hearthMethod: 'Clay tawa bake with direct ember finish',
    pairingNote: 'Built to scoop Brass Handi Laal Maas or Panchmel Dal.',
    allergens: ['Gluten', 'Dairy'],
    spiceLevel: 'Gentle',
    image: '/assets/restaurant/hero.jpg',
    imageAlt: 'Warm breads and brass bowls arranged on dark stone dining table',
  },
  {
    slug: 'panchmel-dal-black-carrot-kanji',
    name: 'Ember Panchmel Dal & Black Carrot Kanji Flight',
    category: 'breads-ferments',
    priceInr: 720,
    isVeg: true,
    isSignature: false,
    provenance: 'Five Shekhawati heirloom lentils · 14-day clay-jar fermented black carrot',
    shortDescription:
      'Overnight hearth-simmered five-lentil dal served alongside a tasting trio of house clay-jar ferments and pickles.',
    fullDescription:
      'Chana, moong, urad, masoor, and toor lentils slow-cooked overnight in residual hearth heat, tempered with hing and browned garlic, accompanied by our larder’s 14-day mustard-fermented black carrot kanji, smoked garlic achar, and salted lemon.',
    hearthMethod: '12-hour overnight residual-coal clay pot simmer',
    pairingNote: 'Serve with Bajra Bhakri and fresh white makhan.',
    allergens: ['Dairy', 'Mustard'],
    spiceLevel: 'Gentle',
    image: '/assets/restaurant/dish-thali.jpg',
    imageAlt: 'Heirloom lentil service with clay-jar ferments and chutneys on brass platter',
  },
  {
    slug: 'seven-course-babul-hearth-tasting',
    name: 'The Saffron Smoke Seven-Course Tasting',
    category: 'tasting-menu',
    priceInr: 3850,
    isVeg: false,
    isSignature: true,
    provenance: 'Seven seasonal progressions · Wood-fire, clay-jar ferments & brass handi finale',
    shortDescription:
      'Chef-Patron Raghavendra Rathore’s complete nocturnal progression across embers, desert harvests, and aged ferments.',
    fullDescription:
      'Served exclusively at the 19:00 and 21:30 seatings for the entire table. Opens with fermented black-carrot broth and hearth tartlets, moves through live-fire small plates and a slow-braised brass handi centerpiece with pinched khoba roti, and closes with charred saffron malai ghewar.',
    hearthMethod: 'Multi-stage open hearth, ash pit, and tin-lined brass handi',
    pairingNote: 'Optional five-pour Zero-Proof Botanical Pairing available (+₹1,650).',
    allergens: ['Dairy', 'Gluten', 'Mustard', 'Tree Nuts'],
    spiceLevel: 'Warm',
    image: '/assets/restaurant/brass-hearth.jpg',
    imageAlt: 'Wood-fired hearth glowing during the evening tasting progression',
  },
  {
    slug: 'seven-course-desert-harvest-vegetarian',
    name: 'Desert Harvest Vegetarian Tasting',
    category: 'tasting-menu',
    priceInr: 3450,
    isVeg: true,
    isSignature: true,
    provenance: 'Seven 100% vegetarian courses · Foraged Marwar flora & heirloom millets',
    shortDescription:
      'A dedicated vegetarian seven-course journey celebrating wild ker-sangri, ash-roasted roots, and saffron kadhi.',
    fullDescription:
      'Authored with the same fire and fermentation discipline as our main tasting: smoked whey broth, bajra ker-sangri tartlet, ash-roasted Chomu carrots, smoked Govind gatta, overnight panchmel dal with pinched khoba roti, and warm charcoal-kissed ghewar.',
    hearthMethod: 'Ash-roasting, cast-iron coal blistering, and clay-pot simmering',
    pairingNote: 'Optional five-pour Zero-Proof Botanical Pairing available (+₹1,650).',
    allergens: ['Dairy', 'Gluten', 'Mustard', 'Tree Nuts'],
    spiceLevel: 'Warm',
    image: '/assets/restaurant/dish-thali.jpg',
    imageAlt: 'Vegetarian desert harvest tasting courses served on hammered brass',
  },
  {
    slug: 'smoked-kokum-vetiver-shrub',
    name: 'Smoked Kokum & Khus Vetiver Shrub',
    category: 'zero-proof-elixirs',
    priceInr: 460,
    isVeg: true,
    isSignature: true,
    provenance: 'Sun-dried Ratnagiri kokum · Wild Sample District khus root · Sparkling mineral water',
    shortDescription:
      'Ruby-dark cold-macerated kokum shrub layered with earthy khus root distillate and a hint of babul smoke.',
    fullDescription:
      'Crafted by Head Sommelier Devika Pareek: sun-dried kokum petals are cold-steeped with raw cane vinegar and roasted black pepper, balanced with earthy khus vetiver hydrosol and poured over hand-cut clear ice.',
    hearthMethod: 'Cold-macerated shrub finished with smoked brass-vessel aromatics',
    pairingNote: 'Designed to cut through Brass Handi Laal Maas and smoked seekh.',
    allergens: ['None'],
    spiceLevel: 'Gentle',
    image: '/assets/restaurant/hero.jpg',
    imageAlt: 'Evening elixir service beside candlelit brass tableware',
  },
  {
    slug: 'pushkar-rose-cardamom-tonic',
    name: 'Pushkar Rose & Green Cardamom Tonic',
    category: 'zero-proof-elixirs',
    priceInr: 440,
    isVeg: true,
    isSignature: false,
    provenance: 'Damask rose petals from Pushkar · Crushed Idukki cardamom · Cinchona bark',
    shortDescription:
      'Dry, aromatic botanical tonic built from slow-distilled Pushkar rose, green cardamom, and crisp citrus peel.',
    fullDescription:
      'A restrained, bone-dry aperitif brewed in-house from cinchona bark, charred Seville orange peel, green cardamom pods, and fresh Pushkar damask rose petals—bright, floral, and never cloying.',
    hearthMethod: 'Small-batch botanical infusion with charred citrus zest',
    pairingNote: 'Ideal aperitif before Small Plates or the Tasting Menu.',
    allergens: ['None'],
    spiceLevel: 'Gentle',
    image: '/assets/restaurant/courtyard.jpg',
    imageAlt: 'Sandstone courtyard twilight setting for aperitifs and evening dining',
  },
];

export const hearthManifestoChapters: HearthChapter[] = [
  {
    number: '01',
    title: 'Babul & Khejri Wood',
    subtitle: 'Seasoned desert timber, never gas burners',
    body: 'Every evening service begins at 15:00 when we stack seasoned babul and fallen khejri logs along our twelve-foot sandstone hearth. Babul burns dense and clean, yielding a dry, mineral ember bed that sears lamb and blisters winter roots without acrid soot.',
    detail: 'Ember Bed Temp: 360°C – 410°C · Ash-Roast Zone: 165°C',
    image: '/assets/restaurant/brass-hearth.jpg',
    imageAlt: 'Seasoned babul wood embers glowing beneath brass cookware in the open hearth',
  },
  {
    number: '02',
    title: 'Hand-Pounded Spices',
    subtitle: 'Stone sil-batta & single-harvest Mathania chillies',
    body: 'We buy whole spices in small seasonal lots—sun-cured Mathania chillies from Jodhpur, wild cumin from Nagaur, and black mustard from Bharatpur. Each afternoon, masalas are coarse-pounded on basalt stone so volatile oils bloom on the coal rather than in a factory mill.',
    detail: 'Daily afternoon grinding · Zero commercial spice blends',
    image: '/assets/restaurant/dish-thali.jpg',
    imageAlt: 'Regional Rajasthani dishes seasoned with hand-pounded spices on hammered brass',
  },
  {
    number: '03',
    title: 'Tin-Lined Brass Handis',
    subtitle: 'Heavy kalai-coated vessels built for patient heat',
    body: 'Heavy-gauge brass conducts heat evenly across its curved belly, allowing curd gravies, heirloom lentils, and bone-in braises to thicken gently beside the fire. Every vessel is re-tinned by Sample District’s Johari Bazaar kalai artisans on a six-week cycle.',
    detail: 'Hand-beaten Sample District brass · Six-week kalai tinning cycle',
    image: '/assets/restaurant/chef.jpg',
    imageAlt: 'Chef-Patron Raghavendra Rathore cooking with brass vessels over the live hearth',
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Raghavendra Rathore',
    role: 'Chef-Patron',
    focus: 'Wood-Fire & Ferments',
    bio: 'Raised between Sample District and Shekhawati, Raghavendra spent a decade in wood-fired kitchens before returning to C-Scheme to build a dining room anchored solely by desert timber, brass handis, and clay-jar ferments.',
    image: '/assets/restaurant/chef.jpg',
    imageAlt: 'Chef-Patron Raghavendra Rathore at the open babul-wood hearth',
  },
  {
    name: 'Devika Pareek',
    role: 'Head Sommelier & Beverage Director',
    focus: 'Botanical Elixirs & Cellar',
    bio: 'Devika leads our zero-proof fermentation cellar and curated wine list—distilling Pushkar rose, wild khus root, and lacto-fermented winter carrots to mirror the smoke and spice of the hearth.',
    image: '/assets/restaurant/hero.jpg',
    imageAlt: 'Candlelit beverage and evening dining table at Saffron Smoke',
  },
  {
    name: 'Farhan Qureshi',
    role: 'General Manager',
    focus: 'Dining Room & Hospitality',
    bio: 'Farhan orchestrates the nocturnal cadence of our forty-eight-seat room and sandstone courtyard, ensuring every tasting progression and family dinner unfolds without haste.',
    image: '/assets/restaurant/courtyard.jpg',
    imageAlt: 'Evening sandstone courtyard at Saffron Smoke in C-Scheme Sample District',
  },
];

export const diningSpaces: DiningSpace[] = [
  {
    id: 'brass-hearth-counter',
    name: 'The Brass Hearth Counter',
    capacity: '8 Seats · Tasting & Chef’s View',
    atmosphere:
      'Front-row sandstone ledge facing the twelve-foot babul wood fire. Watch dishes plated straight from kalai-lined brass handis.',
    bestFor: 'Solo diners, couples, and the 19:00 / 21:30 tasting progression',
    image: '/assets/restaurant/brass-hearth.jpg',
    imageAlt: 'The Brass Hearth Counter overlooking the live wood-fire kitchen',
  },
  {
    id: 'sandstone-courtyard',
    name: 'The Sandstone Courtyard',
    capacity: '26 Seats · Open-Air Evening Canopy',
    atmosphere:
      'Carved pink-sandstone arches lit by hammered brass lanterns, cooled by twilight breeze and fragrant night-blooming jasmine.',
    bestFor: 'Milestone dinners, four-to-eight guest gatherings, weekend lunches',
    image: '/assets/restaurant/courtyard.jpg',
    imageAlt: 'Sandstone arched courtyard lit with warm brass lanterns at dusk',
  },
  {
    id: 'verandah-salon',
    name: 'The Verandah Salon',
    capacity: '14 Seats · Intimate Indoor Room',
    atmosphere:
      'Acoustic calm, hand-plastered lime walls, and deep walnut tables tucked just inside the courtyard arches.',
    bestFor: 'Quiet business dinners, family celebrations, and wine-paired evenings',
    image: '/assets/restaurant/hero.jpg',
    imageAlt: 'Intimate candlelit tables inside the Verandah Salon',
  },
];

export const galleryPlates: GalleryPlate[] = [
  {
    id: 'plate-01',
    title: 'Twelve-Foot Babul Hearth',
    chapter: 'The Fire',
    caption: 'Seasoned babul and khejri embers at peak evening service, 19:15.',
    image: '/assets/restaurant/brass-hearth.jpg',
    imageAlt: 'Glowing wood-fire hearth with hammered brass cookware',
    span: 'tall',
  },
  {
    id: 'plate-02',
    title: 'Twilight in C-Scheme',
    chapter: 'The Courtyard',
    caption: 'Hammered brass lanterns casting warm pools across Sawai Ram Singh Marg sandstone.',
    image: '/assets/restaurant/courtyard.jpg',
    imageAlt: 'Open-air sandstone courtyard set for evening dinner service',
    span: 'wide',
  },
  {
    id: 'plate-03',
    title: 'Chef-Patron at the Coals',
    chapter: 'The Craft',
    caption: 'Raghavendra Rathore basting brass-handi reductions over live embers.',
    image: '/assets/restaurant/chef.jpg',
    imageAlt: 'Chef-Patron Raghavendra Rathore tending the open hearth',
    span: 'standard',
  },
  {
    id: 'plate-04',
    title: 'Desert Harvest Service',
    chapter: 'The Table',
    caption: 'Hammered brass thali service featuring ker-sangri, smoked gatta, and clay-jar ferments.',
    image: '/assets/restaurant/dish-thali.jpg',
    imageAlt: 'Regional Rajasthani tasting spread arranged on brass tableware',
    span: 'standard',
  },
  {
    id: 'plate-05',
    title: 'Candlelit Supper',
    chapter: 'The Room',
    caption: 'Unhurried evening table in the Verandah Salon with zero-proof botanical pairings.',
    image: '/assets/restaurant/hero.jpg',
    imageAlt: 'Intimate candlelit dinner spread with wood-fired dishes and brass bowls',
    span: 'wide',
  },
];

export const dinnerSlots = ['18:30', '19:00', '20:00', '21:00', '21:30', '22:00'] as const;
export const weekendLunchSlots = ['12:30', '13:30', '14:30'] as const;
export const guestCounts = ['1', '2', '3', '4', '5', '6', '7+'] as const;
export const dietaryOptions = [
  'No restrictions',
  'Vegetarian',
  'Jain (No root veg)',
  'Gluten-free',
  'Nut allergy',
] as const;

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getDishBySlug(slug: string): MenuDish | undefined {
  return menuDishes.find((dish) => dish.slug === slug);
}

export function getCategoryLabel(categoryId: CourseCategoryId): string {
  return courseCategories.find((cat) => cat.id === categoryId)?.label ?? categoryId;
}
