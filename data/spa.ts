export interface SpaTreatment {
  slug: string;
  title: string;
  category: 'Ayurvedic Bodywork' | 'Deep Tension Release' | 'Botanical Facial' | 'Couples Suite';
  moodTag: string;
  durations: { mins: number; priceInr: number }[];
  botanicalBlend: string;
  summary: string;
  benefits: string[];
  image: string;
  imageAlt: string;
}

export interface SpaTherapist {
  id: string;
  name: string;
  role: string;
  modality: string;
  bio: string;
}

export const SPA_DATA = {
  brand: 'Aura Wellness',
  neighborhood: 'Science City–Bodakdev Sanctuary',
  city: 'Ahmedabad',
  address: '08 Quiet Banyan Court, Off Science City Road, Ahmedabad',
  phoneDisplay: '+91 98000 00110',
  phoneHref: 'tel:+919800000110',
  whatsappNumber: '919800000110',
  email: 'sanctuary@aurawellness.in',
  hours: 'Open Daily: 9:30 AM – 9:00 PM · Quiet Digital-Free Suites',

  treatments: [
    {
      slug: 'warm-sesame-abhyanga-ritual',
      title: 'Warm Sesame & Bala Abhyanga',
      category: 'Ayurvedic Bodywork',
      moodTag: 'Slowing Restless Sleep',
      durations: [
        { mins: 75, priceInr: 4200 },
        { mins: 105, priceInr: 5600 },
      ],
      botanicalBlend: 'Slow-infused Ashwagandha, Bala root & black sesame oil',
      summary:
        'Synchronized rhythmic strokes along meridian pathways using body-warm medicated oil, concluding with aromatic steam and ginger-tulsi broth.',
      benefits: [
        'Down-regulates overworked nervous system & travel exhaustion',
        'Deeply nourishes winter or AC-dehydrated skin',
        'Includes 15-minute quiet tea pavilion recovery',
      ],
      image: '/assets/spa/hero.jpg',
      imageAlt: 'Warm sunlit Ayurvedic spa suite with natural stone vessels',
    },
    {
      slug: 'myofascial-neck-shoulder-release',
      title: 'Deep Myofascial Screen & Back Release',
      category: 'Deep Tension Release',
      moodTag: 'Neck & Screen Fatigue',
      durations: [
        { mins: 60, priceInr: 3800 },
        { mins: 90, priceInr: 5200 },
      ],
      botanicalBlend: 'Mahanarayan herbal balm & cold-pressed eucalyptus',
      summary:
        'Slow structural elbow and thumb work targeting locked traps, frozen shoulder capsules, and lower-back tightness from desk postures.',
      benefits: [
        'Releases sustained sub-occipital tension headaches',
        'Restores clean ribcage breathing mobility',
        'Adapted firmly yet never bruised',
      ],
      image: '/assets/spa/abhyanga-suite.jpg',
      imageAlt: 'Minimalist linen massage suite in tranquil daylight',
    },
    {
      slug: 'saffron-sandalwood-renewal-facial',
      title: 'Kesar & White Sandalwood Skin Pause',
      category: 'Botanical Facial',
      moodTag: 'Dry Climate Skin Recovery',
      durations: [
        { mins: 75, priceInr: 4500 },
      ],
      botanicalBlend: 'Kashmiri saffron serum, rose hydrosol & cold kansa wand',
      summary:
        'Cooling bronze kansa marma massage paired with gentle chickpea-clay enzyme polish to lift environmental tan and restore quiet luminosity.',
      benefits: [
        'De-puffs tired under-eyes via bronze kansa drainage',
        'Calms sun & pollution inflammation gently',
        'Zero harsh synthetic peels or harsh steam',
      ],
      image: '/assets/spa/botanical-oils.jpg',
      imageAlt: 'Botanical spa oils, warm folded linen towels, and stone bowl',
    },
    {
      slug: 'couples-cedar-pavilion-soak',
      title: 'Private Two-Hour Sanctuary Suite',
      category: 'Couples Suite',
      moodTag: 'Couples Deep Stillness',
      durations: [
        { mins: 120, priceInr: 10800 },
      ],
      botanicalBlend: 'Aged Himalayan cedarwood, mogra blossom & magnesium salts',
      summary:
        'Side-by-side full body oil therapy inside our private sunken stone courtyard suite, followed by floral milk soak and seasonal fruit service.',
      benefits: [
        'Completely private soaking courtyard for two',
        'Custom individualized pressure levels per guest',
        'Ideal for anniversaries & pre-wedding unwind',
      ],
      image: '/assets/spa/couples-sanctuary.jpg',
      imageAlt: 'Serene limestone soaking bath & stone wall spa sanctuary',
    },
  ] as SpaTreatment[],

  therapists: [
    {
      id: 'lekha',
      name: 'Vaidya Lekha Menon',
      role: 'Principal Ayurvedic Practitioner',
      modality: 'Pulse Assessment, Abhyanga & Shirodhara',
      bio: 'Guides dosha-balanced seasonal body rituals tailored to sleep quality, digestion rhythm, and climate fatigue.',
    },
    {
      id: 'tara',
      name: 'Tara Bose',
      role: 'Senior Structural Bodywork Specialist',
      modality: 'Myofascial Release & Mobility Breathwork',
      bio: 'Blends deliberate slow trigger-point therapy with restorative diaphragmatic cues for runners and founders.',
    },
    {
      id: 'neerja',
      name: 'Neerja Solanki',
      role: 'Holistic Kansa & Facial Therapist',
      modality: 'Marma Facial Drainage & Herbal Compresses',
      bio: 'Specializes in gentle botanical skin barrier work without machines or harsh clinical downtime.',
    },
  ] as SpaTherapist[],

  retreatPackages: [
    {
      name: 'Morning Stillness Half-Day (3 Hrs)',
      priceInr: 7200,
      includes: '90-min Warm Sesame Abhyanga + Kesar Botanical Facial + Ayurvedic Broth & Orchard Fruit Tray',
    },
    {
      name: 'Post-Travel Deep Unwind (2 Hrs)',
      priceInr: 6200,
      includes: 'Foot Salt Ritual + 90-min Deep Myofascial Back & Neck Release + Herbal Steam',
    },
    {
      name: 'Gifted Wellness Voucher Note',
      priceInr: 5000,
      includes: 'Hand-printed cotton paper voucher valid for 6 months across any single ritual sitting.',
    },
  ],
};
