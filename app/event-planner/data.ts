export const entries = [
  {
    name: "Under the arches",
    desc: "A courtyard ceremony for 180 guests.",
    price: "Wedding",
    img: "party0",
    extra:
      "Marigolds led guests to the canopy at sunset. Lamps marked the path to dinner at seven, then the courtyard opened for dancing.",
    photos: ["party0", "party3"],
    slug: "under-the-arches",
  },
  {
    name: "A table for twenty",
    desc: "Three generations, one anniversary table.",
    price: "Private supper",
    img: "party1",
    extra:
      "Tea at five, family portraits at six and a candlelit supper at seven. Low roses keep every sight line open.",
    photos: ["events2", "events3"],
    slug: "a-table-for-twenty",
  },
  {
    name: "Violet hour",
    desc: "A launch for 120 colleagues.",
    price: "Corporate",
    img: "party2",
    extra:
      "A sculpted backdrop framed the reveal at five. At six the side aisles became demonstration stations.",
    photos: ["events0", "events1"],
    slug: "violet-hour",
  },
];
export const config = {
  id: "event-planner",
  theme: "emerald",
  mark: "Event Studio",
  action: "Plan an event",
  hours: "By consultation",
  close: "A table for two or a room of hundreds?",
  album: [
    ["venue2", "Garden ceremony"],
    ["venue0", "Banquet under canvas"],
    ["venue3", "Stationery and brass"],
    ["venue1", "On the dance floor"],
    ["party1", "Anniversary dinner"],
    ["party2", "Stage production"],
  ],
  plans: [
    [
      "Wedding",
      "Garden ceremony, reception styling and full-day coordination.",
      "From ₹85,000",
    ],
    [
      "Intimate gathering",
      "Long tables, printed menus and candlelight for a private supper.",
      "From ₹32,000",
    ],
    [
      "Corporate event",
      "Stage direction, guest flow and show calling.",
      "From ₹65,000",
    ],
  ],
  stories: {
    about:
      "A creative director shapes the setting. A production lead manages suppliers, access and the running order.",
    services:
      "Every proposal separates design fees from flowers, rentals, food and venue hire.",
    portfolio:
      "Read the brief and see how lighting, layout and timing shaped each occasion.",
    process:
      "We test sight lines, table spacing and the wet-weather route during a venue walkthrough.",
  },
  packages: [],
  extras: [
    ["Guests", ["20", "50", "120", "180", "250+"]],
    ["Design", ["Botanical", "Modern", "Candlelit"]],
    ["Budget", ["Open", "₹1–3 lakh", "₹3–8 lakh", "₹8 lakh+"]],
  ],
  folder: "portfolio",
  spot: "Event stories",
  subject: "Occasion",
  options: [
    "Wedding · From ₹85,000",
    "Intimate gathering · From ₹32,000",
    "Corporate event · From ₹65,000",
  ],
  faq: [
    [
      "Do you arrange vendors?",
      "We shortlist partners and share separate estimates for approval.",
    ],
    [
      "Can we keep our venue?",
      "Yes. Planning can begin with a venue already chosen.",
    ],
  ],
  date: true,
};
