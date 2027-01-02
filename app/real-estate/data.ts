import type { Guide } from "@/studio/site";
const catalogue = [
  {
    name: "The Balcony",
    beds: 1,
    areaSqFt: 620,
    priceLakh: 48,
    published: true,
    status: "Ready to move",
    neighbourhood: "Market quarter · cycle room",
    img: "pi-balcony",
    extra:
      "A covered balcony spans the living room. Shared bike storage below.",
    photos: ["pi-balcony", "pi-lounge"],
    slug: "the-balcony",
  },
  {
    name: "Wood Terrace",
    beds: 2,
    areaSqFt: 960,
    priceLakh: 76,
    published: true,
    status: "Under construction",
    neighbourhood: "Park edge · shared terrace",
    img: "home1",
    extra:
      "Sliding doors open to a timber terrace above a shared reading room.",
    photos: ["home1", "residence1"],
    slug: "wood-terrace",
  },
  {
    name: "Brick Court",
    beds: 3,
    areaSqFt: 1400,
    priceLakh: 113,
    published: true,
    status: "Ready to move",
    neighbourhood: "Civic quarter · courtyard",
    img: "home2",
    extra: "Two bedrooms face the courtyard. A third doubles as a study.",
    photos: ["home2", "residence2"],
    slug: "brick-court",
  },
  {
    name: "Garden Villa",
    beds: 1,
    areaSqFt: 720,
    priceLakh: 59,
    published: true,
    status: "Ready to move",
    neighbourhood: "Garden district · parking",
    img: "home3",
    extra: "A compact villa with a private lawn and a shared entrance gate.",
    photos: ["home3", "residence3"],
    slug: "garden-villa",
  },
  {
    name: "Tree House",
    beds: 2,
    areaSqFt: 1090,
    priceLakh: 91,
    published: true,
    status: "Under construction",
    neighbourhood: "School quarter · reading lounge",
    img: "more0",
    extra:
      "Deep windows look into the tree canopy above the residents’ garden.",
    photos: ["more0", "residence4"],
    slug: "tree-house",
  },
  {
    name: "Tower Six",
    beds: 3,
    areaSqFt: 1580,
    priceLakh: 138,
    published: true,
    status: "Under construction",
    neighbourhood: "Central district · lift access",
    img: "more1",
    extra:
      "A corner living room with two exposures and lift access from the garage.",
    photos: ["more1", "residence5"],
    slug: "tower-six",
  },
];
export const entries = catalogue
  .filter((x) => x.published)
  .map((x) => ({
    ...x,
    note: x.status + " · " + x.neighbourhood,
    price: "₹" + x.priceLakh + " lakh",
    desc: x.beds + " bed · " + x.areaSqFt + " sq ft",
  }));
export const config = {
  id: "real-estate",
  theme: "block",
  mark: "Property Index",
  action: "Book a viewing",
  hours: "Viewings 10 am – 6 pm",
  close: "See it for yourself.",
  album: [
    ["pi-balcony", "Balcony apartments"],
    ["home1", "Timber terraces"],
    ["home2", "Brick courtyard"],
    ["home3", "Garden villa"],
    ["more0", "Tree-lined apartments"],
    ["more1", "Concrete tower"],
  ],
  plans: [
    ["Compact apartment", "One bedroom and a balcony.", "From ₹48 lakh"],
    [
      "Courtyard home",
      "Two bedrooms with shared outdoor space.",
      "From ₹76 lakh",
    ],
    [
      "Family residence",
      "Three bedrooms and separate living space.",
      "From ₹1.13 crore",
    ],
  ],
  stories: {
    listings:
      "Compare two options and open their schematic plans before a visit.",
    featured:
      "Look for the trade-off between extra interior space and a deeper balcony.",
    about:
      "The catalogue includes sample areas, shared facilities and a single indicative price per home.",
    guide:
      "Check access from the lift, storage near the kitchen and natural light in the room you will use most.",
  },
  packages: [],
  extras: [],
  folder: "properties",
  spot: "All residences",
  subject: "Choose a residence",
  options: entries.map((x) => x.name + " · " + x.price),
  faq: [
    [
      "Are plans to scale?",
      "They illustrate circulation and room counts only.",
    ],
    [
      "What is shown in the price?",
      "Parking and setup are included in the sample totals.",
    ],
  ],
  date: true,
} satisfies Omit<Guide, "pages"> & {
  plans: string[][];
  stories: Record<string, string>;
  packages: string[][];
  folder: string;
  spot: string;
};
