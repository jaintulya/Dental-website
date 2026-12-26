import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { slugs } from "../studio/registry.ts";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:3221";
const browser = await chromium.launch({ channel: "chrome" });
const issues = [];
const documents = Object.keys(JSON.parse(readFileSync("out/policies.json")));
mkdirSync("qa-output/portfolio-dock", { recursive: true });
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    page.on("pageerror", (error) => issues.push(error.message));
    for (const id of slugs) {
      try {
        await page.goto(base + "/" + id);
        assert.equal(await page.locator(".sitebar.portfolioDock").count(), 1);
        assert.equal(
          await page.locator(".sitebar.portfolioDock > a").count(),
          0,
        );
        await page.locator(".portfolioDock .switcher").click();
        assert(await page.locator("#demoHub").isVisible());
        assert.equal(await page.locator("#demoHub option").count(), 13);
        assert.equal(
          await page.locator("#demoHub .portfolioHome").getAttribute("href"),
          "/#collection",
        );
        assert(await page.locator("#demoHub .ask").isVisible());
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        );
        if (["dentist", "gym", "wedding-photography"].includes(id))
          await page.screenshot({
            path: `qa-output/portfolio-dock/${id}-${width}.jpg`,
          });
        await page.keyboard.press("Escape");
        assert(!(await page.locator("#demoHub").isVisible()));
      } catch (error) {
        issues.push([id, width, String(error).slice(0, 220)]);
      }
    }
    for (const id of slugs) {
      const document = documents.find((name) => name.startsWith(id + "/"));
      assert(document, `No internal route for ${id}`);
      const route = "/" + document.slice(0, -5);
      await page.goto(base + route);
      await page.locator(".portfolioDock .switcher").click();
      assert(await page.locator("#demoHub .ask").isVisible(), route);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        route,
      );
    }
    await page.close();
  }
} finally {
  await browser.close();
}
console.log("Portfolio controls", slugs.length * 4, "issues", issues);
if (issues.length) process.exitCode = 1;
