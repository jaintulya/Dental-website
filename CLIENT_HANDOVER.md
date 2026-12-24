# Client Handover Guide — Turning a Demo Into a Live Client Site

> **Important:** All 12 demo sites in this repository use **fictional brand names, addresses, phone numbers, emails, prices, and sample testimonials**. Nothing here constitutes legal advice—have a qualified Indian lawyer review final policies and sector claims before launch.

## 1. Replace Sample Content & Brand Identity

1. Update the site's dedicated content file (`components/<slug>/content.ts`) **and** its aligned subpage data file (`data/<slug>.ts`), plus `data/ecosystem.ts` and `components/showcase/StandaloneSiteChrome.tsx` if keeping the hub.
2. Replace every placeholder phone number (`+91 98000 ...`), email (`*.sample.in`), WhatsApp number, address, staff name, hours, and `₹` price with client-approved details.
3. Update `app/<slug>/layout.tsx` and `app/<slug>/page.tsx` metadata (`title`, `description`, Open Graph tags).
4. **Pre-existing demo slugs to rename (with 301 redirects if already indexed/shared):**
   - `/event-planner/portfolio/jehan-numa-verandah-pheras`
   - `/hotel-resort/rooms/betwa-pool-villa`
5. Remove the `DemoSwitcher` banner (`components/showcase/DemoSwitcher.tsx`) when extracting a single site for a live client domain.

## 2. Images & Performance (`public/assets/` & `public/images/`)

- Current total image weight across `public/assets/` + `public/images/` is **39.33 MB**, with **58 files > 300 KB** (largest: `mandap.jpg` 1,134 KB, `jabalpur-bungalow.jpg` 1,037 KB, `suite-minimal.jpg` 1,004 KB, `sangeet.jpg` 987 KB, `event-planner/hero.jpg` 956 KB).
- Before launch:
  1. Replace mood/reference images with licensed client photography (or generated art saved to `public/images/<slug>/`—never present AI faces as real clients).
  2. Resize hero images to ~1600 px wide and compress to WebP/AVIF under **250–300 KB** (e.g. squoosh.app).
  3. Confirm every `<Image>` has explicit `width`/`height` or `fill` inside an aspect-ratio container, `priority` only on the LCP hero image, and lazy loading below the fold.
- Run Lighthouse against a **real production deployment** targeting LCP `< 2.5s`, CLS `< 0.1`, INP `< 200ms`.

## 3. SEO & Indexing

- Fictional demos emit `robots: { index: false, follow: false }` via `lib/seo.ts` (`noindex = true` default).
- When launching a **real** client site:
  1. Set `noindex: false` in that site's layout/metadata.
  2. Add the real canonical URL and domain to `app/sitemap.ts` and `app/robots.ts`.
  3. Add verified `LocalBusiness` JSON-LD **only** once the client's legal name, street address, phone, opening hours, and geo-coordinates are confirmed.
  4. Verify unique `<title>`, meta description, single `<h1>`, heading order, and OG image preview per route.

## 4. Security & CSP Hardening

- `next.config.ts` already sets `poweredByHeader: false`, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `X-DNS-Prefetch-Control`, `Permissions-Policy`, `HSTS`, and a starter CSP (`frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self';`).
- **After** all images and fonts are confirmed self-hosted (zero external hotlinks), tighten the CSP with explicit `default-src 'self'`, `img-src 'self' data: blob:`, `font-src 'self'`, `connect-src 'self'`, and nonce/hash-based `script-src`.
- Keep `rel="noopener noreferrer"` on external links (`wa.me`, maps, socials).
- Never commit API keys or secrets; store `RESEND_API_KEY` / SMTP / webhook secrets in Vercel Environment Variables.
- Current `npm audit --omit=dev` status: **0 vulnerabilities**. Re-run before every production release.

## 5. India Legal & Compliance Checklist

- **DPDP Act 2023:** Keep a clear privacy/consent note next to every enquiry form and WhatsApp CTA stating what data is collected, the purpose (callback/booking only), and how the user can request deletion (email/phone contact). Update `/legal` with the client's real Grievance Officer / contact email.
- **No unverified claims:** Never invent awards, star ratings, Google review counts, "10,000+ customers", or fake testimonials.
- **Sector-specific checks:**
  - **Dentist / Spa / Gym:** No guaranteed health, cure, or weight-loss outcomes (DCI / CCPA / ASCI rules).
  - **Real Estate:** Replace `RERA: SAMPLE-DEMO-ONLY` with the project's real MahaRERA/RERA registration number and state portal URL, plus accurate carpet-area disclosures.
  - **Restaurant:** Display real FSSAI licence number and GST/service-charge disclosures where applicable.
  - **Hostel / PG:** Document refundable deposit terms, electricity sub-meter rates, and house rules accurately.
  - **Pricing / GST:** Show whether quoted `₹` tariffs are inclusive or exclusive of GST.
- **Cookies:** Add a cookie consent banner **only** if adding non-essential cookies or ad pixels.

## 6. Analytics (Opt-In Only)

- **No visitor-tracking script is installed in this repo.**
- Recommended privacy-friendly options after client approval: **Plausible**, **Umami**, or **Vercel Analytics** (cookie-free).
- Suggested conversion events to wire once approved:
  - `whatsapp_click`
  - `enquiry_form_submit`
  - `phone_call_click`

## 7. Testing & Manual Device Matrix

- Automated checks in repo:
  - `npm run typecheck`
  - `npm run lint`
  - `npm run build`
  - `node scripts/qa-audit.mjs <routes>` (headless Chrome CDP at `1440×900`, `768×1024`, `390×844` checking overflow, broken images, console errors, landmarks, favicon, and `meta[name="robots"]`)
- Recommended additions for client CI: **Lighthouse CI** and **axe-core** accessibility scans.
- Manual real-device checks before sign-off:
  - iPhone Safari (iOS latest, 390px) — sticky scenes, `100svh`, touch scroll, WhatsApp handoff
  - Android Chrome (mid-range device) — animation smoothness, lazy Three.js fallback on `/gym`
  - Desktop Chrome + Safari/Firefox — keyboard Tab order, focus rings, `prefers-reduced-motion: reduce`

## 8. Vercel Deployment Notes

- Set **Root Directory** to `.` (do **not** point to `showcase/`).
- Framework preset: **Next.js** (Node 22.x recommended).
- Configure preview deployments for PRs, production custom domain + HTTPS, and custom `not-found.tsx` verification.
- Review `next.config.ts` caching/image rules (`cacheComponents: true`, `partialPrefetching: true`, AVIF/WebP).
- Verify `POST /api/enquiry` rate-limiting and real delivery backend (currently demo logging only unless wired to email/CRM env vars).

## 9. Remaining Weak Spots to Upgrade With Real Client Assets

- `/hotel-resort`: Existing `hero.jpg` is a colonial courtyard with umbrellas rather than sandstone arches and a still lantern pool.
- `/spa`: `Italiana` display hairlines are delicate at 1× scale; existing `hero.jpg` shows treatment beds rather than a stone water basin.
- `/interior-design`: `living-stone.jpg` shows a Western stone-fireplace room rather than Indian limewash.
- `/event-planner`: Pre-existing route (not rebuilt) still uses `Montserrat`.
- `/dentist` & `/coaching`: Left visually intact as agreed; swap dentist/coaching real client photos and verified numbers at handover.
