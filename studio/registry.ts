export const sites = {
  dentist: [
    "Dentist",
    "Molar & Mint",
    "Plan a first visit",
    "treatment fees and appointment slots",
  ],
  gym: [
    "Gym",
    "Rep District",
    "Find a class and try it free",
    "a class timetable and trial bookings",
  ],
  salon: [
    "Hair salon",
    "Cut Paper Studio",
    "Price a look with a stylist",
    "a lookbook and stylist bookings",
  ],
  restaurant: [
    "Restaurant",
    "Tamarind Table",
    "Browse dishes and pick a table",
    "a seasonal menu and table reservations",
  ],
  "real-estate": [
    "Real estate",
    "Block & Bay",
    "Compare homes within budget",
    "property comparisons and viewing requests",
  ],
  "interior-design": [
    "Interior design",
    "Plane & Grain",
    "Explore rooms and build a brief",
    "project galleries and design briefs",
  ],
  "hotel-resort": [
    "Hotel & resort",
    "Tidefold Retreat",
    "Calculate a stay with fees",
    "room comparisons and nightly prices",
  ],
  coaching: [
    "Coaching",
    "Proofroom Academy",
    "Try a lesson and compare batches",
    "sample lessons and batch schedules",
  ],
  "car-detailing": [
    "Car detailing",
    "Clearcoat Works",
    "Build an itemised estimate",
    "a finish comparison and instant estimates",
  ],
  spa: [
    "Spa",
    "Stillwater Rituals",
    "Find a ritual that fits your day",
    "a time-based treatment finder",
  ],
  "hostel-pg": [
    "Hostel & PG",
    "Common Floor Living",
    "Compare rent and move-in costs",
    "a rent calculator and room tours",
  ],
  "event-planner": [
    "Event planner",
    "Marigold Parade",
    "Turn a mood into an event brief",
    "case studies and an event planner",
  ],
} as const;
export type Site = keyof typeof sites;
export const slugs = Object.keys(sites) as Site[];
export function config(
  name = "",
  phone = "",
  email = "",
  instagram = "",
  domain = "",
) {
  let origin = "";
  try {
    const url = new URL(domain);
    if (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      url.pathname === "/" &&
      !url.search &&
      !url.hash
    )
      origin = url.origin;
  } catch {}
  return {
    name: name.trim().slice(0, 60) || "Formfolk",
    phone: /^[1-9]\d{7,14}$/.test(phone) ? phone : "",
    email: /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(email) ? email : "",
    instagram: /^https:\/\/(www\.)?instagram\.com\/[\w.]{1,30}\/?$/.test(
      instagram,
    )
      ? instagram
      : "",
    origin,
  };
}
export const contact = config(
  process.env.NEXT_PUBLIC_NAME,
  process.env.NEXT_PUBLIC_WHATSAPP,
  process.env.NEXT_PUBLIC_EMAIL,
  process.env.NEXT_PUBLIC_INSTAGRAM,
  process.env.NEXT_PUBLIC_SITE_URL,
);
export function draft(id: Site, c = contact) {
  const [category, , , feature] = sites[id];
  const message =
    "Hi, I saw your " +
    category.toLowerCase() +
    " website demo. I’d like a similar website with " +
    feature +
    ". Can we discuss pricing and timelines?" +
    (c.origin ? " " + c.origin + "/" + id : "");
  return {
    message,
    wa: c.phone
      ? "https://wa.me/" + c.phone + "?text=" + encodeURIComponent(message)
      : "",
  };
}
