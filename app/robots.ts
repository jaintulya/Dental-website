import { contact } from "@/studio/registry";
export const dynamic = "force-static";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: contact.origin ? contact.origin + "/sitemap.xml" : undefined,
  };
}
