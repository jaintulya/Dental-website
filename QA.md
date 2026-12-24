# Local release checks

Windows, Node 22.20, Next.js 16.5.1 static export, Chrome via Playwright Core. Production preview on 127.0.0.1:3219 with gzip and generated headers. No external publication. This matrix uses one mobile Lighthouse 13.9.1 lab sample per route with the default simulated mobile profile, including targeted reruns after refinements. Scores can vary with hardware. No field data or field INP was collected.

| Route | Browser journey and edge exercised | Result | Perf / a11y | LCP s | CLS | TBT ms | KiB |
|---|---|---|---|---:|---:|---:|---:|
| / | Grid, list, cover, Back and scroll, draft fallback | Pass | 99 / 100 | 1.73 | 0 | 67.5 | 755 |
| /dentist | Treatment, full day and next slot | Pass | 100 / 100 | 1.70 | .0005 | 45 | 272 |
| /gym | Advanced filter, full class and next session | Pass | 99 / 100 | 1.94 | .0044 | 65.5 | 368 |
| /salon | Curl compatibility, gloss and ₹2,600 total | Pass | 99 / 100 | 1.61 | .0051 | 66 | 508 |
| /restaurant | Vegan filter, full 7 pm and 8 pm alternative | Pass | 98 / 100 | 2.44 | 0 | 42 | 379 |
| /real-estate | No results, reset, compare two, reload and view | Pass | 99 / 100 | 1.85 | 0 | 104 | 761 |
| /interior-design | Project, plan alongside result, cane brief | Pass | 100 / 100 | 1.70 | .0001 | 43.5 | 422 |
| /hotel-resort | ₹9,600 stay, reversed or equal dates, four guests and ₹20,200 villa | Pass | 99 / 100 | 1.99 | .0008 | 66 | 558 |
| /coaching | Wrong and right answer, switch track and try batch | Pass | 100 / 100 | 1.07 | .0080 | 36 | 314 |
| /car-detailing | Keyboard wipe, SUV plus wheel clean, ₹2,400 | Pass | 100 / 100 | 1.68 | 0 | 60.5 | 350 |
| /spa | 30 minute limit, one match and visit | Pass | 100 / 100 | 1.67 | 0 | 57.5 | 415 |
| /hostel-pg | ₹17,000 due, full single and double alternative | Pass | 99 / 100 | 1.94 | .0005 | 42 | 285 |
| /event-planner | Corporate album, change to 500 guests and floral mood | Pass | 100 / 100 | 1.80 | .0026 | 32.5 | 530 |

## Verification

- Production build, ESLint, TypeScript and seven Node tests passed. npm audit reported zero known vulnerabilities. npm emitted existing ESLint peer-range warnings during installation. Node 22 emits a harmless module detection warning when running TypeScript fixtures.
- All entry pages were checked at 320, 390, 768, 1024 and 1440 CSS pixels, plus a 200% CSS zoom stress check at 780. No document overflow detected. Reviewed mobile and desktop full-page captures in groups. Adjusted the tooth tint, replaced two duplicated property photos, corrected the fan lettering, added the favicon and addressed zoom reflow. Menu opens and closes with Escape. The 25 internal destinations and in-page anchors resolve. Every nested item opened and refreshed independently and had a distinct title. The invalid listing path returned HTTP 404 and the collection link worked.
- Twelve phone-width journeys exercise the sample review, edit with preserved totals, reset, finish and dismissal states. Only same-origin GETs were observed during the production journeys. Demo choices wrote no localStorage or sessionStorage keys. Clipboard-denied manual selection and mocked success feedback were checked. Unit tests construct encoded WhatsApp URLs with synthetic settings for every category, including the ampersand and Unicode apostrophe. Real contact accounts were never opened or messaged.
- Checked keyboard activation, dialog tab containment, Escape focus return, arrow-key comparison and reduced motion. axe-core 4.14.1 reported zero violations on 13 desktop entry pages under the configured tags. The 13 representative colour pairs in the contrast utility ranged from 5.03 to 16.75. Chrome captured and rotated all three interactive scenes. Simulated context loss and reduced motion returned to static content. Software WebGL was enabled for this test.
- All entry responses had CSP, framing, MIME, referrer and permissions headers. No entry page console errors, hydration failures or undecodable images remained. Static hashes matched the exported scripts. The build generated 30 static paths including the icon, metadata files and error handling.
- The largest lab transfers were property and the studio. On-demand Three.js is the largest separate JavaScript chunk at about 556 kB before compression. The first uncompressed lab run scored 93–100 performance. Compression, image sizing and quality adjustments brought the highest observed LCP in the latest samples to 2.44 s. Total blocking time (TBT) is a lab measurement. Field responsiveness remains unknown.

## Evidence and release limitations

Full pages in qa-output/<slug>-390.jpg and qa-output/<slug>-1440.jpg use index for the studio. sheet-*.jpg contains side-by-side comparisons and model-*.png contains scene checks. routes.json, journeys.json, lab-first.json and lab.json record the results locally. Run the README commands to reproduce them. tests/batch.mjs is the earlier development review tool.

Physical phones, WhatsApp and Instagram embedded browsers, real assistive hardware, screen readers, weak physical GPUs and live social scrapers were unavailable. Automated tests and visual inspection do not certify all WCAG criteria, every image-overlay contrast or every possible form combination. Production domain, contact ownership, live HTTPS, HSTS scope, host-specific path aliases, header delivery and field percentiles await owner setup and an approved deployment. The blank contact and origin settings are intentional. All prices and availability are illustrative.
