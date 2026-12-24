import type { Metadata } from "next";
import { contact, sites, type Site } from "./registry";
export function meta(id?: Site, detail = "", path = ""): Metadata {
  const title = id
    ? (detail ? detail + " · " : "") +
      sites[id][1] +
      " — " +
      sites[id][0] +
      " demo"
    : contact.name + " — 12 interactive business websites";
  const description = id
    ? "Fictional " +
      sites[id][0].toLowerCase() +
      " website. " +
      sites[id][2] +
      (detail ? " · " + detail : "") +
      ". Try a sample journey."
    : "Find your industry and try twelve working website demos for Indian businesses.";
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
