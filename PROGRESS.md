# Business collection rebuild

Baseline on fb6136d with existing modified components, data and planning notes left intact. Existing typecheck, lint and production build passed (build requires Windows worker permission). Existing contrast and browser scripts need inputs. Installed Next 16.5.1 guides consulted. No public contact assumed.

Order: separate previous application from active routes, build index and first visit, verify. Build gym through restaurant, property through hotel, coaching through spa, then housing and events. Review screenshots by group. Regenerate previews, run production checks and record launch gaps. Keep forms local.

| Route | Direction chosen over alternative | State |
|---|---|---|
| / | tactile card fan + catalogue over live iframes for speed | passed locally |
| /dentist | illustrated step guide over a clinic tour for first-time visitors | passed locally |
| /gym | poster timetable over video for quicker trials | passed locally |
| /salon | selectable portrait spreads over a long tariff | passed locally |
| /restaurant | illustrated supper menu over a chef reel | passed locally |
| /real-estate | compact finder over map-first navigation for phones | passed locally |
| /interior-design | room journal over masonry to keep plans paired | passed locally |
| /hotel-resort | panoramic date search over a drone reel | passed locally |
| /coaching | graph-paper problem over a course brochure | passed locally |
| /car-detailing | light test over an autoplay wash sequence | passed locally |
| /spa | minutes dial over ingredient search | passed locally |
| /hostel-pg | vacancy board over a tour carousel | passed locally |
| /event-planner | layered invitations over a showreel for fast case entry | passed locally |

## Development log

Chrome desktop dental full day and recovery, review, edit, reset and completion passed. Checked first contact sheet and removed teal cast on illustration. Index layout in place, previews pending finished demos. Next group gym, salon, restaurant.

Gym, salon and restaurant implemented. Desktop contact sheet qa-output/batch-gym.jpg reviewed. Next: six homes and comparisons, three rooms with plans and finishes, lagoon stay calculator. Production QA pending.
Property, interior and resort contact sheet inspected. Changed last two property images. Typegen and tsc now pass. Next group: coaching, detailing, spa. Test 3D in the production pass.
Reviewed coaching, car and spa together in Chrome. Distinct opening tasks. Check white text over headlamp during final pass. Next build PG and event cases, export static pages, generate previews, exercise all customer paths.

Reviewed last two desktop entries. Investigate preview decode during property capture. Export and verification pending.
Initial production export generated 29 static paths. 7/7 unit tests pass, axe clear on 13 desktop pages, 25 link targets OK. First journey run found missing Escape focus return. Fixed modal lifecycle. Zoom corrections in progress. Verified three interactive WebGL scenes, lost context and reduced-motion fallback.
Focus restoration now passed on all demos in dev. Full workflows passed except gym completion heading assertion affected by poster uppercase. Restricted poster style to main headings. Initial Lighthouse mobile 93–100 performance, 100 accessibility. Regenerate compressed images and rerun production.
Production checks now pass for 13 entry routes × 5 widths, CSS zoom, 25 links, axe on desktop, 12 nested details, keyboard focus and all journeys plus 3D. Final cover text fix and restaurant compression underway. Rebuild and repeat checks.


## Handoff

Local verification complete on all 13 entries and 12 details. All production browser scripts, 7 unit checks, typecheck, lint, build, local CSP and audit passed. Latest measured mobile lab range 98–100 performance and 100 accessibility. QA.md contains measured limits. Gzip-enabled preview http://127.0.0.1:3219. Export out/ and qa-output/formfolk-static.zip. Regenerate by running npm run build. Local screenshots in qa-output/.
Next launch step is to configure the public name, contact channels and origin, regenerate previews and rebuild. Await explicit approval before publishing, then test on the live domain, real phones and embedded browsers. No live communication or external deployment was performed.
