import { chromium } from "playwright-core";
import fs from "node:fs";
import sharp from "sharp";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const base = process.env.QA_BASE_URL || "http://localhost:3000";
fs.mkdirSync("qa-output", { recursive: true });
const routes = process.argv.slice(2);
const previews = [];
try {
  for (const r of routes) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    page.setDefaultTimeout(5000);
    page.on("pageerror", (e) => console.error(e.message.slice(0, 180)));
    await page.goto(base + "/" + (r === "index" ? "" : r), { timeout: 60000 });
    await page.waitForTimeout(620);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((im) => {
          im.loading = "eager";
          return im.decode().catch(() => {});
        }),
      );
    });
    const file = "qa-output/" + r + "-batch.jpg";
    await page.screenshot({ fullPage: true, path: file, quality: 78 });
    const width = routes.length === 1 ? 720 : 400;
    previews.push({
      input: await sharp(file).resize({ width }).toBuffer(),
      left: previews.length * width,
      top: 0,
    });
    console.log(
      r,
      await page.title(),
      await page.locator("h1").first().textContent(),
    );
    if (r === "dentist") {
      await page.locator(".service").first().click();
      await page.locator("dialog select").nth(1).selectOption({ index: 1 });
      assert(await page.locator("dialog [role=alert]").isVisible());
      await page.locator("dialog .outline").first().click();
      for (const name of [
        "Review",
        "Edit",
        "Reset",
        "Review",
        "Finish demo",
        "Reset",
      ])
        await page.getByRole("button", { name, exact: true }).click();
      assert(!(await page.locator("dialog").count()));
      console.log(
        "First visit full day, alternate, review, edit, reset, finish passed",
      );
    }
    await page.close();
  }
  const height = Math.max(
    ...(await Promise.all(
      previews.map(async (x) => (await sharp(x.input).metadata()).height),
    )),
  );
  await sharp({
    create: {
      width: routes.length === 1 ? 720 : routes.length * 400,
      height,
      channels: 3,
      background: "white",
    },
  })
    .composite(previews)
    .jpeg()
    .toFile("qa-output/batch-" + routes[0] + ".jpg");
} finally {
  await browser.close();
}
