import { chromium } from "playwright-core";

import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const dir = "qa-output/states/";
mkdirSync(dir, { recursive: true });
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3221";
const files = Object.keys(JSON.parse(readFileSync("out/policies.json"))).filter(
  (x) => !x.startsWith("_") && !x.startsWith("404"),
);
const links = new Set();
for (const f of files) {
  const html = readFileSync("out/" + f, "utf8");
  assert(!/XYZ City/i.test(html));
  for (const [, l] of html.matchAll(/<a [^>]*href="\/([^"#?]*)/g))
    links.add(l || "index");
}
assert.deepEqual([...links].sort(), files.map((x) => x.slice(0, -5)).sort());
const steps = [
  ["dentist", "Dentine", "golden band"],
  ["gym", "Tue", "Sled sprint"],
  ["salon", "Curly", "Dry sculpting"],
  ["restaurant", "Rice", "saffron"],
  ["real-estate", "2 beds", "2 matches"],
  ["interior-design", "Cane", "Open weave"],
  ["hotel-resort", "Sunset", "18:00"],
  ["coaching", "5", "Exactly"],
  ["car-detailing", "light", "inspection"],
  ["spa", "90 min", "Still water"],
  ["hostel-pg", "Triple", "deposit · ₹9,000"],
  ["event-planner", "Modern", "Sculptural"],
  ["wedding-photography", "Next story", "In bloom."],
];
const browser = await chromium.launch({ channel: "chrome" }),
  errors = [],
  results = {};
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(3600);
  p.on("pageerror", (e) => errors.push(e.message));
  for (const width of [1440, 390]) {
    await p.setViewportSize({ width, height: width === 390 ? 844 : 920 });
    await p.goto(base);
    await p.getByRole("button", { name: "Next cover" }).click();
    await p.waitForTimeout(1150);
    assert((await p.locator(".slider").innerText()).includes("Strength Club"));
    await p.screenshot({ path: dir + "index" + width + ".jpg" });
    for (const [id, button, match] of steps) {
      try {
        await p.goto(base + "/" + id);
        const b =
          id === "hostel-pg"
            ? p.locator(".availability button").last()
            : p.getByRole("button", { name: button, exact: true }).first();
        if (id === "car-detailing")
          await p.locator(".hood input").press("Home");
        else await b.click();
        await p.waitForTimeout(750);

        assert(
          (await p.locator("main").innerText())
            .toLowerCase()
            .includes(match.toLowerCase()),
          match,
        );

        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        );
        await p.screenshot({ path: dir + id + width + ".jpg" });
        if (width === 390)
          results[id] = await p.evaluate(() =>
            performance
              .getEntriesByType("resource")
              .filter((x) => x.name.includes(".js"))
              .reduce((n, x) => n + x.encodedBodySize, 0),
          );
      } catch (e) {
        errors.push([id, width, String(e).slice(0, 180)]);
      }
    }
  }
  console.log("State checks", errors);
  await p.goto(base + "/dentist");
  await p.goto(base + "/salon");
  await p.goBack();
  await p.waitForURL(base + "/dentist");
  await p.locator(".dentalhero").waitFor();
  await p.waitForTimeout(500);
  await p.goForward();
  await p.waitForURL(base + "/salon");
  await p.locator(".lookScene").waitFor();
  await p.reload();
  assert(p.url().endsWith("/salon"));
  await p.goto(base + "/dentist");
  await p.locator(".model button").waitFor();
  await p.waitForTimeout(500);
  await p.route("**/*.js*", (r) => r.abort());
  await p.getByRole("button", { name: "Explore in 3D" }).click();
  await p.locator(".model [role=status]").waitFor();
  assert(await p.locator(".model img").isVisible());
} finally {
  await browser.close();
}
writeFileSync(
  dir + "results.json",
  JSON.stringify({ errors, results }, null, 2),
);
console.log(files.length, errors);
if (errors.length) process.exitCode = 1;
