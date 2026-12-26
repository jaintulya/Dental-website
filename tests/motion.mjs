import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import sharp from "sharp";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3221",
  dir = "qa-output/motion/";
mkdirSync(dir, { recursive: true });
const issues = [],
  results = {};
try {
  for (const w of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width: w, height: w === 390 ? 844 : 920 },
    });
    page.on("pageerror", (err) => issues.push(String(err)));
    page.setDefaultTimeout(6000);
    const tiles = [];
    await page.goto(base);
    await page.waitForTimeout(1200);
    await page.locator(".fan").hover({ position: { x: 90, y: 120 } });
    await page.waitForTimeout(350);
    if (w === 1440)
      assert(
        await page
          .locator(".fan")
          .evaluate((el) => el.hasAttribute("data-tilting")),
      );
    for (const [i, id] of [
      "interior-design",
      "real-estate",
      "dentist",
      "hotel-resort",
      "car-detailing",
    ].entries()) {
      try {
        await page.goto(base + "/" + id);
        await page.evaluate(() => document.fonts.ready);
        const stage = page.locator(".modelStage").first();
        assert.equal(await stage.locator("canvas").count(), 0);
        let last = "";
        for (const [j, fraction] of [0.67, 0.5, 0.33].entries()) {
          await stage.evaluate((e, p) => {
            const b = e.getBoundingClientRect();
            scrollBy(0, b.top + b.height / 2 - p * innerHeight);
          }, fraction);
          await stage.locator("canvas").waitFor();
          await page.waitForTimeout(j === 0 ? 850 : 240);
          const t = await stage.evaluate((el) =>
            getComputedStyle(el).getPropertyValue("--turn"),
          );
          assert(t && t !== last);
          last = t;
          const snap = await stage.screenshot({
            path: dir + id + "-" + w + "-" + j + ".png",
          });
          tiles.push({
            left: j * 254,
            top: i * 186,
            input: await sharp(snap)
              .resize(250, 182, { fit: "contain", background: "#fff" })
              .png()
              .toBuffer(),
          });
          results[id + w] = (results[id + w] || []).concat(+t);
        }
        await page.getByRole("button", { name: "Explore in 3D" }).click();
        await page.locator(".model input").press("ArrowRight");
        await page.getByRole("button", { name: "Show original" }).click();
        await stage.locator("canvas").waitFor({ state: "detached" });
      } catch (e) {
        issues.push([id, w, String(e).slice(0, 250)]);
      }
    }
    if (tiles.length)
      await sharp({
        create: { width: 762, height: 930, channels: 3, background: "#fff" },
      })
        .composite(tiles)
        .jpeg()
        .toFile(dir + "comparison-" + w + ".jpg");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(base + "/interior-design");
    await page.locator(".roomStudy").scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    assert.equal(await page.locator("canvas").count(), 0);
    await page.close();
  }
} finally {
  await browser.close();
}
writeFileSync(dir + "tour.json", JSON.stringify({ issues, results }, null, 2));
console.log(issues, results);
if (issues.length) process.exitCode = 1;
