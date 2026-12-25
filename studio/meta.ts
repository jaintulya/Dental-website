import type { Metadata } from "next";
import { contact, sites, type Site } from "./registry";
export function meta(id?: Site, detail = "", path = ""): Metadata {
  const title = id
    ? (detail ? detail + " · " : "") +
      sites[id][1] +
      " — " +
      sites[id][0] +
      " demo | Tulya Jain"
    : "Tulya Jain — Full Stack Developer | Website portfolio";
  const description = id
    ? "Explore " +
      (detail || sites[id][1]) +
      " in this fictional " +
      sites[id][0].toLowerCase() +
      " website by Tulya Jain. " +
      sites[id][2] +
      "."
    : "Explore 13 interactive business website designs by Tulya Jain, Full Stack Developer. Browse sample websites and discuss your project.";
  const url = contact.origin
    ? contact.origin + (id ? "/" + id + path : "/")
    : undefined;
  return {
    title,
    description,
    robots: { index: !!url && !id, follow: true },
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "en_IN",
      images: url
        ? [
            {
              url: contact.origin + "/preview/" + (id || "index") + ".jpg",
              width: 1200,
              height: 630,
              alt: title,
            },
          ]
        : [],
    },
  };
}
