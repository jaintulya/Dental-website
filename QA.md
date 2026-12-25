# Portfolio verification

## Browser coverage

The static build exports 127 content documents with 127 distinct titles. Two additional error documents are excluded. Chrome on Windows ran locally against the exported HTML and document-specific headers. Layout tests used 320, 360, 390, 430, 768, 1024, 1440 and 1920 CSS pixels. The primary sweep also checked 200% CSS zoom, mobile menu and Escape, decoded local images, heading count, navigation, external requests, console exceptions and noindex. All 14 entry pages passed and 127 collected local links resolved. The internal sweep checked the other 113 routes with reduced motion, both portfolio actions, metadata, main headings, disclosure, contact panels, asset loading, runtime errors and overflow. All passed. Desktop axe scans reported no violations in the configured WCAG A/AA and best-practice tags across the two sweeps. Automated checks cannot establish full accessibility conformance.

## Mobile Lighthouse observations

Local mobile simulation during development. Scores out of 100, transfer rounded to KiB, LCP in seconds, blocking time in milliseconds. Individual runs vary. Restaurant, event and wedding were rerun after the image pass. Restaurant rose from 86 to 95, with transfer falling from 910536 to 755181 bytes. The 2.5 second LCP target was exceeded on dental, dining, resort and events in these runs. All sample documents intentionally use noindex, as does the local showcase without a public origin. The low SEO score reflects the local preview context. No field INP, percentile data or deployed network measurements exist.

| Route | Main interaction | Performance | Accessibility | LCP | CLS | Blocking | KiB | Best practices | SEO |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| / | Cover fan, grid/list and return position | 100 | 100 | 1.51 | 0.0000 | 41 | 779 | 100 | 66 |
| /dentist | Treatment categories and cutaway model | 97 | 100 | 2.63 | 0.0022 | 28 | 492 | 100 | 66 |
| /gym | Class day, level and fitness goal | 100 | 100 | 1.88 | 0.0037 | 49 | 375 | 100 | 66 |
| /salon | Style, gloss, time and fee | 100 | 100 | 1.58 | 0.0019 | 27 | 437 | 100 | 66 |
| /restaurant | Menu search, dietary and tasting choices | 95 | 100 | 2.86 | 0.0006 | 68 | 737 | 100 | 66 |
| /real-estate | Bedroom filters, comparison and plans | 98 | 100 | 2.41 | 0.0007 | 33 | 769 | 100 | 66 |
| /interior-design | Room filter, sketch slider and materials | 98 | 100 | 2.33 | 0.0001 | 25 | 521 | 100 | 66 |
| /hotel-resort | Guest count, suite views and dates | 95 | 100 | 2.93 | 0.0014 | 35 | 656 | 100 | 66 |
| /coaching | Triangle lesson and batch selector | 98 | 100 | 0.90 | 0.0000 | 173 | 356 | 100 | 66 |
| /car-detailing | Inspection light, wipe and paint model | 100 | 100 | 1.58 | 0.0003 | 51 | 357 | 100 | 66 |
| /spa | Time and atmosphere | 100 | 100 | 1.51 | 0.0004 | 33 | 421 | 100 | 66 |
| /hostel-pg | Occupancy, rent and deposit | 99 | 100 | 2.26 | 0.0004 | 29 | 452 | 100 | 66 |
| /event-planner | Theme selection and event stories | 95 | 100 | 3.01 | 0.0000 | 36 | 659 | 100 | 66 |
| /wedding-photography | Album filters, storyboards and packages | 98 | 100 | 2.41 | 0.0007 | 36 | 535 | 100 | 66 |

## Creative review

| Experience | Visual decision and review |
|---|---|
| Portfolio | Orange monogram and overlapping dimensional covers lead to real screenshots. Simplified the mobile header and fixed the last grid tile at zoom. |
| Dentistry | Mint, apricot and a portrait lead to an educational model. Replaced the route prefetch that produced a 404 on the static server. |
| Strength | Acid yellow poster, condensed type, cobalt training block and timetable. Removed a duplicate pricing section. |
| Salon | Powder blue fashion spread, burgundy Bodoni and three large silhouettes. The chair control shows the price effect of adding gloss. |
| Restaurant | Full-bleed food, saffron, dark red, a rotating tasting selection and searchable menu. Corrected chapter contrast. |
| Property | Blue architecture index with a structured comparison. Grouped the widely spaced filters and clarified removal. |
| Interiors | Asymmetric room journal, material samples and a sketch-to-finish comparison. The 3D room is an illustrative scale reference. |
| Resort | Lagoon panorama, curved type, guest-led room guide and miniature island. Dining and activities now use dedicated photography. |
| Coaching | Grid paper and a tilted diagram. A yellow schedule strip closes the empty gap below the lesson. |
| Detailing | Silver light and red italic lettering. A movable reflection and simulated haze demonstrate the finish. |
| Spa | Translucent pool medallion, botanical palette and quiet spacing. Wrapped the last action at zoom. |
| Housing | Transit-board typography with sky and yellow panels. Adjusted the mobile rent row to use two columns. |
| Planning | Emerald garden arch and offset dance print. The occasion gallery and production sequence distinguish it from dining. Restored dark chapter backgrounds. |
| Wedding | Wide film frames, near-black surfaces and apricot accents. Filtered story photographs replace a conventional service grid. Films are still concepts. |

## Evidence and limits

- qa-output/routes.json and internal.json hold route results. The local full-page files use the route name and 1440 or 390 suffix. sheet-* groups the 14 entries. pages/ contains desktop and mobile viewport captures of internal routes. chapters-* are their contact sheets. model-* shows the five WebGL views.
- Inspected grouped desktop and mobile captures and revisited low-contrast chapters. Tested development drafts without opening WhatsApp or sending messages. Fictional business actions are local copy previews. No appointments, payments, admin or live inventory were tested because they are outside the corrected scope.
- The test environment supplies desktop Chrome, simulated viewports, synthetic touch events and software WebGL. Physical-device behaviour, Safari, Firefox, native screen readers, production hosting, live social crawlers and WhatsApp delivery remain unverified. Deployment was not requested. No live video was supplied. The before view in the interiors demonstration is a drawing and automotive haze is simulated.

## Regression checks

The production export, TypeScript, ESLint, three Node tests and all thirteen demo journeys passed. Checked portfolio cover and view switching, direct portfolio return, nested restaurant reload and Back, the 404, touch events, invalid stay dates, no-clipboard selection, model rotation and static fallback. Rapid navigation exposed a browser transition cancellation. Replaced it with an entrance animation on the page text and reran journeys and primary verification successfully. The internal axe sweep used reduced motion before this last animation-only change.

The committed lockfile is unchanged. The preceding revision recorded a clean dependency audit with existing ESLint peer-range warnings. That is a historical result. A fresh dependency audit was not performed. Node emitted a module-type detection warning on the TypeScript test imports. Local audit tooling is isolated under .planning/lab.
New creative redesign in progress. Earlier results above are a baseline pending fresh builds and visual review.
