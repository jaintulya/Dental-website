import { contact } from "@/studio/registry";
export const dynamic = "force-static";
export default function sitemap() {
  return contact.origin ? [{ url: contact.origin + "/" }] : [];
}
