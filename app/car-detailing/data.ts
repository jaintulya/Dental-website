export const entries = [
  {
    name: "Studio wash",
    desc: "Foam wash, wheel faces and hand drying.",
    price: "1 hour · ₹900",
    img: "motor0",
    extra:
      "A good fit for regular upkeep. Includes a wheel rinse, foam soak and hand wash. Interior cleaning and machine polishing are separate services.",
    photos: ["motor0", "motor1"],
    slug: "studio-wash",
  },
  {
    name: "Paint correction",
    desc: "Wash, a test patch and machine polishing.",
    price: "4 hours · ₹4,800",
    img: "motor1",
    extra:
      "We inspect a small section under the strip light before working across the vehicle. The test patch shows how much of the visible haze can be corrected.",
    photos: ["motor1", "motor2"],
    slug: "paint-correction",
  },
  {
    name: "Ceramic finish",
    desc: "Correction followed by coating and indoor curing.",
    price: "8 hours · ₹12,900",
    img: "motor2",
    extra:
      "The car stays indoors during the initial cure. We review the finish under direct light and provide a washing guide at handover.",
    photos: ["motor2", "motor3"],
    slug: "ceramic-finish",
  },
];
export const config = {
  id: "car-detailing",
  theme: "coat",
  mark: "Detail Works",
  action: "Ask the studio",
  hours: "Daily 8 am – 7 pm",
  close: "What does your finish need?",
  album: [
    ["motor0", "Studio inspection"],
    ["motor1", "Paint under light"],
    ["motor2", "Machine polishing"],
    ["motor3", "Wheel detailing"],
  ],
  plans: [
    ["Studio wash", "Foam wash, wheel faces and hand drying.", "1 hour · ₹900"],
    [
      "Paint correction",
      "Wash, a test patch and machine polishing.",
      "4 hours · ₹4,800",
    ],
    [
      "Ceramic finish",
      "Correction followed by coating and indoor curing.",
      "8 hours · ₹12,900",
    ],
  ],
  stories: {
    about:
      "We inspect each surface before choosing pads or products and agree the scope before work begins.",
    services:
      "Each service includes an inspection and a walkthrough under the same lights at handover.",
    packages: "Vehicle size and surface condition affect the final estimate.",
    gallery:
      "The before effect is a visual simulation. Drag the divider or use the arrow keys.",
  },
  packages: [],
  extras: [["Vehicle", ["Hatchback", "Sedan", "SUV"]]],
  folder: "details",
  spot: "Studio services",
  subject: "Studio services",
  options: [
    "Studio wash · 1 hour · ₹900",
    "Paint correction · 4 hours · ₹4,800",
    "Ceramic finish · 8 hours · ₹12,900",
  ],
  faq: [
    [
      "What changes the quote?",
      "Vehicle size, surface condition and the finish selected.",
    ],
    [
      "What about aftercare?",
      "Ask for the wash schedule and product guide at handover.",
    ],
  ],
  date: true,
};
