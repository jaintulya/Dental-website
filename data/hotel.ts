export interface ResortSuite {
  slug: string;
  name: string;
  tier: string;
  sizeSqFt: string;
  maxGuests: string;
  nightlyRateInr: number;
  summary: string;
  inclusions: string[];
  image: string;
  imageAlt: string;
}

export const HOTEL_DATA = {
  brand: 'Aura Retreat',
  neighborhood: 'Nal Sarovar Corridor, Sanand',
  city: 'Ahmedabad District',
  address: 'Kesarbaugh Sanctuary Road, Off Nal Sarovar Wetlands Trail, Ahmedabad',
  phoneDisplay: '+91 98000 00107',
  phoneHref: 'tel:+919800000107',
  whatsappNumber: '919800000107',
  email: 'stays@auraretreat.in',
  hours: 'Check-in: 2:00 PM · Check-out: 11:30 AM · Reservations 8 AM – 10 PM',

  suites: [
    {
      slug: 'cypress-plunge-pool-villa',
      name: 'Cypress Plunge Pool Villa',
      tier: 'Private Sanctuary Villa',
      sizeSqFt: '1,380 sq. ft.',
      maxGuests: '2 Adults + 1 Child',
      nightlyRateInr: 19500,
      summary:
        'Walled limestone villa surrounded by mature kadamba trees featuring a private heated plunge court, outdoor rain shower, and deep verandah daybed.',
      inclusions: [
        'Private temperature-controlled plunge court',
        'Artisanal morning courtyard breakfast for two',
        'Guided dawn birding canoe trail transfer',
        'Evening herbal foot soak in-villa',
      ],
      image: '/assets/hotel-resort/pool-villa.jpg',
      imageAlt: 'Private luxury resort plunge pool and tropical villa verandah',
    },
    {
      slug: 'wetlands-verandah-pavilion',
      name: 'Wetlands Verandah Suite',
      tier: 'Corner Panorama Suite',
      sizeSqFt: '920 sq. ft.',
      maxGuests: '2 Adults',
      nightlyRateInr: 14200,
      summary:
        'Elevated timber-and-lime pavilion overlooking western water meadows with handcrafted cane lounging furniture and soaking tub.',
      inclusions: [
        'Wraparound covered sunset verandah',
        'Farm-to-table breakfast & sunset chai service',
        'Access to main lap pool & silent library lounge',
      ],
      image: '/assets/hotel-resort/lake-suite.jpg',
      imageAlt: 'Warm sunlit boutique resort bedroom suite opening to greenery',
    },
    {
      slug: 'heritage-courtyard-chamber',
      name: 'Courtyard Canopy Suite',
      tier: 'Ground Garden Suite',
      sizeSqFt: '760 sq. ft.',
      maxGuests: '2 Adults',
      nightlyRateInr: 11800,
      summary:
        'Quiet ground-level chamber stepping directly onto shaded jasmine lawns beside our conservatory dining terrace.',
      inclusions: [
        'Direct lawn sit-out under fragrant jasmine vines',
        'Handwoven linens & organic copper carafe service',
        'Complimentary morning yoga on conservatory deck',
      ],
      image: '/assets/hotel-resort/hero.jpg',
      imageAlt: 'Resort lap pool surrounded by palm silhouettes at twilight',
    },
  ] as ResortSuite[],

  experiences: [
    {
      time: '06:15 AM · Dawn',
      title: 'Nal Sarovar Reed-Boat Trail',
      detail: 'Quiet flat-bottomed country boat ride guided by local naturalists at sunrise before day crowds arrive.',
    },
    {
      time: '11:00 AM · Midday',
      title: 'Cold-Pressed Botanical Alchemy',
      detail: 'Forage orchard lemongrass, jasmine, and turmeric with our spa resident to press fresh linen mists.',
    },
    {
      time: '05:30 PM · Sunset',
      title: 'Kesarbaugh Orchard High Tea',
      detail: 'Single-origin Nilgiri oolong, warm millet biscuits, and hand-churned spiced buttermilk under banyan shade.',
    },
    {
      time: '08:00 PM · Night',
      title: 'Sandstone Hearth Grazing Dinner',
      detail: 'Four-course regional menu cooked slowly in clay pots around an acoustic, phone-free courtyard.',
    },
  ],
};
