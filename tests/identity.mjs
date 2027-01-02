import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { slugs } from "../studio/registry.ts";
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3218";
const files = Object.keys(JSON.parse(readFileSync("out/policies.json"))).filter(
  (x) => !x.startsWith("_") && !x.startsWith("404"),
);
const titles = new Set(),
  icons = new Set(),
  descriptions = new Set();
for (const file of files) {
  const html = readFileSync("out/" + file, "utf8"),
    id = file.split(/[./]/)[0];
  const title = html.match(/<title>(.*?)<\/title>/)?.[1],
    description = html.match(/<meta name="description" content="(.*?)"/)?.[1];
  assert(title && description, file);
  titles.add(title);
  descriptions.add(description);
  if (id !== "index") {
    assert(
      html.includes("noindex") && html.includes("demo | Tulya Jain"),
      file,
    );
    assert(html.includes('href="/' + id + "/icon.svg?"), file);
    assert(html.includes("Portfolio demonstration by Tulya Jain."), file);
    icons.add(readFileSync("out/" + id + "/icon.svg", "utf8"));
  }
  for (const kind of [".jpg", ".webp", "-phone.webp"])
    assert(
      readFileSync("public/preview/" + id + kind).equals(
        readFileSync("out/preview/" + id + kind),
      ),
      id,
    );
}
assert.equal(icons.size, 13);
assert.equal(titles.size, files.length);
console.log(
  "Documents, unique titles, descriptions, icons:",
  files.length,
  titles.size,
  descriptions.size,
  icons.size,
);
const browser = await chromium.launch({ channel: "chrome" });
mkdirSync("qa-output/focus", { recursive: true });
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (err) => errors.push(err.message));
try {
  for (const id of slugs) {
    await page.goto(base + "/" + id);
    for (const width of [320, 390, 430, 768, 1024, 1121, 1440, 1920]) {
      await page.setViewportSize({ width, height: 840 });
      const problems = await page.evaluate(() => {
        const nodes = [
          ...document.querySelectorAll(".sitebar>*,.brandHead>*,main h1"),
        ].filter((el) => el.getBoundingClientRect().width);
        return nodes
          .filter((el) => {
            const r = el.getBoundingClientRect();
            return (
              r.left < -1 ||
              r.right > innerWidth + 1 ||
              el.scrollWidth > el.clientWidth + 3
            );
          })
          .map((el) => [
            el.tagName,
            el.className,
            el.scrollWidth,
            el.clientWidth,
          ]);
      });
      if (problems.length) errors.push([id, width, problems]);
    }
  }
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    async function shot(name) {
      await page.waitForTimeout(1000);
      await page.screenshot({
        path: "qa-output/focus/" + name + "-" + width + ".jpg",
        quality: 86,
      });
    }
    await page.goto(base + "/wedding-photography");
    await shot("cover");
    const frames = [];
    // The first viewport moves the chosen portrait into the book. Sample each page turn after that.
    for (const [i, pos] of [0.02, 0.42, 0.67, 0.96, 0.02].entries()) {
      await page.evaluate((p) => {
        const el = document.querySelector(".albumScene");
        window.scrollTo(
          0,
          el.offsetTop +
            p * (el.offsetHeight - el.firstElementChild.offsetHeight),
        );
      }, pos);
      await shot("sequence" + i);
      frames.push(
        await page
          .locator(".albumScene .paperTurn")
          .evaluateAll((images) =>
            images.map((x) => getComputedStyle(x).transform),
          ),
      );
    }
    assert.deepEqual(frames.at(-1), frames[0]);
    if (new Set(frames.map((x) => JSON.stringify(x))).size !== 4)
      errors.push(["sequence", width, frames]);
    await page.goto(base + "/wedding-photography/stories/in-crimson");
    await page
      .locator(".binding")
      .evaluate((e) => e.scrollIntoView({ block: "center" }));
    await shot("book");
    await page.goto(base + "/event-planner");
    await page.locator(".inviteBook").click();
    await shot("invitation");
    await page.locator(".switcher").click();
    await shot("switch");
    await page.keyboard.press("Escape");
    await page.goto(base);
    await page
      .locator(".serviceBook")
      .evaluate((e) => e.scrollIntoView({ block: "center" }));
    await shot("benefits");
  }
} finally {
  await browser.close();
}
writeFileSync("qa-output/identity.json", JSON.stringify(errors, null, 2));
console.log(errors.length, JSON.stringify(errors).slice(0, 700));
if (errors.length) process.exitCode = 1;
