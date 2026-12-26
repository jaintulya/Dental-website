import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import sharp from "sharp";
import { mkdirSync } from "node:fs";
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3221",
  out = "qa-output/campaign/load/";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [390, 1440])
    for (const id of ["gym", "salon"]) {
      const p = await browser.newPage({
        viewport: { width, height: width === 390 ? 844 : 920 },
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      const image = p.locator(id === "gym" ? ".lift" : ".fashion").first();
      let release;
      const hold = new Promise((r) => (release = r));
      await p.route(/cp-(bar|layers|bangs|bob)\d+\.webp/, async (route) => {
        await hold;
        await route.continue();
      });
      await p.goto(base + "/" + id, { waitUntil: "domcontentloaded" });
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(680);
      const hero = p.locator("main h1");
      const before = await hero.boundingBox();
      assert(before.height > 70);
      assert(
        await image.evaluate(
          (e) =>
            !e.complete &&
            getComputedStyle(e).backgroundImage.includes("data:image"),
        ),
      );
      await sharp(await p.screenshot())
        .resize(Math.min(width, 650))
        .toFile(out + id + width + "-loading.jpg");
      release();
      await image.evaluate((e) => e.decode());
      await p.waitForTimeout(300);
      const after = await hero.boundingBox();
      assert(Math.abs(after.y - before.y) < 1);
      assert.equal(errors.length, 0, errors.join(" "));
      const menu = p.locator(".brandHead .menu");
      if (await menu.isVisible()) await menu.click();
      await sharp(await p.screenshot())
        .resize(Math.min(width, 650))
        .toFile(out + id + width + "-nav.jpg");
      if (await menu.isVisible()) await menu.click();
      const photo = p.locator(".prints button").first();
      await photo.click();
      await p.keyboard.press("ArrowRight");
      await p.keyboard.press("Escape");
      assert.equal(await p.locator("dialog[open]").count(), 0);
      console.log(width, id, "cold, menu, gallery passed");
      await p.close();
    }
} finally {
  await browser.close();
}
