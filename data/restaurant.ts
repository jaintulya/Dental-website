export interface MenuDish {
  slug: string;
  name: string;
  course: 'Small Plates' | 'Fire & Clay Oven' | 'Mains & Breads' | 'Zero-Proof Bar';
  priceInr: number;
  dietaryTags: ('Vegetarian' | 'Jain Friendly' | 'Signature' | 'Gluten-Free')[];
  provenance: string;
  description: string;
  tastingNotes: string;
  pairing: string;
  image: string;
  imageAlt: string;
}

export const RESTAURANT_DATA = {
  brand: 'Aura Kitchen & Courtyard',
  city: 'Bodakdev, Ahmedabad',
  address: '19 Mango Grove Lane, Off Sindhu Bhavan, Bodakdev, Ahmedabad',
  phoneDisplay: '+91 98000 00104',
  phoneHref: 'tel:+919800000104',
  whatsappNumber: '919800000104',
  email: 'tables@aurakitchen.in',
  hours: 'Lunch: 12:30 PM – 3:15 PM · Dinner: 7:00 PM – 11:30 PM · Daily',

  hero: {
    eyebrow: 'Bodakdev · Wood-Fired & Modern Gujarati',
    titleLine1: 'Seasonal Indian',
    titleAccent: 'open fire dining.',
    subcopy:
      'Ingredient-led evening dining celebrating Kutch heirloom millets, Surat coastal aromatics, slow stoneware dals, and cold-pressed zero-proof infusions under mature garden lanterns.',
    image: '/assets/restaurant/hero.jpg',
    imageAlt: 'Plated modern Indian small plates with saffron emulsion on walnut table',
  },

  dishes: [
    {
      slug: 'sesame-curry-leaf-handvo',
      name: 'Crisp Millet Handvo & Green Mango Glaze',
      course: 'Small Plates',
      priceInr: 490,
      dietaryTags: ['Vegetarian', 'Signature', 'Gluten-Free'],
      provenance: 'Heirloom Bajri & Lentils, Charotar',
      description:
        'Cast-iron blistered lentil-millet squares tempered in white sesame and wild curry leaf oil, finished with tangy raw Amba chutney.',
      tastingNotes: 'Nutty crunch, smoked mustard warmth, bright citrus edge.',
      pairing: 'Smoked Kokum & Rosemary Highball',
      image: '/assets/restaurant/dish-thali.jpg',
      imageAlt: 'Artisanal sesame-crusted handvo squares plated on dark slate stoneware',
    },
    {
      slug: 'charred-coastal-skewers',
      name: 'Coal-Charred Coastal Lotus Stem & Saffron Drizzle',
      course: 'Fire & Clay Oven',
      priceInr: 640,
      dietaryTags: ['Vegetarian', 'Jain Friendly', 'Signature'],
      provenance: 'Single-Estate Kashmiri Kesar & Narmada Greens',
      description:
        'Crisp caramelized lotus stem medallions glazed in saffron butter, black peppercorn gastrique, and micro-fenugreek.',
      tastingNotes: 'Velvety spice warmth balanced with crisp smoky char.',
      pairing: 'Warm Blistered Khakra Basket',
      image: '/assets/restaurant/hero.jpg',
      imageAlt: 'Saffron glazed fine dining small plate on dark ceramic ware',
    },
    {
      slug: 'twelve-hour-copper-dal',
      name: 'Twelve-Hour Copper Kettle Urud & Smoked Ghee',
      course: 'Mains & Breads',
      priceInr: 580,
      dietaryTags: ['Vegetarian', 'Jain Friendly', 'Gluten-Free'],
      provenance: 'Organic A2 Gir Cow Cultured Butter',
      description:
        'Whole black lentils simmered over receding charcoal embers from morning service until silk-thick, served beside stone-ground bhakri.',
      tastingNotes: 'Deep roasted earthiness, toasted fenugreek aroma, silky finish.',
      pairing: 'Charred Garlic & Sea Salt Flatbread',
      image: '/assets/restaurant/dish-thali.jpg',
      imageAlt: 'Hammered copper bowl of slow-simmered dal with charred flatbread',
    },
    {
      slug: 'kokum-cardamom-tonic',
      name: 'Cold-Clarified Kokum & Green Cardamom Elixir',
      course: 'Zero-Proof Bar',
      priceInr: 360,
      dietaryTags: ['Vegetarian', 'Jain Friendly', 'Gluten-Free'],
      provenance: 'Ratnagiri Sun-Dried Kokum & Nilgiri Tea Distillate',
      description:
        'House botanical zero-proof botanical cooler layered over crystal ice with charred grapefruit oils and crushed green pod.',
      tastingNotes: 'Dry floral tartness, crisp bubble lift, clean bitter linger.',
      pairing: 'Any Fire & Clay starter course',
      image: '/assets/restaurant/courtyard.jpg',
      imageAlt: 'Evening candlelit courtyard setting at Aura Kitchen',
    },
    {
      slug: 'wild-mushroom-thepla-tart',
      name: 'Morel & Wild Mushroom Feuilleté Thepla',
      course: 'Small Plates',
      priceInr: 560,
      dietaryTags: ['Vegetarian'],
      provenance: 'Laminated Whole-Wheat & Fenugreek Dough',
      description:
        'Flaky spiced fenugreek pastry holding slow-braised button and wild mushrooms, pickled shallots, and whipped yogurt emulsion.',
      tastingNotes: 'Savory umami richness lifted by cooling herb yogurt.',
      pairing: 'Jasmine White Tea Cold Brew',
      image: '/assets/restaurant/hero.jpg',
      imageAlt: 'Fine plated contemporary Indian starter course',
    },
    {
      slug: 'smoked-jowar-rotla-platter',
      name: 'Wood-Fired Jowar Rotla & Ringan Bhartha',
      course: 'Mains & Breads',
      priceInr: 620,
      dietaryTags: ['Vegetarian', 'Signature', 'Gluten-Free'],
      provenance: 'Bhal Wheatbelt & Stone-Ground Spices',
      description:
        'Ember-roasted baby aubergines crushed tableside with peanut oil, toasted cumin, and flaky charcoal-kissed millet rotla.',
      tastingNotes: 'Wood smoke, bright coriander perfume, warm coarse comfort.',
      pairing: 'Zero-Proof Tamarind Ginger Fizz',
      image: '/assets/restaurant/courtyard.jpg',
      imageAlt: 'Warm evening dining tables in courtyard restaurant',
    },
  ] as MenuDish[],

  storyChapters: [
    {
      step: '01',
      title: 'Morning Milling & Ember Prep',
      detail:
        'Charotar millets, stone-pressed peanut oil, and whole spice blends arrive before dawn so fermentation batters rest unhurried.',
      image: '/assets/restaurant/dish-thali.jpg',
      imageAlt: 'Artisan prepared Gujarati coastal tasting spread',
    },
    {
      step: '02',
      title: 'The Live Fire Counter',
      detail:
        'Chef Kabir Suri’s kitchen removes walls between fire and guest — watching flatbreads blister and brass ladles finish plates.',
      image: '/assets/restaurant/chef.jpg',
      imageAlt: 'Executive chef finishing dish in open-fire kitchen',
    },
    {
      step: '03',
      title: 'Lantern Courtyard Seating',
      detail:
        'Terracotta plaster alcoves, gentle outdoor fans, and soft amber pendants create an unhurried sanctuary away from SG Highway noise.',
      image: '/assets/restaurant/courtyard.jpg',
      imageAlt: 'Terracotta evening restaurant courtyard with warm amber lights',
    },
    {
      step: '04',
      title: 'Zero-Proof Botanical Pairing',
      detail:
        'Slow infusions brewed from Ratnagiri kokum, saffron threads, roasted fennel, and chilled botanical teas replace syrupy mocktails.',
      image: '/assets/restaurant/hero.jpg',
      imageAlt: 'Signature restaurant dish and stoneware setting',
    },
  ],

  seatingZones: [
    {
      id: 'courtyard',
      name: 'Mango-Tree Courtyard',
      capacity: '2–8 Guests · Open Air',
      vibe: 'Under warm amber lanterns and terracotta niches.',
    },
    {
      id: 'fire-counter',
      name: 'Chef’s Fire Counter',
      capacity: '2–4 Guests · Interactive',
      vibe: 'Front-row marble counter beside the live charcoal hearth.',
    },
    {
      id: 'glasshouse',
      name: 'Acoustic Glass Pavilion',
      capacity: '4–14 Guests · Climate Controlled',
      vibe: 'Quiet cushioned banquette ideal for elders and milestone dinners.',
    },
  ],
};
