export const entries = [
  {
    name: "Open floor",
    desc: "Independent training during gym hours.",
    price: "₹1,800 / month",
    img: "sport0",
    extra:
      "Train at your own pace after a walkthrough of the racks and platforms. Includes day lockers and changing rooms. Group classes are separate.",
    photos: ["sport0", "sport1"],
    slug: "open-floor",
  },
  {
    name: "Group training",
    desc: "Gym access plus twelve coached sessions.",
    price: "₹2,800 / month",
    img: "sport1",
    extra:
      "Choose twelve classes across the month. Mix technique sessions and conditioning days, with open floor access between classes.",
    photos: ["sport1", "sport2"],
    slug: "group-training",
  },
  {
    name: "Personal coaching",
    desc: "Four one-to-one sessions and open floor.",
    price: "₹5,400 / month",
    img: "sport2",
    extra:
      "Bring a training goal to the first session. The coach uses the next three sessions to review your lifts and write a routine for independent days.",
    photos: ["sport2", "sport3"],
    slug: "personal-coaching",
  },
];
export const config = {
  id: "gym",
  theme: "rep",
  mark: "Strength Club",
  action: "Join now ↗",
  hours: "Daily 6 am – 10 pm",
  close: "Find your first session.",
  album: [
    ["sport0", "Deadlift platform"],
    ["sport1", "Rope intervals"],
    ["sport2", "Rack lane"],
    ["sport3", "Coaching crew"],
    ["studio2", "Free weights"],
    ["studio3", "Day lockers"],
  ],
  plans: [
    ["Open floor", "Independent training during gym hours.", "₹1,800 / month"],
    [
      "Group training",
      "Gym access plus twelve coached sessions.",
      "₹2,800 / month",
    ],
    [
      "Personal coaching",
      "Four one-to-one sessions and open floor.",
      "₹5,400 / month",
    ],
  ],
  stories: {
    about:
      "Learn the lift before adding weight. Start with a coach, repeat it on the open floor and bring your questions to the next session.",
    programs:
      "Every session begins with a coached warm-up and finishes with time to practise.",
    plans: "Membership runs monthly. No automatic renewal or joining fee.",
    facilities:
      "Strength coaches lead the racks. Conditioning coaches set the pace on sleds and ropes. Showers and day lockers are included.",
    schedule:
      "Classes run for 30, 45 or 60 minutes. Arrive ten minutes early for the equipment briefing.",
  },
  packages: [],
  extras: [],
  folder: "details",
  spot: "Memberships",
  subject: "Memberships",
  options: [
    "Trial class · orientation included",
    "Open floor · ₹1,800 / month",
    "Group training · ₹2,800 / month",
    "Personal coaching · ₹5,400 / month",
  ],
  faq: [
    [
      "How does a trial work?",
      "Try one coached class with an orientation at no cost.",
    ],
    [
      "Can I train outside class times?",
      "Every membership includes open floor access. The coach can show you the platform and rack settings at orientation.",
    ],
    ["What should I bring?", "Indoor shoes, water and a towel."],
  ],
  date: true,
};
