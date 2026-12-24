# Website Portfolio — 12 Standalone Business Websites

A Next.js 16 portfolio showcase featuring a gallery-grade dashboard (`/`) and **12 completely distinct, standalone sample client websites** built for cold outreach and client demos.

## Included Websites

| # | Route | Sample Brand | City |
|---|-------|--------------|------|
| 01 | `/dentist` | Toothwright Dental Practice | Bhopal |
| 02 | `/gym` | Barbell Foundry | Indore |
| 03 | `/salon` | Mirai & Comb Hair Atelier | Lucknow |
| 04 | `/restaurant` | Babul & Brass Kitchen | Jaipur |
| 05 | `/real-estate` | Verandah & Plinth Advisory | Jabalpur |
| 06 | `/interior-design` | Plaster & Plumbline Studio | Nagpur |
| 07 | `/hotel-resort` | Chhatri Nine Riverhouse | Orchha |
| 08 | `/coaching` | Sankhya 96 Institute | Kota |
| 09 | `/car-detailing` | Tarmac 91 Detailing Bay | Lucknow |
| 10 | `/spa` | Pranaamya Bathhouse & Spa | Bhubaneswar |
| 11 | `/hostel-pg` | Aangan 24 Student Living | Bhopal |
| 12 | `/event-planner` | Zarokaar Celebrations | Bhopal |

Every route ships its own fictional identity, typography pairing, color palette, navigation system, scroll-linked motion (`prefers-reduced-motion` safe), dynamic `<title>`, custom SVG favicon, `theme-color`, canonical URL, and Open Graph / Twitter preview metadata.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification Commands

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript check (tsc --noEmit)
npm run build      # Production build (Next.js 16 Turbopack)
npm run qa         # Headless Chrome CDP audit (requires dev server on :3000)
```

## Security, Privacy & Environment Variables

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your production domain (defaults to `https://tulya-sample.vercel.app`) so `sitemap.xml`, `robots.txt`, canonical tags, and Open Graph previews resolve accurately.

- Security headers (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors` CSP) are configured in `next.config.ts`.
- `/api/enquiry` enforces same-origin validation, JSON `Content-Type`, 8 KB body limit, silent honeypot protection, best-effort single-instance rate limiting, and masked phone logging. For multi-region production traffic, connect Upstash Redis or Vercel Firewall WAF plus Resend / WhatsApp Cloud API.
- Sample data disclaimer, DPDP Act 2023 privacy summary, and terms live at `/legal`.

## Deployment (Vercel)

1. Push to GitHub / GitLab / Bitbucket (verify `outreach.txt` and `sent_log.csv` remain gitignored).
2. Import in Vercel with the default Next.js preset.
3. Configure `NEXT_PUBLIC_SITE_URL` in Project Environment Variables.
4. Optionally enable **Vercel Analytics** and **Speed Insights** for cookie-free Core Web Vitals tracking.
