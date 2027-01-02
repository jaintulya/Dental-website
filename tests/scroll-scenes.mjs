import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3221";
const sites = [
  "real-estate",
  "interior-design",
  "hotel-resort",
  "coaching",
  "car-detailing",
  "spa",
  "hostel-pg",
  "event-planner",
  "dentist",
  "gym",
  "salon",
  "restaurant",
];
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 900 },
      hasTouch: width === 390,
    });
    page.setDefaultTimeout(8500);
    for (const id of sites) {
      await page.goto(base + "/" + id);
      await page.evaluate(() => document.fonts.ready);
      const scene = page.locator(".scrollStudy").first();
      for (const percent of [0.88, 0.12]) {
        await scene.evaluate((host, t) => {
          const travel =
            host.offsetHeight - host.firstElementChild.offsetHeight;
          scrollBy({
            top: host.getBoundingClientRect().top + t * travel,
            behavior: "instant",
          });
        }, percent);
        await page.waitForFunction((t) => {
          const pin = document.querySelector(".studyPin");
          return (
            Math.abs(pin.getBoundingClientRect().top) < 3 &&
            Math.abs(Number(pin.style.getPropertyValue("--travel")) - t) < 0.025
          );
        }, percent);
        if (id === "event-planner")
          await page
            .locator('.inviteBook[aria-expanded="' + (percent > 0.5) + '"]')
            .waitFor();
        if (id === "real-estate")
          await page
            .locator(
              '.indexControls button[aria-pressed="' + (percent > 0.5) + '"]',
            )
            .waitFor();
      }
      await page.emulateMedia({ reducedMotion: "reduce" });
      assert(
        await scene.evaluate(
          (host) => host.offsetHeight === host.firstElementChild.offsetHeight,
        ),
        id + " still pins in reduced motion",
      );
      await page.emulateMedia({ reducedMotion: "no-preference" });
    }
    for (const motion of ["no-preference", "reduce"]) {
      await page.emulateMedia({ reducedMotion: motion });
      for (const group of ["Conditioning", "Mobility"]) {
        await page.goto(base + "/gym");
        await page.waitForFunction(
          () =>
            document
              .querySelector(".studyPin")
              ?.style.getPropertyValue("--travel") === "0",
        );
        await page
          .getByRole("button", { name: "Preview " + group + " training" })
          .click();
        await page
          .locator(
            ".clubType button[aria-pressed=true][aria-label*='" + group + "']",
          )
          .waitFor();
        await page.locator(".clubType .btn").click();
        await page.locator(".readout h3", { hasText: group }).waitFor();
        assert(
          await page
            .locator(".readout h3")
            .evaluate((el) => el.getBoundingClientRect().top < innerHeight),
        );
      }
    }
    await page.close();
    console.log(
      "Forward, reverse, reduced motion and program selection passed at " +
        width +
        "px",
    );
  }
} finally {
  await browser.close();
}
