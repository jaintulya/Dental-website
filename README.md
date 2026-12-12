# Éclat Dental Atelier

Editorial dental clinic website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **lucide-react**, **React Hook Form**, and **Zod**.

## 1. Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run lint     # ESLint checks
npm run build    # Production build + TypeScript verification
npm run start    # Serve the production build locally
```

## 2. Customise Clinic Content in `/data/site.ts`

All editable clinic details live in a single file: [`/data/site.ts`](./data/site.ts).

Update `siteConfig` in `/data/site.ts`:
- **Phone & WhatsApp**: edit `contact.phoneDisplay`, `contact.phoneHref` (`tel:+91...`), `contact.whatsappNumber` (digits with country code, e.g. `919876543210`), and `contact.whatsappMessage`.
- **Clinic details**: edit `clinic.name`, `clinic.addressFull`, `clinic.addressLines`, `clinic.hoursShort`, `clinic.hoursDetail`, `clinic.directionsUrl`, and `clinic.nextOpenSlot`.
- **Treatments & Before/After cases**: edit `siteConfig.treatments` (titles, descriptions, `problem`, `whatWeDid`, `result`, `meta` tags, and per-treatment `beforeImage` / `afterImage`).
- **Doctors, Concerns, Studio points, Testimonial & FAQ**: edit `doctorsSection`, `concerns`, `studioSection`, `testimonial`, and `faqSection`.

## 3. Add Real Clinic Photos

1. Place your `.jpg`, `.png`, or `.webp` photos inside `/public/images/` (for example `/public/images/hero.jpg`, `/public/images/cases/whitening-before.jpg`, `/public/images/doctors/dr-1.jpg`).
2. Add the path in `/data/site.ts`:
   - **Hero**: `hero.heroImage: '/images/hero.jpg'`
   - **Before / After**: set `beforeImage` and `afterImage` inside each entry of `treatments`
   - **Studio**: set `src` inside `studioSection.photos`
   - **Doctors**: set `image` inside `doctorsSection.doctors`
3. Any slot left as `''` automatically renders the minimalist tooth silhouette fallback placeholder via `next/image`-backed `PhotoSlot`.

## 4. Connect Enquiry Delivery (`/api/enquiry`)

The booking form validates name, Indian 10-digit mobile number (`[6-9]\d{9}`), service, and optional preferred date on both client and server (`app/api/enquiry/route.ts`). Right now valid submissions are logged to the server console with a `// TODO` comment marking where to wire email (Resend / Nodemailer) or WhatsApp Business API alerts.

## 5. Deploy on Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js** — no custom build settings needed).
3. Set the environment variable `NEXT_PUBLIC_SITE_URL` to your live domain (e.g. `https://eclatdental.in`) so Open Graph URLs, JSON-LD, `sitemap.xml`, and `robots.txt` resolve to your production domain.
4. Deploy.
