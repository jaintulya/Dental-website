import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import sharp from "sharp";
import { mkdirSync } from "node:fs";
const browser = await chromium.launch({ channel: "chrome" });
const out = "qa-output/campaign/inner/";
mkdirSync(out, { recursive: true });
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3221";
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 900 },
      hasTouch: width === 390,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(4800);
    const goto = async (path) => {
      await page.goto(base + path);
      await page.evaluate(() => document.fonts.ready);
    };
    const el = (s) => page.locator(s);
    const shot = async (sel, name) => {
      await el(sel).evaluate((e) =>
        e.scrollIntoView({ block: "start", behavior: "instant" }),
      );
      await page.waitForTimeout(680);
      await sharp(await page.screenshot())
        .resize(Math.min(width, 730))
        .toFile(out + name + width + ".jpg");
    };
    await goto("/gym/programs");
    await el(".floorCopy .btn").click();
    const pos = await el(".programTrack").evaluate(
      (e) => e.getBoundingClientRect().top + scrollY,
    );
    const span = await el(".programTravel").evaluate((e) => e.offsetHeight);
    assert(span > 0);
    await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), pos);
    for (const [portion, program] of [
      [0, "STRENGTH"],
      [0.45, "CONDITIONING"],
      [0.88, "MOBILITY"],
      [0.5, "CONDITIONING"],
    ]) {
      const from = await page.evaluate(() => scrollY);
      await page.mouse.wheel(0, Math.round(pos + portion * span - from));
      await page.waitForFunction(
        (name) =>
          document.querySelector(".readout h3")?.textContent.toUpperCase() ===
          name,
        program,
        { timeout: 1500 },
      );
      assert.equal(
        (
          await el(".spoke button[aria-pressed=true]").innerText()
        ).toUpperCase(),
        program,
      );
      assert(Math.abs((await el(".programScreen").boundingBox()).y) < 2);
    }
    await el(".programScreen a[href='#afterPrograms']:visible").click();
    assert(
      await el("#Training").evaluate(
        (e) => e.getBoundingClientRect().top < 120,
      ),
    );
    await el("#Training").getByRole("button", { name: "Technique" }).click();
    assert.match(await el("#Training").innerText(), /Slow the lift/);
    await goto("/gym/plans");
    await shot("#memberships", "members");
    await el("#memberships a").nth(1).click();
    await el("#plan .sampleAction").click();
    assert.match(await el("dialog textarea").inputValue(), /Group training/);
    await page.keyboard.press("Escape");
    await el(".nextStudy").click();
    await page.waitForURL(base + "/gym/details/personal-coaching");
    await goto("/salon/pricing");
    await el(".editCopy .btn").click();
    await el("#prices")
      .getByRole("button", { name: "Beauty", exact: true })
      .click();
    assert.equal(await el(".serviceLines>div").count(), 4);
    await shot("#prices", "prices");
    assert(await el(".serviceLines button svg").first().isVisible());
    await el(".serviceLines button").nth(1).click();
    assert.match(await el("dialog textarea").inputValue(), /Manicure/);
    await page.keyboard.press("Escape");
    await goto("/salon/team");
    await el(".editCopy .btn").click();
    await el("#specialists button").last().click();
    assert.match(await el("#specialists").innerText(), /curl specialist/);
    await shot("#specialists", "stylist");
    await goto("/salon/lookbook");
    await el(".editCopy .btn").click();
    await shot("#looks", "book");
    await el("#looks .prints button").first().click();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Escape");
    await el(".cutLinks a").first().click();
    await el("#cut .sampleAction").click();
    assert.match(await el("dialog textarea").inputValue(), /Blunt bob/);
    await page.keyboard.press("Escape");
    for (const id of ["gym", "salon"]) {
      await goto("/" + id + "/contact");
      await el("main .btn").first().click();
      await shot(".correspondence", id + "-draft");
      assert.equal(await el(".correspondence a").count(), 0);
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log(
      width,
      "program pin, skip, plans, service filters, stylist, gallery, details, drafts passed",
    );
  }
} finally {
  await browser.close();
}
