import { chromium } from "playwright-core";
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { slugs } from "../studio/registry.ts";
const [folder, ...ids] = process.argv.slice(2),
  root = "qa-output/" + folder + "/";
mkdirSync(root, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const routes = ids.length ? ids : ["index", ...slugs];
try {
  for (const w of [1440, 390]) {
    const tiles = [],
      full = [];
    for (const [i, id] of routes.entries()) {
      const page = await browser.newPage({
        viewport: { width: w, height: w === 390 ? 844 : 940 },
        reducedMotion: "reduce",
      });
      const url =
        (process.env.QA_BASE_URL || "http://127.0.0.1:3221") +
        "/" +
        (id === "index" ? "" : id);
      const cold = ["dentist", "car-detailing", "salon"].includes(id);
      if (cold)
        await page.route("**/art/*", async (r) => {
          await new Promise((resolve) => setTimeout(resolve, 650));
          await r.continue();
        });
      await page.goto(url, { waitUntil: "domcontentloaded" });
      if (cold) await page.screenshot({ path: root + id + w + "-cold.jpg" });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });
      await page.waitForTimeout(160);
      const buf = await page.screenshot({
        path: root + id + w + ".jpg",
        fullPage: true,
      });
      const a = w === 390 ? 180 : 340,
        b = w === 390 ? 370 : 200;
      tiles.push({
        input: await sharp(buf)
          .resize(a)
          .extract({ left: 0, top: 0, width: a, height: b })
          .toBuffer(),
        left: (i % 4) * a,
        top: Math.floor(i / 4) * b,
      });
      full.push({
        input: await sharp(buf).resize(92).toBuffer(),
        left: i * 92,
        top: 0,
      });
      await page.setViewportSize({ width: 844, height: 390 });
      if (
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        throw Error("Landscape " + id);
      await page.close();
    }
    async function sheet(t, width, height, name) {
      await sharp({
        create: { width, height, channels: 3, background: "#ccc" },
      })
        .composite(t)
        .jpeg()
        .toFile(root + name + w + ".jpg");
    }
    await sheet(
      tiles,
      tiles[0].left + 4 * (w === 390 ? 180 : 340),
      Math.ceil(routes.length / 4) * (w === 390 ? 370 : 200),
      "hero",
    );
    await sheet(
      full,
      92 * routes.length,
      Math.max(
        ...(await Promise.all(
          full.map(async (x) => (await sharp(x.input).metadata()).height),
        )),
      ),
      "full",
    );
  }
} finally {
  await browser.close();
}
