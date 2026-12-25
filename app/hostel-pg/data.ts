export const entries = [
  {
    name: "Single",
    desc: "A private room, window desk and wardrobe.",
    price: "₹16,000 / month",
    img: "living1",
    extra:
      "A private key and a full-width desk suit late study sessions. The refundable deposit is ₹16,000. Meals and weekly cleaning are included.",
    photos: ["study0", "study1"],
    slug: "single",
  },
  {
    name: "Double",
    desc: "Two beds and a desk each.",
    price: "₹12,000 / month",
    img: "living0",
    extra:
      "Each roommate has a separate desk, shelf and wardrobe. Rent and the ₹12,000 refundable deposit are per resident. Both beds share a reading area.",
    photos: ["study0", "study1"],
    slug: "double",
  },
  {
    name: "Triple",
    desc: "Shared bunks with individual lockers.",
    price: "₹9,000 / month",
    img: "living2",
    extra:
      "Each bunk has a reading lamp and a locker. Bring your own bedding. The refundable deposit is ₹9,000 per resident, with two meals included each day.",
    photos: ["study0", "study1"],
    slug: "triple",
  },
];
export const config = {
  id: "hostel-pg",
  theme: "common",
  mark: "Shared Living",
  action: "Visit enquiry",
  hours: "Tours daily · 10 am – 6 pm",
  close: "Walk through your next room.",
  album: [
    ["living0", "Twin room"],
    ["living1", "Single studio"],
    ["living2", "Shared bunks"],
    ["living3", "Meal hall"],
    ["study0", "Common lounge"],
    ["study1", "Laundry"],
  ],
  plans: [
    ["Single", "A private room, window desk and wardrobe.", "₹16,000 / month"],
    ["Double", "Two beds and a desk each.", "₹12,000 / month"],
    ["Triple", "Shared bunks with individual lockers.", "₹9,000 / month"],
  ],
  stories: {
    rooms:
      "Every resident has personal storage, a reading light and access to the study lounge.",
    amenities:
      "Breakfast starts at seven. The shared kitchen stays open until ten at night and study Wi-Fi runs all day.",
    pricing:
      "Rent includes two vegetarian meals, electricity, shared Wi-Fi and weekly cleaning.",
    gallery:
      "Compare the beds, desk space and shared rooms that you will use every day.",
  },
  packages: [],
  extras: [],
  folder: "details",
  spot: "Room types",
  subject: "Room types",
  options: [
    "Single · ₹16,000 / month",
    "Double · ₹12,000 / month",
    "Triple · ₹9,000 / month",
  ],
  faq: [
    [
      "How do entry and visitors work?",
      "Residents use individual entry passes. Visitors sign in at reception and use the common lounge until 8 pm. Quiet hours run from 10 pm to 7 am.",
    ],
    [
      "Is a bed available?",
      "Ask about your preferred occupancy and move-in date in XYZ City. The sample room list shows layouts and rates only.",
    ],
    [
      "What comes with rent?",
      "Breakfast and dinner, shared Wi-Fi, weekly cleaning and access to the study lounge. The deposit equals one month of rent.",
    ],

    [
      "How do I move out?",
      "Give 30 days’ notice. The one-month deposit is returned after a room check less damage costs.",
    ],
  ],
  date: true,
};
