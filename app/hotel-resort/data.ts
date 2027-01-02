export const entries = [
  {
    name: "Palm room",
    desc: "Garden veranda and a king bed for two.",
    price: "₹4,500 / night",
    img: "stay2",
    extra:
      "Step outside straight into the palm garden. A rain shower and reading chair are tucked behind the sleeping area.",
    photos: ["stay0", "retreat0", "retreat3"],
    slug: "palm-room",
  },
  {
    name: "Lagoon suite",
    desc: "Sea balcony, king bed and a daybed for three.",
    price: "₹6,800 / night",
    img: "stay1",
    extra:
      "Separate sitting space opens onto a covered balcony. The daybed takes a full set of linens.",
    photos: ["stay0", "retreat0", "retreat3"],
    slug: "lagoon-suite",
  },
  {
    name: "Pool villa",
    desc: "Two bedrooms and a private deck for four.",
    price: "₹9,800 / night",
    img: "stay3",
    extra:
      "A gated deck joins both bedrooms to the plunge pool. Each room has its own bathroom.",
    photos: ["stay0", "retreat0", "retreat3"],
    slug: "pool-villa",
  },
];
export const config = {
  id: "hotel-resort",
  theme: "tide",
  mark: "Island Retreat",
  action: "Stay enquiry",
  hours: "Arrival 2 pm · Departure 11 am",
  close: "Wake up by the water.",
  album: [
    ["stay0", "Lagoon pool"],
    ["stay2", "Palm room"],
    ["stay1", "Lagoon suite"],
    ["stay3", "Pool villa"],
    ["retreat0", "Dining deck"],
    ["retreat1", "Leaf lunch"],
    ["retreat2", "Kayak trail"],
    ["retreat3", "Sunset beach"],
  ],
  plans: [
    ["Palm room", "Garden veranda and a king bed for two.", "₹4,500 / night"],
    [
      "Lagoon suite",
      "Sea balcony, king bed and a daybed for three.",
      "₹6,800 / night",
    ],
    [
      "Pool villa",
      "Two bedrooms and a private deck for four.",
      "₹9,800 / night",
    ],
  ],
  stories: {
    rooms: "Breakfast and pool access are included in every stay.",
    dining:
      "Breakfast runs from seven to ten thirty. The evening kitchen serves coconut rice, fish curry and garden vegetables.",
    experiences:
      "Meet at the jetty for guided paddles. Sunset walks begin beside the palm garden.",
    gallery:
      "Look inside each room and across the deck before choosing your view.",
  },
  packages: [],
  extras: [["Guests", ["2", "3", "4"]]],
  folder: "details",
  spot: "Rooms & suites",
  subject: "Rooms & suites",
  options: [
    "Palm room · ₹4,500 / night",
    "Lagoon suite · ₹6,800 / night",
    "Pool villa · ₹9,800 / night",
  ],
  faq: [
    [
      "Which facilities are included?",
      "Breakfast, pool towels, Wi-Fi and garden access are included for registered guests. Guided paddles and evening meals are separate.",
    ],
    [
      "Are taxes and fees included?",
      "Nightly prices include taxes. A ₹600 service fee applies once per stay.",
    ],
    [
      "What are the cancellation terms?",
      "The sample policy allows changes until 48 hours before arrival.",
    ],
  ],
  date: true,
};
