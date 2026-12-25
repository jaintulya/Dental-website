import lighthouse from "../.planning/lab/node_modules/lighthouse/core/index.js";
import { launch } from "../.planning/lab/node_modules/chrome-launcher/dist/index.js";
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { slugs } from "../studio/registry.ts";
const chrome = await launch({
  chromeFlags: ["--headless", "--disable-extensions", "--no-first-run"],
});
mkdirSync("qa-output", { recursive: true });
const selected = process.argv.slice(2);
const rows = selected.length
  ? JSON.parse(readFileSync("qa-output/lab.json", "utf8"))
  : {};
try {
  for (const id of ["index", ...slugs]) {
    if (selected.length && !selected.includes(id)) continue;
    const { lhr } = await lighthouse(
      (process.env.QA_BASE_URL || "http://127.0.0.1:3218") +
        "/" +
        (id === "index" ? "" : id),
      {
        port: chrome.port,
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
        logLevel: "error",
        formFactor: "mobile",
      },
    );
    const stats = [
      "largest-contentful-paint",
      "cumulative-layout-shift",
      "total-blocking-time",
      "total-byte-weight",
    ].map((k) => lhr.audits[k].numericValue);
    rows[id] = [
      lhr.categories.performance.score,
      lhr.categories.accessibility.score,
      ...stats,
      lhr.categories["best-practices"].score,
      lhr.categories.seo.score,
    ];
    console.log(id, rows[id]);
    writeFileSync("qa-output/lab.json", JSON.stringify(rows, null, 2));
  }
} finally {
  await chrome.kill();
}
