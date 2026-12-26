import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
import sharp from "sharp";
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3221",
  out = "qa-output/campaign/interaction/";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const issues = [];
async function exercise(width, reduce = false) {
  const phone = width < 700;
  const p = await browser.newPage({
    viewport: { width, height: phone ? 844 : 920 },
    hasTouch: phone,
    reducedMotion: reduce ? "reduce" : "no-preference",
  });
  const log = (...msg) => issues.push([width, reduce, ...msg]);
  p.setDefaultTimeout(4000);
  p.on("pageerror", (e) => log(String(e)));
  p.on("console", (m) => {
    if (m.type() === "error") log(m.text().slice(0, 180));
  });
  const el = (s) => p.locator(s),
    wait = (ms) => p.waitForTimeout(ms);
  const act = async (s) => (phone ? el(s).tap() : el(s).click());
  async function shot(name) {
    if (reduce) return;
    await wait(680);
    const buf = await p.screenshot({
      path: out + name + width + ".jpg",
      quality: 85,
    });
    await sharp(buf)
      .resize(Math.min(width, 760))
      .toFile(out + name + width + "-small.jpg");
  }
  const scroll = (top) =>
    p.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);
  async function look(i) {
    await wait(110);
    assert.equal(await el(".lookScene").getAttribute("data-look"), String(i));
    assert.equal(
      await el(".rack button[aria-pressed=true]")
        .innerText()
        .then((s) => s.replace(/\s+/g, " ")),
      ["Textured Layers", "Curtain Bangs", "Sleek Bob"][i],
    );
    assert(
      (await el(".fashion[aria-hidden=false]").getAttribute("src")).includes(
        ["layers", "bangs", "bob"][i],
      ),
    );
    assert.equal(
      await el(".stepper i").nth(i).getAttribute("data-lit"),
      "true",
    );
  }
  try {
    for (const id of ["gym", "salon"]) {
      await p.goto(base + "/" + id);
      await p.evaluate(() => document.fonts.ready);
      await wait(450);
      if (!reduce && width === 1440) {
        await p.evaluate(
          readFileSync("node_modules/axe-core/axe.min.js", "utf8"),
        );
        const violations = await p.evaluate(async () =>
          (
            await window.axe.run({
              runOnly: {
                type: "tag",
                values: ["wcag2a", "wcag2aa", "wcag21aa"],
              },
            })
          ).violations.map((v) => [
            v.id,
            v.nodes.map((n) => [n.target, n.failureSummary]),
          ]),
        );
        if (violations.length) log("axe", id, violations);
      }
      if (id === "gym") {
        const track = el(".programTrack");
        const span = await el(".programTravel").evaluate((e) => e.offsetHeight);
        const anchor = await track.evaluate(
          (e) => e.getBoundingClientRect().top + scrollY,
        );
        assert.equal(!span, reduce);
        await act(".clubType .btn");
        await wait(550);
        await shot("plate");
        if (!reduce) {
          const y = (await el(".machine").boundingBox()).y;
          for (const [progress, idx, minutes, session] of [
            [0.08, 0, 60, "Rack basics"],
            [0.44, 1, 45, "Sled sprint"],
            [0.9, 2, 30, "Mobility flow"],
            [0.5, 1, 45, "Sled sprint"],
            [0.02, 0, 60, "Rack basics"],
          ]) {
            await scroll(anchor + span * progress);
            await wait(820);
            const box = await el(".machine").boundingBox();
            assert(Math.abs(box.y - y) < 4, "Plate drift " + (box.y - y));
            assert.equal(
              await el(".spoke button").nth(idx).getAttribute("aria-pressed"),
              "true",
            );
            assert(
              (await el(".readout").innerText()).includes(minutes + " min"),
            );
            assert((await el(".miniWeek").innerText()).includes(session));
            if (progress === 0.44 || progress === 0.9)
              await shot("stage" + idx);
          }
          await scroll(anchor + span + 160);
          await wait(240);
          assert((await el(".machine").boundingBox()).y < y - 125);
          await scroll(anchor);
          await wait(820);
        }
        for (const [idx, min, session] of [
          [1, "45", "Sled sprint"],
          [2, "30", "Mobility flow"],
          [0, "60", "Rack basics"],
        ]) {
          const button = el(".spoke button").nth(idx);
          if (phone) await button.tap();
          else if (idx === 2) await button.press("Enter");
          else await button.click();
          await wait(reduce ? 90 : 800);
          assert.equal(await button.getAttribute("aria-pressed"), "true");
          assert((await el(".readout").innerText()).includes(min + " min"));
          assert((await el(".miniWeek").innerText()).includes(session));
          if (idx === 1) await shot("conditioning");
        }
        await act(".miniWeek a");
        await p.waitForURL(base + "/gym/schedule");
        await p.getByRole("button", { name: "Tue", exact: true }).click();
        await p
          .getByRole("button", { name: "Intermediate", exact: true })
          .click();
        assert.match(await el("#Schedule").innerText(), /SLED SPRINT/i);
      } else {
        const distance = await el(".sceneDistance").evaluate(
          (e) => e.offsetHeight,
        );
        assert.equal(!distance, reduce);
        await look(0);
        if (!reduce) {
          await scroll(distance * 0.51);
          await look(1);
          await shot("bangs");
          await scroll(distance + 1);
          await look(2);
          await shot("bob");
          await scroll(0);
          await look(0);
          await wait(650);
        }
        await act(".stepper button:last-child");
        await look(1);
        await act(".stepper button:first-child");
        await look(0);
        await wait(760);
        await act(".rack button:last-child");
        await look(2);
        await el(".rack button:last-child").press("ArrowRight");
        await look(0);
        if (phone) {
          const session = await p.context().newCDPSession(p);
          for (const [i, x] of [300, 260, 210, 150, 80, 0].entries()) {
            // Space input samples over a human-length swipe to avoid a synthetic fling.
            await wait(48);
            await session.send("Input.dispatchTouchEvent", {
              type: i === 0 ? "touchStart" : i === 5 ? "touchEnd" : "touchMove",
              touchPoints: x ? [{ x, y: 280 }] : [],
            });
          }
          await wait(240);
          await look(1);
        }
        await wait(720);
        await act(".lookCopy a:last-child");
        await wait(250);
        const box = await el(".serviceBand").boundingBox();
        assert(box.y >= 0 && box.y < 130, "Services top " + box.y);
        for (let i = 0; i < 4; i++) {
          await el(".serviceBand button").nth(i).click();
          await el(".treatmentCopy").waitFor();
        }
        await act(".treatmentCopy button");
        assert((await el("dialog textarea").inputValue()).includes("Nails"));
        await p.keyboard.press("Escape");
        await p.getByRole("button", { name: "Curly" }).click();
        await el(".chair input").check();
        assert.match(await el(".chair").innerText(), /2600/);
      }
      if (phone) {
        await scroll(0);
        await act(".brandHead .menu");
        await el(".brandHead nav a").first().waitFor();
        await el(".brandHead nav a").first().click();
        await p.waitForURL(
          base + "/" + id + (id === "gym" ? "/programs" : "/about"),
        );
      }
      await act(".brandHead .btn");
      await p.waitForURL(base + "/" + id + "/contact");
      const select = el(".request select").first();
      await select.selectOption({ index: 1 });
      assert(
        (await el(".request textarea").inputValue()).includes(
          await select.inputValue(),
        ),
      );
      assert.equal(await el(".request a").count(), 0);
      await act(".portfolioDock .switcher");
      await act("#demoHub button.ask");
      const link = await el('dialog a[href^="https://wa.me/"]').getAttribute(
        "href",
      );
      assert(decodeURIComponent(link).toLowerCase().includes(id));
      await p.keyboard.press("Escape");
      if (!(await el("#demoHub").isVisible()))
        await act(".portfolioDock .switcher");
      const other = id === "gym" ? "salon" : "gym";
      await el("#demoHub select").selectOption(other);
      await p.waitForURL(base + "/" + other);
      await act(".portfolioDock .switcher");
      await act(".portfolioHome");
      await p.waitForURL(base + "/#collection");
      console.log(width, id, reduce ? "reduced" : "motion", "ok");
    }
  } catch (e) {
    log(p.url(), String(e.stack).slice(0, 520));
  } finally {
    await p.close();
  }
}
try {
  await Promise.all([exercise(390), exercise(1440)]);
  await exercise(390, true);
} finally {
  await browser.close();
}
writeFileSync(out + "report.json", JSON.stringify(issues, null, 1));
if (issues.length) {
  console.log(JSON.stringify(issues).slice(0, 1400));
  process.exitCode = 1;
}
