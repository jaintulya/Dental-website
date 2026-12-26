# Portfolio verification · December 2026

## Scope

Static Next.js export served with scripts/serve.mjs on the Windows loopback address, port 3221. Chrome via Playwright. The public site was not changed. REVIEW.md lists the route inventory, decisions, mobile adaptations, limits and links to local screenshots. DESIGN.md records the brief. Run commands are in README.md.

## Mobile Lighthouse

tests/lab.mjs uses the Lighthouse mobile simulation with default throttling and headless Chrome. These are individual local measurements. The restaurant and wedding covers were retested after tuning the food images and the wedding entrance. Other measurements precede the final addition of tiny inline fallback images to the shared bundle. The latest wedding lab result preceded a CSS adjustment to keep the opening title inside the viewport. No field INP is available.

Route | Performance | Accessibility | LCP s | CLS | Blocking ms | KiB | Best practices | SEO
---|---:|---:|---:|---:|---:|---:|---:|---:
index | 100 | 100 | 0.91 | 0.0008 | 53 | 868 | 100 | 66
dentist | 100 | 100 | 1.81 | 0.0004 | 29 | 451 | 100 | 66
gym | 100 | 100 | 1.88 | 0.0026 | 33 | 421 | 100 | 66
salon | 100 | 100 | 1.58 | 0.0031 | 27 | 617 | 100 | 66
restaurant | 99 | 100 | 2.26 | 0.0008 | 63 | 564 | 100 | 66
real-estate | 97 | 100 | 2.41 | 0.0032 | 132 | 791 | 100 | 66
interior-design | 98 | 100 | 2.33 | 0.0011 | 44 | 544 | 100 | 66
hotel-resort | 99 | 100 | 2.11 | 0.0002 | 27 | 686 | 100 | 66
coaching | 99 | 100 | 0.91 | 0.0000 | 126 | 421 | 100 | 66
car-detailing | 100 | 100 | 1.58 | 0.0003 | 43 | 402 | 100 | 66
spa | 100 | 100 | 1.50 | 0.0005 | 27 | 442 | 100 | 66
hostel-pg | 99 | 100 | 2.25 | 0.0004 | 24 | 616 | 100 | 66
event-planner | 98 | 100 | 2.18 | 0.0170 | 70 | 717 | 100 | 66
wedding-photography | 99 | 100 | 2.26 | 0.0014 | 31 | 586 | 100 | 66

The first pass recorded LCP of 2.86 s for the restaurant and 2.94 s for the wedding cover. The 768 px food source now weighs 64,916 bytes, down from 97,142. Thumbnail sizing now reflects the actual menu and course widths. The first wedding photo opens at full visibility and gently settles. Later slides retain their curtain transition. Raising the source selection floor for the portrait cover improved the 1x mobile crop. The two retests measured 2.255 s LCP each to three decimals. See qa-output/motion/lab-initial.json and qa-output/lab.json.

Search indexing is intentionally disabled on the samples and on the local showcase without an origin. SEO scored 66 locally. Configure NEXT_PUBLIC_SITE_URL for the principal showcase, then verify robots, sitemap, canonical and sharing URLs on the approved deployment. The samples retain noindex. The local security headers are checked by tests/browser.mjs. Check hosting-specific redirects, caching, CSP and custom error responses independently on the intended host.

## Creative and loading review

- Compared full-height renders at 1440 and 390 px, with 844 × 390 landscape overflow checks. See qa-output/before and after, including hero1440.jpg, hero390.jpg, full1440.jpg and full390.jpg. Chapter contact sheets live at qa-output/chapters-1440.jpg and chapters-390.jpg. Individual internal captures use qa-output/pages/ followed by the path with slashes replaced by underscores and the width suffix.
- Delaying local art requests by 650 ms reproduced blank dental, salon and automotive photos at DOM readiness. Each now has a small inline image underneath the responsive source. The cold captures end in -cold.jpg. No initial WebGL runtime is required. The five optional scenes render on demand, cap pixel ratio, observe visibility, dispose of resources on exit and retain their static fallback.
- Camera distance was increased after the first scroll sheets showed cropped corners. Reveals preserve full text contrast and gym translations stay inside mobile gutters. The car photo uses the section timeline so clipping the photograph does not freeze the pan.
- During the 390 px state check the browser reported 162–165 KiB encoded JS for most demos. Dentistry and interiors loaded the additional 3D chunk as they moved towards a model and reached about 307–308 KiB. See qa-output/states/results.json. These numbers depend on the interactions and cache.

## Results

- Production export completed. ESLint and type checking passed. All three Node tests passed. The test loader printed a module-type detection warning.
- All 14 homepages and 119 internal pages passed. The 129 distinct local targets collected directly from homepages returned HTTP 200. The whole-export link inventory includes routes linked through secondary pages and covers all 133 documents. Desktop axe reported no violations under the configured tags. No unexpected production browser errors were reported.
- All 13 journeys and five model rotations passed. The disabled-JavaScript smoke test passed across 14 entry points. Header fit, title and description uniqueness, 13 demo icons and exported previews passed. The 42 public preview images represent one desktop, one mobile and one social image per route.
- Test evidence is local in qa-output/routes.json, internal.json, identity.json and states/results.json. The invitation, wedding sequence, portfolio controls and demo switcher were exercised.

## Test coverage

The main browser and internal-page scripts cover 320, 360, 390, 430, 768, 1024, 1440 and 1920 CSS pixels. Entry checks include 200% CSS zoom, menu dismissal, failed requests, console errors, image decoding, headings, response headers and link targets. The internal sweep uses reduced motion, inspects metadata and checks both portfolio actions, demo disclosure and contact controls. Desktop axe checks use the configured WCAG A/AA and best-practice tags. Automated checks do not prove WCAG conformance.

tests/identity.mjs checks distinct titles, descriptions, icons, preview consistency, header fit and multiple scroll states. tests/journeys.mjs covers service navigation, return position, grid/list, demo switching, date feedback, keyboard and touch, gallery navigation, filters and search, history, direct entry, 404, clipboard fallback, five rotations, local enquiries and developer drafts. tests/static.mjs checks entry points with JavaScript disabled on a 360 px viewport. tests/states.mjs checks the exported document link inventory, the cover carousel and individual interactions at 390 and 1440 px, refresh, history, and a failed optional scene download.

tests/covers.mjs compares computed animation states at the top and after scrolling for every homepage at 390 and 1440 px. tests/motion.mjs captures three scroll positions for each of five WebGL scenes at both widths and checks manual takeover, return to the poster, pointer tilt and a reduced-motion example. Captures and reports are in qa-output/motion/.

The shared Portfolio control was verified on every sample homepage and one internal page per brand at 390 and 1440 px. The 52 checks covered menu visibility, the dashboard link, all 13 demo options, the developer enquiry action and horizontal fit. Screenshots are in qa-output/portfolio-dock/. The browser journey confirmed switching from wedding photography to the restaurant and opening the developer draft for each brand. The disabled-JavaScript smoke test confirmed a visible development link on every entry page. Dental Studio's treatment grid was adjusted after a 200% zoom check exposed horizontal overflow.

## Boundaries

No external messages, bookings, payments or publishing. Verify the configured developer WhatsApp number with its owner before launch. No live delivery test was performed. Simulated phone sizes, touch and software WebGL cannot verify physical devices, native screen readers, Safari or Firefox. Full-length capture and visual comparison covered homepages. Internal-page captures show opening viewports, complemented by whole-document automated image and layout checks. All imagery and business details are illustrative. No original wedding footage was provided. The film offering uses still storyboards. Static CMS, inventory and admin workflows are outside this demonstration.
