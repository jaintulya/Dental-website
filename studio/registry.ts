export const sites = {
  dentist: [
    "Dentist",
    "Dental Studio",
    "Explain care with a visual treatment guide",
    "an illustrated treatment guide and clinic tour",
  ],
  gym: [
    "Gym",
    "Strength Club",
    "Turn the weight plate to compare classes",
    "class schedules and membership options",
  ],
  salon: [
    "Hair salon",
    "Élan Salon",
    "Explore hairstyles in a scrolling lookbook",
    "a lookbook with services and pricing",
  ],
  restaurant: [
    "Restaurant",
    "Supper",
    "Browse a vegetarian Indian menu and a feast for two",
    "dish photography and a searchable menu",
  ],
  "real-estate": [
    "Real estate",
    "Property Index",
    "Compare floor plans, features and prices",
    "a filterable catalogue and floor plans",
  ],
  "interior-design": [
    "Interior design",
    "Interior Studio",
    "See how a room changes from plan to finish",
    "a project journal and material library",
  ],
  "hotel-resort": [
    "Hotel & resort",
    "Island Retreat",
    "Browse suites and explore the grounds",
    "suite galleries and a resort guide",
  ],
  coaching: [
    "Coaching",
    "Study Room",
    "Try a lesson before choosing a course",
    "interactive lessons and a course guide",
  ],
  "car-detailing": [
    "Car detailing",
    "Detail Works",
    "Inspect the finish and compare packages",
    "before and after views and package guides",
  ],
  spa: [
    "Spa & wellness",
    "Day Spa",
    "Choose a ritual by time and atmosphere",
    "a treatment finder and spa gallery",
  ],
  "hostel-pg": [
    "Hostel & PG",
    "Shared Living",
    "See rooms, deposits and what rent covers",
    "room tours and rental comparisons",
  ],
  "event-planner": [
    "Event planner",
    "Event Studio",
    "Explore celebrations and styling ideas",
    "event stories and planning packages",
  ],
  "wedding-photography": [
    "Wedding photography",
    "Wedding Stories",
    "Discover wedding albums and film styles",
    "photography portfolios and wedding films",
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
    name: name.trim().slice(0, 40) || "Tulya Jain",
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
  "Tulya Jain",
  process.env.NEXT_PUBLIC_WHATSAPP ?? "917984497635",
  process.env.NEXT_PUBLIC_EMAIL,
  process.env.NEXT_PUBLIC_INSTAGRAM,
  process.env.NEXT_PUBLIC_SITE_URL,
);
export function draft(id: Site, c = contact) {
  const [category, , , feature] = sites[id];
  const message =
    "Hi Tulya, I explored your " +
    category.toLowerCase() +
    " website demo. I’d like a similar website for my business with " +
    feature +
    ". Could you share pricing and a development timeline?" +
    (c.origin ? " " + c.origin + "/" + id : "");
  return {
    message,
    wa: c.phone
      ? "https://wa.me/" + c.phone + "?text=" + encodeURIComponent(message)
      : "",
  };
}
