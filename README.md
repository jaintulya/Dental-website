# Tulya Jain · Full Stack Developer

Static frontend portfolio with 13 fictional businesses. The showcase and 132 sample pages export to 133 content documents. No information is submitted to a business. Only the website development action offers a real WhatsApp link. Every sample includes a disclosure and a route back to the collection.

## Run and review

Use Node 22.20 or compatible newer Node with npm. In PowerShell use npm.cmd if needed.

```sh
npm ci
npm run dev
```

For production verification run `npm run build`, then `npm start`. Open http://127.0.0.1:3218. The server reads the static export in out/ and applies per-document policies. Dev mode does not represent the static header configuration.

Run the following from a second terminal with Chrome installed.

```sh
npm run typecheck
npm run lint
npm test
npm run verify
npm run journeys
npm run details
node --experimental-strip-types tests/static.mjs
node --experimental-strip-types tests/identity.mjs
node --experimental-strip-types tests/states.mjs
node --experimental-strip-types tests/portfolio-dock.mjs
node --experimental-strip-types tests/review.mjs after
node tests/covers.mjs
node tests/motion.mjs
node tests/shift.mjs index dentist
node tests/batch.mjs
```

The default port is 3218. For the review on 3221 set `$env:PORT="3221"` before starting the server and `$env:QA_BASE_URL="http://127.0.0.1:3221"` in the test shell. Set QA_BASE_URL to the running server before running `npm run previews` and rebuild after regenerating screenshots. The capture script updates an existing out/preview directory as it goes so the dashboard itself shows the latest captures. For the optional mobile Lighthouse suite, install the audit tools with `npm install --prefix .planning/lab --ignore-scripts lighthouse chrome-launcher` then run `npm run lab`. Browser output is local in qa-output/. See QA.md for results and limitations.

## Project map

- app/portfolio.tsx and portfolio.css contain the industry filters, animated photo fan, project spreads, list, about section and contact actions. Only display and return preferences are stored in sessionStorage.
- app/<industry>/ contains each site's experience, colours, typography, content and static page routes. studio/ holds shared controls, navigation, accessibility, rendering, procedural geometry, contacts and metadata.
- public/art holds local WebP images. public/preview contains real Chrome captures. See ASSETS.md for artwork and DESIGN.md for the current brief. DIRECTION.md records the design choices. REVIEW.md links to the latest local screenshots. Scroll motion is progressive. The diagrams and photos remain available if the optional Three.js chunk cannot load.
- The public developer WhatsApp value defaults to the existing portfolio contact in studio/registry.ts. A blank NEXT_PUBLIC_WHATSAPP disables the direct link. Email and Instagram are optional. No build-time public variable should contain a secret.
- Every sample page has one Portfolio control with the dashboard link, a demo selector and a website development enquiry. The enquiry opens a draft for the current design. The fictional business appointment and contact controls remain within each sample.
- Configure NEXT_PUBLIC_SITE_URL with the real HTTPS origin to enable absolute social images, canonicals and the showcase sitemap entry. Without an origin every route is noindex. Sample routes stay noindex with an origin too.
- Deploy only out/ with clean URLs, custom 404 and response headers as described in CLIENT_HANDOVER.md. The older components and data directories are outside the current route tree. Earlier design notes are historical.
