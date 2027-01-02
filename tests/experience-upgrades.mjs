import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const cases = [
  [
    "real-estate",
    ".indexControls button[aria-pressed]",
    ".viewingNotes button",
  ],
  ["interior-design", ".sampleChip", ".phaseStrip button"],
  ["hotel-resort", ".mealChoices button"],
  ["coaching/details/board-maths", ".exercise button"],
  ["coaching/details/foundation-physics", ".exercise button"],
  ["coaching", ".labBench", "[aria-label='Edge length'] button"],
  ["car-detailing", ".bayTabs button"],
  ["spa", "[aria-label='Scent'] button"],
  ["hostel-pg", ".houseStops button"],
  ["event-planner", ".runSheet button"],
  ["wedding-photography/stories", ".contactSheet button"],
  ["dentist/patients", ".visitSlip button"],
  ["gym/programs", "#Training button"],
  ["salon/details/blunt-bob", ".mirrorEdit button"],
  ["restaurant/signatures", ".tableNotes button", "#feast .row button"],
];
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3218";
const browser = await chromium.launch({ channel: "chrome" }),
  errors = [];
mkdirSync("qa-output/widgets", { recursive: true });
try {
  for (const width of [390, 1440]) {
    const p = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: width === 390 ? "reduce" : "no-preference",
      hasTouch: width === 390,
    });
    p.setDefaultTimeout(4500);
    p.on("pageerror", (e) => errors.push(e.message));
    for (const [route, ...controls] of cases) {
      try {
        await p.goto(base + "/" + route);
        await p.evaluate(() => document.fonts.ready);
        for (const selector of controls) {
          const all = p.locator(selector);
          await all.first().waitFor();
          const state =
            (await all.first().getAttribute("aria-pressed")) === null
              ? "aria-expanded"
              : "aria-pressed";
          const n = await all.count();
          for (let idx = 0; idx < n; idx++) {
            const control = all.nth(idx);
            const before = await control.getAttribute(state);
            if (n > 1 && before === "true") continue;
            await control.evaluate((el) =>
              el.scrollIntoView({ block: "center", behavior: "instant" }),
            );
            if (width === 390) await control.tap();
            else await control.click();
            assert.equal(
              await control.getAttribute(state),
              before === "true" ? "false" : "true",
              selector + " " + idx,
            );
            assert.ok(
              await p.evaluate(
                () =>
                  document.documentElement.scrollWidth <= window.innerWidth + 1,
              ),
            );
          }
          await p.waitForTimeout(740);
          const region = all.first().locator("xpath=ancestor::section[1]");
          await region.screenshot({
            path:
              "qa-output/widgets/" +
              route.replaceAll("/details/", "_").split("/")[0] +
              controls.indexOf(selector) +
              "-" +
              width +
              ".jpg",
            animations: "disabled",
          });
        }
      } catch (e) {
        errors.push([route, width, e.message.slice(0, 270)]);
      }
    }
    await p.close();
  }
} finally {
  await browser.close();
}
console.log(cases.length * 2, "site and viewport combinations");
assert.deepEqual(errors, []);
