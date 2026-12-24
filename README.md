# Formfolk · business website collection

One portfolio, twelve fictional businesses, six property listings, three interior projects and three event albums. Next.js App Router exports static HTML. There is no booking API, tracking, authentication, payment or database. Demo choices are React state. A single sessionStorage key, catalogue, holds only portfolio navigation state for Back and return. Closing a simulation keeps choices on that page until reset or navigation.

## Local development

Use Node 22.20 or a compatible newer release, npm and a locally installed Google Chrome for browser checks. In PowerShell use npm.cmd if npm.ps1 is restricted.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a fresh production run use a second terminal.

```sh
npm run lint
npm run typecheck
npm test
npm audit
npm run build
npm start
```

The preview binds to http://127.0.0.1:3218 by default. PORT overrides the port. It serves the exported files with clean paths, a 404 page, compression and the generated per-document headers. Use a static host for public traffic. If route types from another checkout linger, run npx next typegen before type checking.

With the preview running, run these commands from the repo root. QA_BASE_URL overrides the test origin. The last two lines are optional for a local Lighthouse run. Lighthouse stays outside the app dependency tree.

```sh
npm run verify
npm run journeys
npm run details
npm install --prefix .planning/lab lighthouse@13.9.1
npm run lab
```

Screenshots, comparison sheets and machine-readable results go in qa-output/. The older scripts/qa-audit.mjs and contrast-check.mjs utilities remain available. See QA.md for measured coverage and limits.

## Public settings

Copy .env.example to .env.local and fill only values meant to be public. Restart development and rebuild after changes. No secrets belong in these fields.

| Setting | Value |
|---|---|
| NEXT_PUBLIC_NAME | Designer or studio display name. Formfolk is the default creative identity. |
| NEXT_PUBLIC_WHATSAPP | Public country code and number, 8–15 digits without a plus sign or spaces |
| NEXT_PUBLIC_EMAIL | Public designer mailbox |
| NEXT_PUBLIC_INSTAGRAM | HTTPS profile on instagram.com |
| NEXT_PUBLIC_SITE_URL | Bare public HTTPS origin without credentials, path, query or fragment |

Without a contact method, visitors can select or copy a draft. No draft is sent automatically. WhatsApp opens only on an explicit visitor click. Contact links never carry simulated visit or order choices. Without an origin, indexing is off, the sitemap has no entries and canonical and social image URLs are omitted. With an origin, only / is indexable and listed. Crawlers may read noindex, follow on sample pages. Check all configured values and preview cards on the actual domain.

## Editing

- studio/registry.ts contains category names, contact validation, feature text and drafts. studio/meta.ts constructs metadata. studio/math.ts owns prices, date logic and filters.
- app/portfolio.tsx and app/portfolio.css contain the studio. Each app/<industry>/experience.tsx and brand.css pair has independent markup and styles. Edit local fixture arrays there. Listings, interiors and events use data.ts with stable slugs and statically generated detail pages.
- studio/ui.tsx contains accessible shared controls and review steps. studio/model.tsx and scene.ts load procedural geometry on demand. The shared base CSS contains primitives and responsive navigation.
- ASSETS.md lists sources and licences. RESEARCH.md describes reference observations. After changing a design, start development and run npm run previews against localhost:3000, then npm run build. Set QA_BASE_URL if using a different preview server. Keep public/preview in version control. A screenshot captures the sample calendar on capture day. Live controls use the visitor’s local day.
- legacy/ preserves the earlier app, including its inactive API, public files and README. Earlier components, data and lib directories are retained outside the active route graph. The earlier CLIENT_HANDOVER.md and planning notes describe the previous generation.

## Static deployment

Deploy only out/ after reviewing the preview, setting the public origin and obtaining publication approval. Example commands for an authenticated Netlify CLI with the intended project already linked are below. The final command publishes.

```sh
npm ci
npm run build
netlify deploy --dir=out --prod
```

The build runs scripts/headers.mjs, hashing the actual inline Next bootstrap scripts. out/_headers targets static hosts supporting that format. out/policies.json gives per-file equivalents for a custom server. Keep HTML unchanged after hashing. Do not enable script injection or HTML rewriting. Allow clean URLs to resolve /name to /name.html, use /404.html for missing routes and test both direct and refreshed nested URLs. Verify HTTPS redirect, certificates, MIME types, headers on aliases and error responses, and compression on the final host. Configure HSTS only after confirming domain and subdomain coverage. No deployment was made during this work.
