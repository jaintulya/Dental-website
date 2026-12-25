# Adapting one website for a client

Keep this portfolio unchanged. Make a separate copy for an approved client and use their own content, images, identity and contact destinations.

## Select one industry

1. Keep app/layout.tsx, base.css, icon.svg, not-found.tsx, robots.ts, sitemap.ts and one app/<industry> directory with its section and detail routes. Keep studio/, scripts/headers.mjs, the build configuration, package manifests and lockfile. Include local font and image licences. Exclude unused route directories, older components, outreach files, QA captures and private configuration.
2. For a simple extraction, preserve the industry path and render its homepage from app/page.tsx. Use a permanent host redirect from / to /<industry> if keeping the path. For root URLs instead, move that industry's routes up a level, fix relative imports and replace route prefixes in studio/site.tsx, ui.tsx, edition.tsx and the industry experience. Update canonical paths, 404 and sitemap together. Check static export for conflicting paths.
3. Edit sections.ts for page headings, introductions and lead images. In data.ts edit service descriptions, prices, story images, package rows, hours, FAQs and sample choices together. The dentist stores additional guide fields in experience.tsx. Update hard-coded selector options and any derived amounts in the experience too. Use brand.css for the palette, type, motion and layouts. Update logo markup, identity in studio/registry.ts and the favicon.
4. Copy the WebP assets referenced by the selected data, experience and CSS. Preserve small and medium variants used by studio/ui.tsx. Replace any concept stills with licensed footage, a poster, captions and usable controls only when available. Replace schematic examples with approved drawings.
5. Remove showcase navigation and the development enquiry modal in the separate client project. Replace the demo copy panel with the agreed public business channels. Add approved email, phone, address and social links to that project's contact section. Remove all Tulya contact defaults in the extracted project. Do not route business messages through the portfolio. Retain the demo disclosure until the client's real content is approved.
6. Configure studio/meta.ts for the new identity, canonical origin, index policy and local 1200 × 630 preview. Update metadata, sitemap and robots before publishing. Review every link and draft, including empty date fields, keyboard navigation, image fallbacks and reduced motion.

## Static delivery

Build with npm ci and npm run build. Test the generated out/ directory via npm start. Serve clean routes from their corresponding HTML files and return 404.html for unknown paths. Use the headers generated in out/_headers on compatible hosts or apply out/policies.json per document in host configuration. Check provider limits and verify response headers on the deployed URLs. Rebuild after HTML changes because inline script hashes depend on the final HTML. The preview server binds only to localhost.

No client deployment or external message is part of this portfolio build.
