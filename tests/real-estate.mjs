import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import axe from "axe-core";
const base =
  (process.env.QA_BASE_URL || "http://127.0.0.1:3218") + "/real-estate";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const problems = [];
try {
  for (const width of [1440, 390]) {
    const reduced = width === 390;
    const p = await browser.newPage({
      viewport: { width, height: reduced ? 844 : 900 },
      hasTouch: reduced,
      reducedMotion: reduced ? "reduce" : "no-preference",
    });
    p.on("pageerror", (e) => problems.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) problems.push(r.url());
    });
    p.setDefaultTimeout(8000);
    const l = (s) => p.locator(s).first();
    const click = (name) =>
      p.getByRole("button", { name, exact: true }).first().click();
    const go = async (path = "") => {
      await p.goto(base + path);
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(300);
    };
    const seek = async (selector, t) => {
      await l(selector).evaluate(
        (el, t) =>
          scrollBy({
            top:
              el.getBoundingClientRect().top +
              (el.offsetHeight - el.firstElementChild.offsetHeight) * t,
            behavior: "instant",
          }),
        t,
      );
      await p.waitForTimeout(350);
    };
    await go();
    await p.evaluate(axe.source);
    const failures = await p.evaluate(async () =>
      (
        await window.axe.run({
          runOnly: {
            type: "tag",
            values: [
              "wcag2a",
              "wcag2aa",
              "wcag21aa",
              "wcag22aa",
              "best-practice",
            ],
          },
        })
      ).violations.map((x) => [x.id, x.nodes[0].target]),
    );
    problems.push(...failures);
    if (!reduced) {
      for (const t of [0.85, 0]) {
        await seek(".piVolume", t);
        await l('.piTour[data-inside="' + (t > 0.5) + '"]').waitFor();
      }
    }
    await click("Look inside");
    await click("View outside");
    await click("Next residence");
    assert.match(await l(".piIdentity").innerText(), /Wood Terrace/i);
    await click("Previous residence");
    await click("2 beds");
    assert.equal(await p.locator(".piListings article").count(), 2);
    await click("Compare");
    await click("Compare");
    await l("#Comparison").getByText("Side by side").waitFor();
    await click("Clear comparison");
    await click("Clear filters");
    assert.equal(await p.locator(".piListings article").count(), 6);
    await seek(".propertyStudy", 0.4);
    if (reduced) {
      await p.getByText("Floor plan view", { exact: true }).waitFor();
      assert.equal(await p.locator(".floorCanvas canvas").count(), 0);
    } else {
      await l(".floorCanvas canvas").waitFor();
      await click("Floor plan");
      await l(".planDrawing").waitFor();
      await click("Scroll view");
      await click("Explore in 3D");
      await click("Right");
      assert.equal(await l(".adjust input").inputValue(), "20");
      const rect = await l(".floorCanvas").boundingBox();
      await p.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
      await p.mouse.down();
      await p.mouse.move(rect.x + rect.width * 0.7, rect.y + rect.height / 2, {
        steps: 5,
      });
      await p.mouse.up();
      assert.ok(Number(await l(".adjust input").inputValue()) > 30);
      await click("Show original");
    }
    await click("Three beds");
    await l(reduced ? ".planDrawing" : ".floorCanvas canvas").waitFor();
    await go("/properties/the-balcony");
    await l(".piProperty figure button").click();
    assert.equal(
      await l(".piProperty figure button").getAttribute("aria-pressed"),
      "true",
    );
    await l(".sampleAction").click();
    assert.match(await l("dialog textarea").inputValue(), /The Balcony/);
    assert.equal(await p.locator("dialog a").count(), 0);
    await p.keyboard.press("Escape");
    await l(".prints button").click();
    await l(".lightbox").waitFor();
    const src = await l(".lightbox img").getAttribute("src");
    await p.keyboard.press("ArrowRight");
    assert.notEqual(await l(".lightbox img").getAttribute("src"), src);
    await p.keyboard.press("Escape");
    await go("/guide");
    await l(".piCheck label").click();
    await click("Start again");
    assert.equal(await p.locator(".piCheck :checked").count(), 0);
    await go("/contact");
    await l(".request select").selectOption({ index: 1 });
    assert.match(await l(".request textarea").inputValue(), /Wood Terrace/);
    await l(".switcher").click();
    await l("#demoHub button.ask").click();
    assert.match(
      await l('dialog a[href^="https://wa.me/"]').getAttribute("href"),
      /real%20estate%20website%20demo/i,
    );
    console.log("Property Index checks passed at", width);
    await p.close();
  }
  assert.deepEqual(problems, []);
} finally {
  await browser.close();
}
