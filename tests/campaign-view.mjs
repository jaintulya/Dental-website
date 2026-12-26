import { chromium } from "playwright-core";
import sharp from "sharp";
import { mkdirSync } from "node:fs";
const b = await chromium.launch({ channel: "chrome" });
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3221",
  out = "qa-output/campaign/" + process.argv[2] + "/";
mkdirSync(out, { recursive: true });
try {
  for (const w of process.argv.slice(3).map(Number)) {
    const p = await b.newPage({
      viewport: {
        width: w,
        height: w < 700 ? 844 : Math.max(920, Math.ceil(w * 0.64)),
      },
    });
    p.on("pageerror", (e) => console.log(String(e).slice(0, 170)));
    for (const id of ["gym", "salon"]) {
      await p.goto(base + "/" + id);
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(950);
      console.log(
        id,
        w,
        await p.evaluate(() => document.documentElement.scrollWidth),
      );
      const buf = await p.screenshot({
        path: out + id + w + ".jpg",
        quality: 89,
      });
      await sharp(buf)
        .resize(Math.min(w, 940))
        .toFile(out + id + w + "-small.jpg");
    }
    await p.close();
  }
} finally {
  await b.close();
}
