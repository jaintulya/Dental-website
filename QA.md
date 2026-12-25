# Portfolio verification

## Browser coverage

The static build exports 133 content documents with 133 distinct titles and descriptions. Two additional error documents are excluded. Chrome on Windows ran locally against the exported HTML and document-specific headers. Layout tests used 320, 360, 390, 430, 768, 1024, 1440 and 1920 CSS pixels. The primary sweep also checked 200% CSS zoom, mobile menu and Escape, decoded local images, heading count, navigation, external requests, console exceptions and noindex. All 14 entry pages passed and 133 collected local links resolved. The internal sweep checked the other 119 routes with reduced motion, both portfolio actions, metadata, main headings, disclosure, contact panels, asset loading, runtime errors and overflow. All passed. Desktop axe scans reported no violations in the configured WCAG A/AA and best-practice tags across the two sweeps. Automated checks cannot establish full accessibility conformance.

## Mobile Lighthouse

The index was rechecked after restoring the light theme. One local mobile simulation per entry route on the static export. Time and transfer vary with the environment. Resort and wedding exceeded the 2.5 s LCP target. Inspect their image request waterfall on the intended host before changing the crops or image quality. SEO results include intentional noindex on all fictional sites and on the local index without a configured public origin.

Route | Performance | Accessibility | LCP s | CLS | Blocking ms | KiB | Best practices | SEO
---|---:|---:|---:|---:|---:|---:|---:|---:
index | 100 | 100 | 1.51 | 0.0000 | 52 | 852 | 100 | 66
dentist | 97 | 100 | 1.81 | 0.0004 | 172 | 425 | 100 | 66
gym | 100 | 100 | 1.88 | 0.0020 | 49 | 406 | 100 | 66
salon | 100 | 100 | 1.58 | 0.0031 | 59 | 599 | 100 | 66
restaurant | 100 | 100 | 0.91 | 0.0007 | 55 | 778 | 100 | 66
real-estate | 98 | 100 | 2.41 | 0.0032 | 58 | 775 | 100 | 66
interior-design | 98 | 100 | 2.33 | 0.0021 | 67 | 527 | 100 | 66
hotel-resort | 94 | 100 | 3.08 | 0.0002 | 39 | 715 | 100 | 66
coaching | 100 | 100 | 0.90 | 0.0000 | 28 | 406 | 100 | 66
car-detailing | 100 | 100 | 1.58 | 0.0005 | 51 | 385 | 100 | 66
spa | 98 | 100 | 1.91 | 0.0005 | 46 | 428 | 100 | 66
hostel-pg | 99 | 100 | 2.26 | 0.0012 | 26 | 601 | 100 | 66
event-planner | 99 | 100 | 2.18 | 0.0170 | 33 | 702 | 100 | 66
wedding-photography | 94 | 100 | 2.86 | 0.0009 | 158 | 567 | 100 | 66

## Functional checks

Production build, ESLint, TypeScript and all three Node tests passed. Node printed a module-type detection warning when importing the TypeScript registry. No deployment or external messages were attempted.

- Browser journeys exercised all 13 industries, including category-specific developer drafts, the switcher, direct return, project views, service navigation, touch and keyboard, clipboard fallback, gallery and wedding album interactions. Simulated business enquiries stay local. Tests inspect the developer URLs without contacting WhatsApp.
- Static checks covered entry navigation, headings, developer links and overflow at 360 px with JavaScript disabled on all 14 homepages. The enhanced portfolio filters returned 13, 4, 3, 2, 2 and 2 projects respectively.
- Identity checks covered metadata, disclosures, 13 distinct demo icons, matching source and exported preview files, and three scroll states in the wedding feature. Rotations were checked on the tooth, facade, furnished room, island and paint panel.
- Reviewed desktop and mobile screenshot sheets and selected interactions. Adjusted wide salon layout, zoomed interior layouts and wedding detail navigation. See DIRECTION.md for individual design reviews and qa-output/ for local evidence.

## Limits

Desktop Chrome on Windows, simulated touch and viewports, software WebGL. No physical phones, Safari, Firefox, native screen readers, field performance data, live hosting or WhatsApp ownership and delivery verification. Automated sweeps do not exhaust every possible interaction state. The wedding films use still storyboards. Interior comparisons start with a drawn room and the paint haze is simulated. Credentials, availability and business contact details are illustrative. No live business systems are included.
