import { chromium } from "playwright-core";
import axe from "axe-core";
import { mkdirSync, writeFileSync } from "node:fs";
import { slugs } from "../studio/registry.ts";
import sharp from "sharp";
import assert from "node:assert/strict";
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3218";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const dir = "qa-output/";
mkdirSync(dir, { recursive: true });
const all = ["index", ...slugs],
  report = {},
  links = new Set();
const fail = [];
try {
  for (const [n, r] of all.entries()) {
    const page = await browser.newPage();
    page.setDefaultTimeout(3500);
    const problems = [],
      url = base + "/" + (n ? r : "");
    report[r] = { problems };
    page.on("pageerror", (e) => problems.push(e.message.slice(0, 150)));
    page.on("console", (m) => {
      if (m.type() === "error" || /hydration/i.test(m.text()))
        problems.push(m.text().slice(0, 180));
    });
    page.on("response", (res) => {
      if (res.status() >= 400) problems.push(res.url());
    });
    page.on("request", (req) => {
      if (!req.url().startsWith(base + "/") || req.method() !== "GET")
        problems.push(req.url().slice(0, 95));
    });
    try {
      for (const width of [1440, 1920, 1024, 768, 430, 390, 360, 320]) {
        await page.setViewportSize({ width, height: width < 500 ? 844 : 900 });
        if (width === 1440 || width === 390) {
          const res = await page.goto(url, { timeout: 16000 });
          assert.equal(res.status(), 200);
          for (const k of [
            "content-security-policy",
            "x-content-type-options",
            "x-frame-options",
            "permissions-policy",
            "referrer-policy",
          ])
            assert(res.headers()[k]);
          await page.evaluate(async () => {
            await document.fonts.ready;
            await Promise.all(
              [...document.images].map((x) => {
                x.loading = "eager";
                return x.decode();
              }),
            );
          });
          await page.waitForTimeout(550);
          const targets = await page.evaluate(() =>
            Array.from(document.links, (x) => x.getAttribute("href")),
          );
          for (const target of targets)
            if (target.startsWith("#")) {
              if (
                !(await page.evaluate(
                  (t) => !!document.getElementById(t.slice(1)),
                  target,
                ))
              )
                problems.push("hash " + target);
            } else if (target.startsWith("/")) links.add(target);
          assert.equal(await page.locator("h1").count(), 1);
          if (n)
            assert.match(
              await page.locator("meta[name=robots]").getAttribute("content"),
              /noindex/,
            );
          await page.screenshot({
            fullPage: true,
            path: dir + r + "-" + width + ".jpg",
            quality: 85,
            animations: "disabled",
          });
          if (width === 1440) {
            report[r].bytes = await page.evaluate(() =>
              performance
                .getEntriesByType("resource")
                .reduce((a, x) => a + x.transferSize, 0),
            );
            await page.evaluate(axe.source);
            const violations = await page.evaluate(async () => {
              const result = await window.axe.run({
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
              });
              return result.violations.map((v) => [
                v.id,
                v.nodes.map((i) => i.target.join(" ")).slice(0, 5),
                v.nodes[0]?.failureSummary?.slice(0, 140),
              ]);
            });
            report[r].axe = violations;
            if (violations.length)
              problems.push("axe " + JSON.stringify(violations));
          }
          if (width === 390 && n) {
            await page.locator("button.menu").click();
            assert(await page.locator(".brandHead nav").isVisible());
            await page.keyboard.press("Escape");
            assert(!(await page.locator(".brandHead nav").isVisible()));
          }
        }
        await page.waitForTimeout(90);
        const spill = await page.evaluate(() =>
          document.documentElement.scrollWidth > innerWidth + 1
            ? [
                document.documentElement.scrollWidth,
                ...[...document.querySelectorAll("main *,header *")]
                  .filter(
                    (e) => e.getBoundingClientRect().right > innerWidth + 1,
                  )
                  .slice(0, 4)
                  .map((e) => e.className || e.tagName),
              ]
            : null,
        );
        if (spill) problems.push([width, spill]);
      }
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.evaluate(() => (document.documentElement.style.zoom = "200%"));
      await page.setViewportSize({ width: 780, height: 900 });
      await page.waitForTimeout(100);
      if (
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth + 1,
        )
      )
        problems.push("zoom");
    } catch (e) {
      problems.push(String(e).slice(0, 240));
    }
    console.log(r, JSON.stringify(problems).slice(0, 650));
    if (problems.length) fail.push(r);
    await page.close();
    writeFileSync(dir + "routes.json", JSON.stringify(report, null, 2));
  }
  for (const href of links) {
    const res = await fetch(new URL(href, base));
    if (res.status !== 200) fail.push(href);
  }
  for (const width of [390, 1440])
    for (let g = 0; g < all.length; g += 4) {
      const w = width === 390 ? 218 : 365,
        tiles = [];
      for (const [i, r] of all.slice(g, g + 4).entries())
        tiles.push({
          input: await sharp(dir + r + "-" + width + ".jpg")
            .resize(w)
            .toBuffer(),
          top: 0,
          left: i * (w + 4),
        });
      const h = Math.max(
        ...(await Promise.all(
          tiles.map(async (t) => (await sharp(t.input).metadata()).height),
        )),
      );
      await sharp({
        create: {
          width: (w + 4) * tiles.length,
          height: h,
          channels: 3,
          background: "#bbb",
        },
      })
        .composite(tiles)
        .jpeg()
        .toFile(dir + "sheet-" + width + "-" + g + ".jpg");
    }
  console.log("Links", links.size, "Failures", fail);
  if (fail.length) process.exitCode = 1;
} finally {
  await browser.close();
}
