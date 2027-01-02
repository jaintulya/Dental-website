import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import sharp from "sharp";
import fs from "node:fs";
const tests = [
  [
    "real-estate",
    "#Homes",
    async (p) => {
      await p.locator("#Homes article button").nth(0).click();
      await p.locator("#Homes article button").nth(1).click();
      assert.equal(await p.locator(".propertyPair strong").count(), 2);
    },
  ],
  [
    "interior-design",
    ".sampleBoard",
    async (p) => {
      await p.locator(".sampleChip").last().click();
      await p.getByText("Walnut", { exact: true }).waitFor();
    },
  ],
  [
    "hotel-resort",
    "#Suites",
    async (p) => {
      await p.locator(".stayView button").last().click();
      assert.equal(
        await p.locator(".stayView > img").getAttribute("alt"),
        "Sunset beach",
      );
    },
  ],
  [
    "coaching",
    "#Lesson",
    async (p) => {
      await p.locator(".quizHeading button").click();
      await p.locator(".mathHint").waitFor();
    },
  ],
  [
    "car-detailing",
    "#finish",
    async (p) => {
      await p.locator(".wipe input").press("Home");
      assert.equal(
        await p.locator(".wipeReadout output").innerText(),
        "0% haze",
      );
      await p.locator(".wipe input").press("End");
      await p.locator(".wipe input").press("PageDown");
    },
  ],
  [
    "spa",
    "#pause",
    async (p) => {
      await p.locator(".spaTiming summary").click();
      await p.locator(".spaTiming ol").waitFor();
    },
  ],
  [
    "hostel-pg",
    ".moveChecklist",
    async (p) => {
      await p.locator(".moveChecklist input").first().check();
      await p.locator(".lockerSketch svg").waitFor();
    },
  ],
  [
    "event-planner",
    ".runSheet",
    async (p) => {
      await p.locator(".runSheet summary").nth(1).click();
      await p.locator(".runSheet details[open] p").waitFor();
    },
  ],
  [
    "dentist/patients",
    ".visitSlip",
    async (p) => {
      await p.locator(".keepQuestion input").check();
      await p.locator(".visitList").waitFor();
    },
  ],
  [
    "gym/schedule",
    "#Schedule",
    async (p) => {
      await p.locator('[aria-label="Training type"] button').nth(2).click();
      assert.equal(await p.locator(".classline").count(), 1);
    },
  ],
  [
    "salon",
    ".chair",
    async (p) => {
      await p.locator(".mirrorWings button").last().click();
      assert.match(
        await p.locator(".mirrorWings figcaption").innerText(),
        /02/,
      );
    },
  ],
  [
    "restaurant/menu",
    "#menu",
    async (p) => {
      await p.locator(".saveDish").first().click();
      await p.locator(".savedDishes button").click();
      assert.equal(await p.locator(".plate").count(), 1);
    },
  ],
  [
    "wedding-photography/packages",
    ".vowsRates",
    async (p) => {
      await p.locator(".rateLine button").last().click();
      await p.locator(".vowsRates .sampleAction").click();
      assert.match(
        await p.locator("dialog select").first().inputValue(),
        /Photo and film/,
      );
      await p.keyboard.press("Escape");
    },
  ],
];
const dir = "qa-output/rework/checks/";
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
const issues = [];
try {
  for (const width of [390, 1440]) {
    const p = await b.newPage({
      viewport: { width, height: width === 390 ? 844 : 900 },
      reducedMotion: "reduce",
      hasTouch: width === 390,
    });
    p.setDefaultTimeout(10000);
    p.on("pageerror", (e) => issues.push([p.url(), e.message]));
    for (const [i, [url, target, act]] of tests.entries()) {
      try {
        const response = await p.goto(
          (process.env.QA_BASE_URL || "http://localhost:3000") + "/" + url,
        );
        assert.equal(response.status(), 200);
        await p.evaluate(() => document.fonts.ready);
        await p.waitForTimeout(260);
        await act(p);
        const section = p.locator(target).first();
        await section.evaluate((el) =>
          el.scrollIntoView({ block: "start", behavior: "instant" }),
        );
        await p.waitForTimeout(250);
        if (
          await p.evaluate(
            () => document.documentElement.scrollWidth > innerWidth + 1,
          )
        )
          issues.push([url, width, "overflow"]);
        await sharp(await p.screenshot())
          .resize(Math.min(width, 800))
          .jpeg()
          .toFile(dir + i + "-" + width + ".jpg");
      } catch (e) {
        issues.push([url, width, String(e).slice(0, 220)]);
      }
    }
    console.log(width, issues);
    await p.close();
  }
} finally {
  await b.close();
}
fs.writeFileSync(dir + "issues.json", JSON.stringify(issues));
if (issues.length) process.exitCode = 1;
