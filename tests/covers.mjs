import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";
const browser = await chromium.launch({ channel: "chrome" });
const root = "qa-output/motion/";
mkdirSync(root, { recursive: true });
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3221";
const selectors = {
  index: ".fan",
  dentist: ".dentalhero figure",
  gym: ".clubCover .lift",
  salon: ".rack button:first-child",
  restaurant: ".fire figure .pic",
  "real-estate": ".spotHome img",
  "interior-design": ".journal i",
  "hotel-resort": ".lagoon > img",
  coaching: "#Lesson figure",
  "car-detailing": ".hood > .pic",
  spa: ".surface > .pic",
  "hostel-pg": ".roomtour img",
  "event-planner": ".inviteLeaf em",
  "wedding-photography": ".skytype",
};
const problems = [],
  states = {};
try {
  for (const w of [1440, 390]) {
    const height = w === 390 ? 844 : 920,
      page = await browser.newPage({ viewport: { width: w, height } });
    const tiles = [],
      tw = w === 390 ? 132 : 260,
      th = Math.round((tw * height) / w);
    page.on("pageerror", (e) => problems.push(String(e)));
    for (const [i, [id, selector]] of Object.entries(selectors).entries()) {
      await page.goto(base + "/" + (id === "index" ? "" : id));
      await page.evaluate(() => document.fonts.ready);
      const el = page.locator(selector).first();
      if (!(await el.count())) {
        problems.push([id, w, "missing"]);
        continue;
      }
      const capture = () =>
        el.evaluate((e) => {
          const style = getComputedStyle(e);
          return [
            style.animationName,
            style.scale,
            style.rotate,
            style.translate,
            style.transform,
          ];
        });
      if (id === "index") {
        // Let the opening deal complete before measuring the scroll transform.
        await page
          .locator(".fan .cover")
          .evaluateAll((cards) =>
            Promise.all(
              cards.flatMap((card) =>
                card.getAnimations().map((animation) => animation.finished),
              ),
            ),
          );
      }
      const start = await capture();
      await el.evaluate((e) => {
        const box = e.getBoundingClientRect();
        scrollTo({
          top: Math.max(
            245,
            box.top + Math.min(box.height, innerHeight) * 0.36,
          ),
          behavior: "instant",
        });
      });
      await page.waitForTimeout(260);
      let end = await capture();
      for (let frame = 0; frame < 10 && start.join() === end.join(); frame++) {
        await page.waitForTimeout(100);
        end = await capture();
      }
      states[id + w] = [start, end];
      if (start.join() === end.join() || (id !== "salon" && end[0] === "none"))
        problems.push([id, w, start, end]);
      if (
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth + 1,
        )
      )
        problems.push([id, w, "overflow"]);
      const shot = await page.screenshot({
        path: root + id + "-cover-" + w + ".jpg",
      });
      tiles.push({
        input: await sharp(shot).resize(tw, th).toBuffer(),
        left: (i % 5) * tw,
        top: Math.floor(i / 5) * th,
      });
    }
    await sharp({
      create: {
        width: tw * 5,
        height: th * 3,
        channels: 3,
        background: "#eee",
      },
    })
      .composite(tiles)
      .jpeg()
      .toFile(root + "covers-" + w + ".jpg");
    await page.close();
  }
} finally {
  await browser.close();
}
writeFileSync(
  root + "covers.json",
  JSON.stringify({ problems, states }, null, 2),
);
console.log(problems);
if (problems.length) process.exitCode = 1;
