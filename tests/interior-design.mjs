import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import axe from "axe-core";
const url =
    (process.env.QA_BASE_URL || "http://127.0.0.1:3221") + "/interior-design",
  b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
const issues = [];
try {
  for (const width of [390, 1440, 320, 768]) {
    const p = await b.newPage({
      viewport: {
        width,
        height:
          width === 1440
            ? 900
            : width === 768
              ? 1024
              : width === 320
                ? 690
                : 844,
      },
      hasTouch: width < 800,
      reducedMotion: width === 390 ? "reduce" : "no-preference",
    });
    p.setDefaultTimeout(6000);
    p.on("pageerror", (e) => issues.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) issues.push([r.url(), r.status()]);
    });
    const l = (s) => p.locator(s).first(),
      go = async (s = "") => {
        await p.goto(url + s);
        await p.evaluate(() => document.fonts.ready);
        await p.waitForTimeout(380);
      };
    await go();
    if (width < 900) {
      await l(".menu").click();
      await l(".brandHead nav.shown").waitFor();
      await p.keyboard.press("Escape");
    }
    for (let i = 0; i < 3; i++) {
      await l(".roomPoint button").click();
      const r = await l("#roomNote").boundingBox();
      assert.ok(
        r && r.x >= 0 && r.x + r.width <= width,
        "Note outside viewport " + JSON.stringify([i, width, r]),
      );
      await p.keyboard.press("Escape");
      await l(".tourStepper button:last-child").click();
    }
    if (width === 1440 || width === 390) {
      await p.evaluate(axe.source);
      assert.deepEqual(
        await p.evaluate(async () =>
          (await window.axe.run()).violations.map((v) => [
            v.id,
            v.nodes[0].target,
            v.nodes[0].failureSummary,
          ]),
        ),
        [],
      );
      if (width === 390) {
        await l(".roomTour").dispatchEvent("touchstart", {
          touches: [{ identifier: 0, clientX: 265, clientY: 360 }],
        });
        await l(".roomTour").dispatchEvent("touchend", {
          changedTouches: [{ identifier: 0, clientX: 44, clientY: 360 }],
        });
        assert.match(await l(".tourControls a").innerText(), /Stone kitchen/);
      } else {
        await l(".tourIndex button:nth-child(2)").click();
      }
      await l(".tourControls a").click();
      await p.waitForURL("**/projects/stone-kitchen");
      await l(".roomReveal input").press("End");
      assert.equal(await l(".roomReveal input").inputValue(), "100");
      await l(".roomBrief button").click();
      assert.match(await l("dialog textarea").inputValue(), /Stone kitchen/);
      await p.keyboard.press("Escape");
      await p.getByRole("button", { name: "Explore in 3D" }).click();
      await l('.model input,.model [role="status"]').waitFor();
      if (width === 390)
        assert.equal(await p.locator(".model canvas").count(), 0);
      if (await p.locator(".model input").count()) {
        await p.getByRole("button", { name: "Right", exact: true }).click();
        await p.getByText("20°", { exact: false }).waitFor();
        console.log("3D ok");
      } else console.log("fallback ok");
      await go();
      await l(".coverText a").click();
      await l(".sampleChip:last-child").click();
      await p.getByText("Walnut", { exact: true }).waitFor();
      for (let j of [1, 0, 2]) {
        let el = p.locator(".sampleChip").nth(j);
        await el.click();
        await p.waitForTimeout(300);
        assert.equal(await el.getAttribute("aria-pressed"), "true");
      }
      await l(".phaseStrip button:nth-child(2)").click();
      await p.getByText("A walk through the layout").waitFor();
      await l(".studioFees button").click();
      await l("dialog textarea").waitFor();
      await p.keyboard.press("Escape");
      await go("/projects");
      await p.getByRole("button", { name: "Kitchen", exact: true }).click();
      assert.equal(await p.locator("#Projects a").count(), 1);
      await l("#Projects a").click();
      await l(".roomBrief").waitFor();
      await go("/studio");
      await l(".prints button").click();
      await p.keyboard.press("ArrowRight");
      await l(".lightbox").waitFor();
      await p.keyboard.press("Escape");
      await go("/contact");
      await l(".request select").selectOption({ index: 1 });
      assert.match(
        await l(".request textarea").inputValue(),
        /Detailed design/,
      );
      await l(".portfolioDock .switcher").click();
      await l(".ask").click();
      await l('dialog a[href^="https://wa.me"]').waitFor();
      await go();
      for (const selector of [".oakOpening", ".grainSamples"]) {
        const scene = l(selector);
        for (const t of [0.88, 0.12]) {
          await scene.evaluate(
            (e, x) =>
              scrollBy({
                top:
                  e.getBoundingClientRect().top +
                  (e.offsetHeight - e.firstElementChild.offsetHeight) * x,
                behavior: "instant",
              }),
            t,
          );
          await p.waitForTimeout(250);
          const value = Number(
            await scene.evaluate((e) =>
              e.firstElementChild.style.getPropertyValue("--travel"),
            ),
          );
          assert(
            Math.abs(value - (width === 390 ? 0 : t)) < 0.04,
            selector + " " + width + " " + value,
          );
        }
      }
    }
    await p.close();
    console.log("tested", width);
  }
} finally {
  await b.close();
}
console.log("Issues:", issues);
assert.equal(issues.length, 0);
