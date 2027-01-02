import { chromium } from "playwright-core";
import { slugs, draft } from "../studio/registry.ts";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3218",
  issues = [];
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
page.setDefaultTimeout(4800);
const click = async (name) =>
  page.getByRole("button", { name, exact: true }).first().click();
const text = async (str) =>
  assert(
    (await page.locator("main").innerText())
      .toLowerCase()
      .includes(str.toLowerCase()),
    str,
  );
const esc = async () => {
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({ state: "detached" });
};
page.on("pageerror", (e) => issues.push(e.message));
try {
  await page.goto(base);
  for (const option of await page.locator(".serviceBook button").all()) {
    await option.click();
    assert.equal(await option.getAttribute("aria-pressed"), "true");
    await page
      .locator(".devicePair img")
      .evaluateAll((images) => Promise.all(images.map((i) => i.decode())));
  }
  await click("Next cover");
  assert(
    (await page.locator(".exhibit").innerText()).includes("Strength Club"),
  );
  await click("Previous cover");
  await click("List view");
  assert.equal(await page.locator(".compact a").count(), 13);
  await page.locator("#work-gym").click();
  await page.locator(".portfolioDock .switcher").click();
  await page.locator("#demoHub .portfolioHome").click();
  await page.locator(".compact #work-gym[data-last=true]").waitFor();
  await click("Grid view");
  await click("Discuss a website on WhatsApp");
  await page.locator("dialog select").selectOption("wedding-photography");
  assert.equal(
    await page.locator('dialog a[href^="https://wa.me/"]').getAttribute("href"),
    draft("wedding-photography").wa,
  );
  await esc();
  await page.goto(base + "/wedding-photography/stories/in-crimson");
  await click("Turn the page →");
  await text("Lights on the dance floor");
  await click("← Previous spread");
  await page.locator(".portfolioDock .switcher").click();
  await page.locator("#demoHub select").selectOption("restaurant");
  await page.waitForURL("**/restaurant");
  await page.goto(base + "/wedding-photography/portfolio");
  await click("Weddings");
  await page.locator(".prints button").first().click();
  const title = await page.locator("#dialog-title").innerText();
  await page.locator(".lightbox").dispatchEvent("touchstart", {
    touches: [{ identifier: 0, clientX: 280, clientY: 120 }],
  });
  await page.locator(".lightbox").dispatchEvent("touchend", {
    changedTouches: [{ identifier: 0, clientX: 40, clientY: 120 }],
  });
  assert.notEqual(await page.locator("#dialog-title").innerText(), title);
  await esc();
  await page.goto(base + "/interior-design/projects");
  await click("Kitchen");
  assert.equal(await page.locator("#Projects a").count(), 1);
  await page.locator("#Projects a").click();
  await page.locator(".grain input[type=range]").first().press("End");
  await page.goto(base + "/hotel-resort/contact");
  await page.locator("input[type=date]").last().fill("2030-01-01");
  await page.locator(".request [role=alert]").waitFor();
  assert.equal((await page.goto(base + "/no-such-demo-page")).status(), 404);
  console.log(
    "Portfolio return, design draft, touch, project filter, dates and 404 passed",
  );
  for (const id of slugs) {
    try {
      await page.goto(base + "/" + id);
      assert(
        (await page.locator(".disclosure").innerText()).includes(
          "Portfolio demonstration by Tulya Jain.",
        ),
      );
      await page.locator(".portfolioDock .switcher").click();
      assert.equal(await page.locator("#demoHub option").count(), 13);
      await page.locator("#demoHub button.ask").click();
      assert.equal(
        await page
          .locator('dialog a[href^="https://wa.me/"]')
          .getAttribute("href"),
        draft(id).wa,
      );
      await esc();
      if (await page.locator("#demoHub").isVisible())
        await click("Close portfolio");
      const photo = page.locator(".prints button").first();
      if (await photo.count()) {
        await photo.click();
        await page.keyboard.press("ArrowRight");
        await esc();
      }
      switch (id) {
        case "dentist":
          await page.goto(base + "/dentist/treatments");
          await click("Appearance");
          await click("Pulp");
          await text("branching");
          break;
        case "gym":
          await click("Tue");
          await click("Intermediate");
          await text("Sled sprint");
          break;
        case "salon":
          await click("Curly");
          await page.locator("input[type=checkbox]").check();
          await text("2600");
          break;
        case "restaurant":
          await click("Rice");
          await text("saffron");
          await click("Sweet");
          await text("Mango kulfi");
          await page.getByRole("searchbox").fill("xyz");
          await click("No dishes found · Reset");
          assert.equal(await page.locator(".plate").count(), 6);
          break;
        case "real-estate":
          await click("2 beds");
          assert.equal(await page.locator("article").count(), 2);
          await click("Compare");
          await page.locator("article button").last().click();
          await text("2 of 2");
          break;
        case "interior-design":
          await click("Cane");
          await text("Open weave");
          break;
        case "hotel-resort":
          await click("Sunset");
          await text("18:00");
          await click("Four");
          await text("Pool villa");
          break;
        case "coaching":
          await click("5");
          await text("Exactly");
          await click("Online");
          await text("16:30");
          break;
        case "car-detailing":
          for (const slider of await page.getByRole("slider").all()) {
            await slider.press("Home");
            assert.equal(await slider.inputValue(), "0");
          }
          break;
        case "spa":
          await click("90 min");
          await click("Soft music");
          await text("Still water");
          break;
        case "hostel-pg":
          await page.locator(".availability button").last().click();
          await text("deposit · ₹9,000");
          break;
        case "event-planner":
          await page.evaluate(() =>
            window.scrollTo({ top: 0, behavior: "instant" }),
          );
          await page.locator(".inviteBook[aria-expanded=false]").waitFor();
          await page.locator(".inviteBook").click();
          await text("Close invitation");
          await click("Modern");
          await text("Sculptural panels");
          break;
        case "wedding-photography":
          await click("Next story");
          await text("In bloom.");
          await click("Next photograph");
          await text("02 / 12");
          await page.locator(".albumWheel").focus();
          await page.keyboard.press("Enter");
          await page.locator("dialog .lightbox").waitFor();
          await page.keyboard.press("ArrowRight");
          assert.match(
            await page.locator("dialog .lightbox").innerText(),
            /3 \/ 12/,
          );
          await esc();
          await click("Coast");
          await text("Wide landscapes");
          await click("Frame 2, The rings");
          await click("Enlarge frame");
          await page.keyboard.press("ArrowRight");
          assert.equal(
            await page.locator("#dialog-title").innerText(),
            "A moment together",
          );
          await esc();
          break;
      }
      await page.goto(base + "/" + id + "/contact");
      const select = page.locator(".request select").first();
      await select.selectOption({ index: 1 });
      const draftText = await page.locator(".request textarea").inputValue();
      assert(draftText.includes(await select.inputValue()));
      assert.equal(await page.locator(".request a").count(), 0);
      console.log(id, "ok");
    } catch (e) {
      issues.push([id, String(e).slice(0, 210)]);
    }
  }
  for (const path of [
    "dentist",
    "hotel-resort",
    "car-detailing",
    "real-estate/properties/the-balcony",
    "interior-design/projects/oak-sitting-room",
  ]) {
    try {
      await page.goto(base + "/" + path);
      await click("Explore in 3D");
      await page.locator(".model [role=status],.model input").first().waitFor();
      if (await page.locator(".model input").count()) {
        await click("Right");
        await text("20°");
        await page.locator(".model").screenshot({
          path: "qa-output/model-" + path.split("/")[0] + ".jpg",
        });
        await click("Show original");
        console.log(path, "rotation ok");
      } else console.log(path, "static fallback");
    } catch (e) {
      issues.push([path, String(e).slice(0, 200)]);
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(base + "/dentist");
  await click("Explore in 3D");
  await page.locator(".model [role=status]").waitFor();
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    }),
  );
  await page.locator(".dentalDock .switcher").click();
  await page.locator("button.ask").click();
  await click("Copy draft");
  await page
    .getByText("Copy the selected text manually.", { exact: false })
    .waitFor();
  await esc();
  console.log("Static model and clipboard fallback passed");
} finally {
  await browser.close();
}
console.log(issues);
if (issues.length) process.exitCode = 1;
