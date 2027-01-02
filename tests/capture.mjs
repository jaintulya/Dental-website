import { chromium } from "playwright-core";
import sharp from "sharp";
import { slugs } from "../studio/registry.ts";
import { mkdirSync, copyFileSync, existsSync } from "node:fs";
mkdirSync("public/preview", { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({
    viewport: { width: 1440, height: 960 },
    reducedMotion: "reduce",
  });
  for (const key of process.argv.includes("--wedding")
    ? ["wedding-photography"]
    : process.argv.includes("--restaurant")
      ? ["restaurant"]
      : process.argv.includes("--campaign")
        ? ["gym", "salon"]
        : process.argv.includes("--dental")
          ? ["dentist"]
          : process.argv.includes("--samples")
            ? slugs
            : [...slugs, "index"]) {
    await p.goto(
      (process.env.QA_BASE_URL || "http://localhost:3000") +
        "/" +
        (key === "index" ? "" : key),
    );
    await p.waitForTimeout(450);
    await p.evaluate(async () => {
      document.querySelector(".portfolioDock")?.remove();
      await document.fonts.ready;
      await Promise.all(
        [...document.images]
          .filter((i) => i.getBoundingClientRect().top < 960)
          .map((i) => {
            i.loading = "eager";
            return i.decode().catch(() => {
              throw new Error(i.currentSrc || i.src);
            });
          }),
      );
    });
    await p.waitForTimeout(350);
    const y = 0;
    const file = "public/preview/" + key;
    const buf = await p.screenshot({
      clip: { x: 0, y, width: 1440, height: 900 },
    });
    await sharp(buf)
      .resize(880)
      .webp({ quality: 88 })
      .toFile(file + ".webp");
    await sharp(buf)
      .resize(1200, 630, { position: "top" })
      .jpeg({ quality: 86 })
      .toFile(file + ".jpg");
    await p.setViewportSize({ width: 390, height: 844 });
    await p.waitForTimeout(220);
    await sharp(
      await p.screenshot({ clip: { x: 0, y, width: 390, height: 790 } }),
    )
      .resize(340)
      .webp({ quality: 84 })
      .toFile(file + "-phone.webp");
    await p.setViewportSize({ width: 1440, height: 960 });
    if (existsSync("out/preview"))
      for (const suffix of [".webp", "-phone.webp", ".jpg"])
        copyFileSync(file + suffix, "out/preview/" + key + suffix);
    console.log(key);
  }
} finally {
  await browser.close();
}
