import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { slugs } from "../studio/registry.ts";
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("qa-output", { recursive: true });
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3218";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const errors = [],
  results = {};
const bad = (r, e) => {
  const msg = r + " " + String(e).slice(0, 400);
  console.error(msg);
  errors.push(msg);
};
async function checkPage(r, task) {
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  p.setDefaultTimeout(4800);
  p.on("pageerror", (e) => bad(r, e));
  p.on("request", (req) => {
    if (!req.url().startsWith(base + "/") || req.method() !== "GET")
      bad(r, "unexpected request");
  });
  try {
    await p.goto(base + "/" + r);
    await p.waitForTimeout(320);
    await task(p);
    console.log("OK", r);
    results[r] = true;
  } catch (e) {
    bad(r, e);
    results[r] = false;
  } finally {
    await p.close();
  }
}
try {
  for (const r of slugs)
    await checkPage(r, async (p) => {
      const q = (s) => p.locator(s),
        click = (s) => q(s).first().click(),
        btn = (name) =>
          p.getByRole("button", { name, exact: true }).first().click(),
        sel = (n, index) => q("dialog select").nth(n).selectOption({ index }),
        edge = async () => assert(await q("dialog [role=alert]").isVisible());
      const has = async (s) =>
        assert((await q("body").innerText()).includes(s), s);
      await click(".ask");
      assert(await q("textarea").isVisible());
      await p.keyboard.press("Escape");
      await p.locator("dialog").waitFor({ state: "detached" });
      assert(
        await q(".ask").evaluate((b) => document.activeElement === b),
        "Escape focus return",
      );
      switch (r) {
        case "dentist":
          await click(".service");
          await sel(1, 1);
          await edge();
          await click("dialog .outline");
          break;
        case "gym":
          await q("#Schedule select").selectOption("Advanced");
          await click(".classline");
          await edge();
          await click("dialog .outline");
          break;
        case "salon":
          await click(".looks button");
          await sel(0, 2);
          assert.equal(await q("dialog select").nth(1).inputValue(), "Nia");
          await click("dialog input");
          await has("₹2,600");
          break;
        case "restaurant":
          await btn("Vegan");
          await has("Sweetcorn");
          await click("header .btn");
          await sel(1, 3);
          await sel(2, 1);
          await edge();
          await click("dialog .outline");
          break;
        case "real-estate":
          await q("select").nth(1).selectOption({ index: 1 });
          await q("select").nth(2).selectOption({ index: 3 });
          await has("No matches");
          await btn("Reset filters ↺");
          await q("article button").nth(0).click();
          await q("article button").nth(1).click();
          await has("2/2");
          await click("article a");
          await p.reload();
          await click("header .btn");
          break;
        case "interior-design":
          await click("#Projects a");
          await p.reload();
          await btn("Both");
          await btn("Cane");
          await click("header .btn");
          await has("Cane");
          break;
        case "hotel-resort":
          await has("₹9,600");
          await click("#Rooms article button");
          await q("dialog input")
            .last()
            .fill(await q("dialog input").first().inputValue());
          await edge();
          await btn("Reset");
          await sel(1, 3);
          await edge();
          await sel(0, 2);
          await has("₹20,200");
          break;
        case "coaching":
          await btn("7 units");
          await has("Try squaring");
          await btn("5 units");
          await has("Exactly");
          await btn("JEE foundation");
          await click("article button");
          break;
        case "car-detailing":
          await q("#Finish input").press("ArrowRight");
          await has("35%");
          await click("#Services button");
          await sel(0, 2);
          await click("dialog input");
          await has("₹2,400");
          break;
        case "spa":
          await btn("30 min");
          assert.equal(await q(".ritual").count(), 1);
          await click(".ritual");
          break;
        case "hostel-pg":
          await has("₹17,000");
          await click(".availability button");
          await has("All single rooms");
          await click("header .btn");
          await edge();
          await sel(0, 1);
          break;
        case "event-planner":
          await q("#Occasions a").nth(2).click();
          await p.reload();
          await click("header .btn");
          await sel(1, 6);
          await btn("Floral");
          await has("500 guests");
          break;
      }
      const receipt = await q(".receipt").innerText();
      await btn("Review");
      await btn("Edit");
      assert.equal(await q(".receipt").innerText(), receipt);
      await btn("Reset");
      assert((await q("dialog select").count()) > 0);
      await btn("Review");
      await btn("Finish demo");
      assert.equal(await q("#dialog-title").textContent(), "Demo complete");
      await btn("Reset");
      assert.equal(await q("dialog").count(), 0);
      assert.equal(
        await p.evaluate(
          () =>
            Object.keys(localStorage).length +
            Object.keys(sessionStorage).length,
        ),
        0,
      );
      await click(".sitebar a");
      await p.waitForURL(base + "/#collection");
      await has("Browse by industry");
    });
  await checkPage("", async (p) => {
    await p.evaluate(() =>
      Object.defineProperty(navigator, "clipboard", { value: undefined }),
    );
    await p.locator(".discuss").first().click();
    await p.locator("dialog select").selectOption("gym");
    await p.getByText("Copy draft").click();
    assert.match(
      await p.locator("dialog [role=status]").innerText(),
      /manually/,
    );
    assert(
      await p
        .locator("textarea")
        .evaluate((el) => el.selectionEnd === el.value.length),
    );
    await p.keyboard.press("Escape");
    await p.locator("dialog").waitFor({ state: "detached" });
    await p.locator('[aria-label="List view"]').click();
    await p.locator('[aria-label="Grid view"]').click();
    await p.locator("#work-spa").scrollIntoViewIfNeeded();
    const y = await p.evaluate(() => scrollY);
    await p.locator("#work-spa").click();
    await p.waitForURL(base + "/spa");
    await p.goBack();
    await p.waitForTimeout(500);
    assert(
      Math.abs(y - (await p.evaluate(() => scrollY))) < 100,
      "scroll restoration",
    );
  });
  for (const r of [
    "interior-design/projects/quiet-court",
    "hotel-resort",
    "car-detailing",
  ]) {
    await checkPage(r, async (p) => {
      const activate = () => p.getByText("Explore in 3D").click();
      await activate();
      await p.locator("canvas").waitFor();
      await p.getByText("Right", { exact: true }).click();
      await p.waitForTimeout(400);
      await p
        .locator(".model")
        .screenshot({ path: "qa-output/model-" + r.split("/")[0] + ".png" });
      await p
        .locator("canvas")
        .evaluate((c) =>
          c
            .getContext("webgl2")
            .getExtension("WEBGL_lose_context")
            .loseContext(),
        );
      await p.getByText(/Static view/).waitFor();
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.reload();
      await p.waitForTimeout(300);
      await activate();
      await p.getByText(/Static view/).waitFor();
    });
  }
  assert.equal((await fetch(base + "/missing-page")).status, 404);
  console.log(errors.length, "errors");
  if (errors.length) process.exitCode = 1;
} finally {
  writeFileSync(
    "qa-output/journeys.json",
    JSON.stringify({ results, errors }, null, 2),
  );
  await browser.close();
}
