import { chromium } from "playwright-core";
import { slugs } from "../studio/registry.ts";
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3218";
const browser = await chromium.launch({ channel: "chrome" });
const issues = [];
try {
  const p = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 360, height: 800 },
  });
  for (const id of ["", ...slugs]) {
    await p.goto(base + "/" + id);
    if (
      !(await p.locator("h1").isVisible()) ||
      !(await p.locator('a[href^="https://wa.me/"]').first().isVisible())
    )
      issues.push([id, "static action"]);
    if (id && !(await p.locator("nav a").first().isVisible()))
      issues.push([id, "static menu"]);
    if (
      await p.evaluate(
        () => document.documentElement.scrollWidth > innerWidth + 1,
      )
    )
      issues.push([id, "overflow"]);
  }
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(base);
  for (const btn of await page.locator(".shelves button").all()) {
    await btn.click();
    const n = await page.locator(".works a").count();
    console.log(await btn.innerText(), n);
    if (n < 2) issues.push(["shelf", n]);
  }
  for (const [url, term] of [
    ["dentist/treatments", "RCT"],
    ["salon/pricing", "Bridal"],
    ["real-estate/listings", "Under construction"],
    ["car-detailing/packages", "Front PPF"],
    ["wedding-photography/packages", "Highlight film"],
    ["hostel-pg", "Wi-Fi"],
  ]) {
    await page.goto(base + "/" + url);
    if (!(await page.locator("main").textContent()).includes(term))
      issues.push([url, term]);
  }
} finally {
  await browser.close();
}
console.log(issues);
if (issues.length) process.exitCode = 1;
