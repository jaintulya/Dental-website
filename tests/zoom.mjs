import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 780, height: 900 } });
for (const id of ["interior-design","event-planner","restaurant","wedding-photography","hostel-pg","hotel-resort","coaching"]) {
  await page.goto("http://127.0.0.1:3218/" + id);
  await page.evaluate(() => (document.documentElement.style.zoom = "200%"));
  await page.waitForTimeout(250);
  console.log(
    id,
    await page.evaluate(() => [
      document.documentElement.scrollWidth,
      ...[...document.querySelectorAll("body *")]
        .filter((e) => e.getBoundingClientRect().right > innerWidth + 2)
        .slice(0, 8)
        .map((e) => [
          e.tagName,
          e.className,
          Math.round(e.getBoundingClientRect().right),
        ]),
    ]),
  );
}
await browser.close();


