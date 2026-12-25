export const entries = [
  {
    name: "Oak sitting room",
    desc: "Two seats at the window without blocking the garden door.",
    price: "32 m²",
    img: "room0",
    extra:
      "A low bench takes the place of a second sofa. Shallow drawers below hold the household library.",
    note: "Warm minimalism · seating plan, joinery and lighting. Illustrative fit-out ₹3–4 lakh.",
    photos: ["room0", "room3"],
    slug: "oak-sitting-room",
  },
  {
    name: "Stone kitchen",
    desc: "A worktop shared by two cooks.",
    price: "21 m²",
    img: "room1",
    extra:
      "Separate preparation and washing areas keep the central aisle clear. The stone returns up the wall as a splashback.",
    note: "Contemporary stone · cabinetry, surfaces and task lighting. Illustrative fit-out ₹5–7 lakh.",
    photos: ["room1", "room3"],
    slug: "stone-kitchen",
  },
  {
    name: "Cane bedroom",
    desc: "More wardrobe space inside a narrow bedroom.",
    price: "18 m²",
    img: "room2",
    extra:
      "Sliding cane panels keep the bedside path clear. A ledge recessed into the headboard replaces the nightstand.",
    note: "Natural textures · wardrobe, headboard and lighting. Illustrative fit-out ₹2–3 lakh.",
    photos: ["room2", "room3"],
    slug: "cane-bedroom",
  },
];
export const config = {
  id: "interior-design",
  theme: "grain",
  mark: "Interior Studio",
  action: "Consultation",
  hours: "Studio by appointment",
  close: "Which room would you change first?",
  album: [
    ["room0", "Oak sitting room"],
    ["room1", "Stone kitchen"],
    ["room2", "Cane bedroom"],
    ["room3", "Material samples"],
  ],
  plans: [
    [
      "Room concept",
      "Furniture layout, colour story and material samples.",
      "From ₹25,000",
    ],
    [
      "Detailed design",
      "Measured plans, elevations and custom joinery drawings.",
      "From ₹55,000",
    ],
    [
      "Site review",
      "Walkthrough and a written list of finish checks.",
      "₹6,000 per visit",
    ],
  ],
  stories: {
    studio:
      "Our designers work with cabinetmakers on pieces that fit the plan, including shallow storage and window seats.",
    projects:
      "Open a study to compare a schematic with the finished room and explore the palette.",
    services:
      "Furniture, materials and construction are quoted separately from design fees.",
    process:
      "We review the circulation plan before specifying finishes. Joinery drawings follow once the proportions feel right.",
  },
  packages: [],
  extras: [["Preferred finish", ["Oak", "Natural stone", "Cane", "Undecided"]]],
  folder: "projects",
  spot: "Room studies",
  subject: "Design service",
  options: [
    "Room concept · From ₹25,000",
    "Detailed design · From ₹55,000",
    "Site review · ₹6,000 per visit",
  ],
  faq: [
    [
      "Can we keep existing pieces?",
      "We can draw around furniture you already own.",
    ],
    [
      "Do you handle construction?",
      "The contractor quotes and executes the build separately.",
    ],
  ],
  date: true,
};
