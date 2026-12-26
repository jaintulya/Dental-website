import { chromium } from "playwright-core";
import axe from "axe-core";
import sharp from "sharp";
import { mkdirSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
const dir = "qa-output/dental/",
  base = process.env.QA_BASE_URL || "http://127.0.0.1:3221";
mkdirSync(dir, { recursive: true });
const routes = Object.keys(JSON.parse(readFileSync("out/policies.json")))
  .filter((f) => f.startsWith("dentist") && f.endsWith(".html"))
  .map((f) => "/" + f.slice(0, -5));
const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  }),
  issues = [];
try {
  const p = await b.newPage();
  p.setDefaultTimeout(4500);
  p.on("pageerror", (e) => issues.push(e.message));
  p.on("response", (r) => {
    if (r.status() >= 400) issues.push(r.url());
  });
  for (const w of [390, 1440, 360, 768, 1024]) {
    await p.setViewportSize({ width: w, height: w < 700 ? 844 : 940 });
    for (const route of routes) {
      await p.goto(base + route);
      await p.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((i) => {
            i.loading = "eager";
            return i.decode();
          }),
        );
      });
      if (
        await p.evaluate(
          () =>
            document.documentElement.scrollWidth > innerWidth + 1 ||
            !document.querySelector(".disclosure") ||
            !document.querySelector(".brandHead .btn"),
        )
      )
        issues.push([route, w]);
      const path = dir + route.slice(1).replaceAll("/", "-") + w + ".jpg";
      await p.screenshot({
        path,
        animations: "disabled",
        fullPage: route === "/dentist",
      });
      if (route === "/dentist") {
        await sharp(path)
          .resize(Math.min(w, 840))
          .toFile(dir + "full" + w + ".jpg");
        await p.locator(".switcher").click();
        await p.locator("#demoHub .ask").click();
        const link = await p
          .locator('dialog a[href*="wa.me"]')
          .getAttribute("href");
        assert(decodeURIComponent(link).includes("dentist"));
        await p.keyboard.press("Escape");
        await p.keyboard.press("Escape");
        if (await p.locator(".menu").isVisible()) {
          await p.locator(".menu").click();
          await p.locator(".brandHead nav a").first().waitFor();
          await p.keyboard.press("Escape");
        }
      }
      if (w === 1440) {
        await p.evaluate(axe.source);
        const errors = await p.evaluate(async () =>
          (await window.axe.run()).violations.map((x) => [
            x.id,
            x.nodes[0].target,
          ]),
        );
        if (errors.length) issues.push([route, errors]);
      }
    }
    console.log(w, routes.length, issues.length);
  }
  for (const route of routes) {
    await p.goto(base + route);
    for (const href of await p
      .locator('a[href^="/dentist"]')
      .evaluateAll((links) => links.map((a) => a.pathname))) {
      assert(routes.includes(href), href);
    }
  }
  await p.goto(base + "/dentist");
  await p.locator(".switcher").click();
  await p.locator("#demoHub > a").click();
  await p.waitForURL(base + "/#collection");
  await p.goto(base + "/dentist/contact");
  await p.locator(".request select").first().selectOption({ index: 1 });
  assert((await p.locator(".request textarea").inputValue()).length > 20);
  await p.goto(base + "/dentist/gallery");
  await p.locator(".prints button").first().click();
  await p.locator("dialog").waitFor();
  await p.keyboard.press("Escape");
  await p.goto(base + "/dentist");
  await p.getByText("Dentine", { exact: true }).click();
  await p.getByText(/golden band/).waitFor();
  await p.locator("canvas").waitFor();
  await p.locator(".switcher").click();
  await p.locator("#demoHub select").selectOption("gym");
  await p.waitForURL(base + "/gym");
  console.log(JSON.stringify(issues).slice(0, 850));
  if (issues.length) process.exitCode = 1;
} finally {
  await b.close();
}
