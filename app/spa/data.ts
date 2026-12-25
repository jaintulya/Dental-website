export const entries = [
  {
    name: "Rose foot soak",
    desc: "Warm water, scattered petals and a quiet foot massage.",
    price: "30 min · ₹1,100",
    img: "water3",
    extra: "Choose a floral or plain soak, followed by warm towels.",
    photos: ["water3", "water2"],
    slug: "rose-foot-soak",
  },
  {
    name: "Garden oils",
    desc: "Long even strokes with botanical or unscented oil.",
    price: "60 min · ₹2,400",
    img: "water1",
    extra:
      "Choose your scent and preferred pressure before settling onto warm linen.",
    photos: ["water1", "water2"],
    slug: "garden-oils",
  },
  {
    name: "Still water",
    desc: "Oil massage, warm towels and a quiet tea service.",
    price: "90 min · ₹3,400",
    img: "water2",
    extra:
      "The final twenty minutes are yours to spend overlooking the reflection pool.",
    photos: ["water2", "water0"],
    slug: "still-water",
  },
];
export const config = {
  id: "spa",
  theme: "still",
  mark: "Day Spa",
  action: "Ritual enquiry",
  hours: "Daily 9 am – 8 pm",
  close: "Leave a little time for yourself.",
  album: [
    ["water0", "Reflection pool"],
    ["water1", "Herbs and oils"],
    ["water2", "Linen suite"],
    ["water3", "Rose foot bath"],
  ],
  plans: [
    [
      "Rose foot soak",
      "Warm water, scattered petals and a quiet foot massage.",
      "30 min · ₹1,100",
    ],
    [
      "Garden oils",
      "Long even strokes with botanical or unscented oil.",
      "60 min · ₹2,400",
    ],
    [
      "Still water",
      "Oil massage, warm towels and a quiet tea service.",
      "90 min · ₹3,400",
    ],
  ],
  stories: {
    about:
      "A host welcomes you with tea. Your practitioner offers a choice of music or silence before the ritual begins.",
    treatments:
      "Allow ten minutes before the session for lockers and a quiet introduction.",
    packages: "Each pairing includes a tea service in the lounge.",
    gallery:
      "Explore the oils, ceramics and folded linen that make up the room.",
  },
  packages: [
    ["Slow morning", "A soak and garden oils for one.", "₹3,200"],
    ["Side by side", "Two garden oil rituals in the linen suite.", "₹4,500"],
  ],
  extras: [],
  folder: "details",
  spot: "Rituals",
  subject: "Rituals",
  options: [
    "Rose foot soak · 30 min · ₹1,100",
    "Garden oils · 60 min · ₹2,400",
    "Still water · 90 min · ₹3,400",
  ],
  faq: [
    [
      "How is the room prepared?",
      "Fresh linen and towels are provided for every guest. The treatment surface, foot bath and reusable tools are cleaned between appointments.",
    ],
    [
      "Can I choose my practitioner?",
      "Request a practitioner and ask about training for your chosen ritual before confirming. This demo represents no individual or verified qualification.",
    ],
    ["What should I bring?", "A robe, slippers and a locker are provided."],
    [
      "Can I choose a quiet session?",
      "Yes. Tell the host if you prefer silence.",
    ],
  ],
  date: true,
};
