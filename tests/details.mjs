import axe from "axe-core";
import { chromium } from "playwright-core";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3218";
const paths = Object.keys(JSON.parse(readFileSync("out/policies.json")))
  .filter((x) => x.includes("/") && !x.startsWith("_"))
  .map((x) => "/" + x.slice(0, -5));
const browser = await chromium.launch({ channel: "chrome" }),
  issues = [],
  queue = paths.slice();
mkdirSync("qa-output/pages", { recursive: true });
try {
  await Promise.all(
    [1, 2, 3].map(async () => {
      const page = await browser.newPage({ reducedMotion: "reduce" });
      let path;
      page.on("pageerror", (e) => issues.push([path, e.message]));
      page.on("response", (r) => {
        if (r.status() >= 400) issues.push([path, r.url()]);
      });
      while ((path = queue.shift())) {
        try {
          await page.goto(base + path);
          const problems = await page.evaluate(async () => {
            await document.fonts.ready;
            await Promise.all(
              [...document.images].map((i) => {
                i.loading = "eager";
                return i.decode();
              }),
            );
            return [
              document.querySelectorAll("h1").length === 1,
              document
                .querySelector(".disclosure")
                ?.textContent.includes(
                  "Portfolio demonstration by Tulya Jain.",
                ),
              document
                .querySelector("link[rel=icon]")
                ?.getAttribute("href")
                .startsWith(
                  "/" + location.pathname.split("/")[1] + "/icon.svg",
                ),
              !!document.querySelector(".switcher"),
              !!document.querySelector(".sitebar .ask"),
              !!document.querySelector("meta[name=description]"),
              !!document.title,
              !!document.querySelector("main h2"),
              !location.pathname.endsWith("/contact") ||
                !!document.querySelector(".request textarea"),
            ]
              .map((v, i) => (v ? null : i))
              .filter((v) => v !== null);
          });
          if (problems.length) issues.push([path, problems]);
          for (const width of [1440, 1920, 1024, 768, 430, 390, 360, 320]) {
            await page.setViewportSize({ width, height: 900 });
            if (
              await page.evaluate(
                () => document.documentElement.scrollWidth > innerWidth + 1,
              )
            )
              issues.push([path, width]);
            if (width === 1440) {
              await page.evaluate(axe.source);
              const failures = await page.evaluate(async () =>
                (
                  await window.axe.run({
                    runOnly: {
                      type: "tag",
                      values: [
                        "wcag2a",
                        "wcag2aa",
                        "wcag21aa",
                        "wcag22aa",
                        "best-practice",
                      ],
                    },
                  })
                ).violations.map((x) => [
                  x.id,
                  x.nodes[0].target,
                  x.nodes[0].failureSummary?.slice(0, 170),
                ]),
              );
              if (failures.length) issues.push([path, failures]);
            }
            if (width === 1440 || width === 390)
              await page.screenshot({
                path:
                  "qa-output/pages/" +
                  path.slice(1).replaceAll("/", "_") +
                  "-" +
                  width +
                  ".jpg",
                quality: 65,
                animations: "disabled",
              });
          }
        } catch (e) {
          issues.push([path, String(e).slice(0, 170)]);
        }
      }
    }),
  );
} finally {
  await browser.close();
}
writeFileSync(
  "qa-output/internal.json",
  JSON.stringify({ paths, issues }, null, 2),
);
console.log(paths.length, issues.length, issues.slice(0, 12));
if (issues.length) process.exitCode = 1;
