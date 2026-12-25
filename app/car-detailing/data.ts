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
    packages:
      "Prices follow hatchback, sedan and SUV order. Surface repairs are separate. Read the sample warranty below.",
    gallery:
      "The before effect is a visual simulation. Drag the divider or use the arrow keys.",
  },
  packages: [
    [
      "Ceramic coating",
      "Hatchback / Sedan / SUV · one-day application",
      "₹12,900 / ₹15,900 / ₹18,900",
    ],
    [
      "Front PPF",
      "Clear paint protection film on bonnet, bumper and mirrors. Allow two days.",
      "₹24,000 / ₹29,000 / ₹34,000",
    ],
    [
      "Full-body PPF",
      "All painted exterior panels. Allow four days.",
      "₹75,000 / ₹90,000 / ₹1,10,000",
    ],
  ],
  extras: [["Vehicle", ["Hatchback", "Sedan", "SUV"]]],
  folder: "details",
  spot: "Studio services",
  subject: "Studio services",
  options: [
    "Front PPF",
    "Full-body PPF",
    "Studio wash · 1 hour · ₹900",
    "Paint correction · 4 hours · ₹4,800",
    "Ceramic finish · 8 hours · ₹12,900",
  ],
  faq: [
    [
      "What does the sample warranty cover?",
      "Ceramic coverage runs for 12 months against application defects. Film edges are covered against lifting for two years. Collision damage, stone impacts and abrasive washing are excluded. Keep the handover sheet for inspection.",
    ],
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
