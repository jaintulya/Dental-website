import type { Metadata } from 'next';

/**
 * Serializes a JSON-LD object safely for inline <script type="application/ld+json">.
 * Escapes `<` to prevent `</script>` breakout / XSS per Next.js official guidance.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

interface NicheSocialMetaInput {
  route: string;
  siteName: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Fictional portfolio demos stay `noindex` until converted for a real client. */
  noindex?: boolean;
}

/**
 * Builds consistent canonical, robots, Open Graph, and Twitter card metadata
 * for standalone niche layouts so WhatsApp/social link previews render
 * the specific business title and hero photograph.
 */
export function buildNicheSocialMeta({
  route,
  siteName,
  title,
  description,
  image,
  imageAlt,
  noindex = true,
}: NicheSocialMetaInput): Pick<Metadata, 'alternates' | 'robots' | 'openGraph' | 'twitter'> {
  return {
    alternates: {
      canonical: route,
    },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: route,
      siteName,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
