export const entries = [
  {
    name: "Board maths",
    desc: "Class 10 · Eight weeks of algebra, geometry and trigonometry.",
    price: "₹6,000",
    img: "study2",
    extra:
      "Weeks 1–3 cover linear equations and quadratics. Weeks 4–6 move into similarity and trigonometry. Finish with two timed practice papers and an individual error review.",
    photos: ["study2", "study3"],
    slug: "board-maths",
  },
  {
    name: "Foundation physics",
    desc: "Class 11 · Twelve weeks covering vectors, motion and mechanics.",
    price: "₹9,500",
    img: "study3",
    extra:
      "Begin with units and vector diagrams. Move through motion graphs, forces and work, then bring those ideas together in a mechanics project. The fee includes the workbook and lab materials.",
    photos: ["study3", "more2"],
    slug: "foundation-physics",
  },
  {
    name: "Geometry lab",
    desc: "Classes 8–9 · Four weeks of construction and proof.",
    price: "₹3,500",
    img: "more2",
    extra:
      "Bring a compass, ruler and pencil. Start with perpendicular bisectors, construct a triangle from three lengths, then write a short proof to explain the construction.",
    photos: ["more2", "more3"],
    slug: "geometry-lab",
  },
];
export const config = {
  id: "coaching",
  theme: "proof",
  mark: "Study Room",
  action: "Admission",
  hours: "Weekdays · 8 am – 6 pm",
  close: "Try a class before deciding.",
  album: [
    ["study2", "Learning studio"],
    ["study3", "Geometry practice"],
    ["more2", "Mathematics tutor"],
    ["more3", "Physics tutor"],
  ],
  plans: [
    [
      "Board maths",
      "Eight weeks of algebra, geometry and trigonometry.",
      "₹6,000",
    ],
    [
      "Foundation physics",
      "Twelve weeks covering vectors, motion and mechanics.",
      "₹9,500",
    ],
    ["Geometry lab", "Four weeks of construction and proof.", "₹3,500"],
  ],
  stories: {
    about:
      "Bring a rough notebook. Mistakes stay on the page so we can see which step needs another example.",
    courses:
      "Each track includes worked examples, a printed workbook and weekly feedback.",
    faculty:
      "The maths tutor leads algebra and geometry. The physics tutor connects diagrams to practical exercises.",
    batches:
      "Morning sessions meet in the classroom twice a week. Afternoon sessions meet online on three weekdays.",
  },
  packages: [],
  extras: [
    ["Request", ["Demo class", "Admission", "Syllabus"]],
    ["Batch", ["Morning", "Afternoon"]],
  ],
  folder: "details",
  spot: "Courses",
  subject: "Courses",
  options: [
    "Board maths · ₹6,000",
    "Foundation physics · ₹9,500",
    "Geometry lab · ₹3,500",
  ],
  faq: [
    ["Can I try a lesson?", "The first half-hour is a sample class."],
    [
      "Are materials included?",
      "Each course fee includes a workbook and problem sets.",
    ],
  ],
  date: true,
};
