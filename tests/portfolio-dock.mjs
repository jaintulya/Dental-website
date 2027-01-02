import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { draft, sites, slugs } from "../studio/registry.ts";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:3221";
const browser = await chromium.launch({ channel: "chrome" });
const issues = [];
const documents = Object.keys(JSON.parse(readFileSync("out/policies.json")));
mkdirSync("qa-output/portfolio-dock", { recursive: true });
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    page.setDefaultTimeout(5500);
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
        await page.locator("#demoHub").waitFor({ state: "visible" });
        assert.equal(await page.locator("#demoHub option").count(), 13);
        assert.equal(
          await page.locator("#demoHub .portfolioHome").getAttribute("href"),
          "/#collection",
        );
        assert(await page.locator("#demoHub .ask").isVisible());
        const previews = page.locator("#demoHub .dockStage img");
        await previews.first().waitFor();
        assert.equal(await previews.count(), 3);
        await previews.evaluateAll((images) =>
          Promise.all(images.map((image) => image.decode())),
        );
        const preview = page.locator("#demoHub .dockSteps a");
        const next = slugs[(slugs.indexOf(id) + 1) % slugs.length];
        assert.equal(await preview.getAttribute("href"), "/" + next);
        assert(
          (await page.locator("#demoHub .ask").innerText()).includes(
            sites[id][1],
          ),
        );
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        );
        if (
          ["dentist", "gym", "restaurant", "wedding-photography"].includes(id)
        )
          await page.screenshot({
            animations: "disabled",
            path: `qa-output/portfolio-dock/${id}-${width}.jpg`,
          });
        await page
          .getByRole("button", { name: "Next website", exact: true })
          .click();
        assert.notEqual(await preview.getAttribute("href"), "/" + next);
        await page.keyboard.press("ArrowLeft");
        assert.equal(await preview.getAttribute("href"), "/" + next);
        await page.locator("#demoHub button.ask").click();
        assert.equal(
          await page
            .locator('dialog a[href^="https://wa.me/"]')
            .getAttribute("href"),
          draft(id).wa,
        );
        await page.keyboard.press("Escape");
        await page.keyboard.press("Escape");
        await page.locator("#demoHub").waitFor({ state: "hidden" });
      } catch (error) {
        issues.push([id, width, String(error.stack).slice(0, 340)]);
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
    await page.goto(base + "/gym");
    await page.locator(".switcher").click();
    await page.locator("#demoHub .dockStage a").click();
    await page.waitForURL(base + "/salon");
    await page.locator(".switcher").click();
    await page.locator("#demoHub select").selectOption("restaurant");
    await page.waitForURL(base + "/restaurant");
    await page.locator(".switcher").click();
    await page.locator("#demoHub .portfolioHome").click();
    await page.waitForURL(base + "/#collection");
    await page.close();
  }
} finally {
  await browser.close();
}
console.log("Portfolio controls", slugs.length * 4, "issues", issues);
if (issues.length) process.exitCode = 1;
