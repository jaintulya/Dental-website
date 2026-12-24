import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3218";
const b = await chromium.launch({ channel: "chrome" });
const errors = [],
  titles = new Set();
try {
  const p = await b.newPage({ viewport: { width: 320, height: 740 } });
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("404"))
      errors.push(m.text().slice(0, 110));
  });
  for (const f of Object.keys(
    JSON.parse(readFileSync("out/policies.json", "utf8")),
  ).filter((s) => s.includes("/"))) {
    const path = f.slice(0, -5);
    const res = await p.goto(base + "/" + path);
    assert.equal(res.status(), 200);
    await p.reload();
    await p.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((i) => {
          i.loading = "eager";
          return i.decode();
        }),
      );
    });
    assert.match(
      await p.locator("meta[name=robots]").getAttribute("content"),
      /noindex/,
    );
    titles.add(await p.title());
    for (const w of [320, 1440]) {
      await p.setViewportSize({ width: w, height: 840 });
      if (
        await p.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        errors.push([path, w]);
    }
    await p.setViewportSize({ width: 320, height: 740 });
    if (
      await p
        .locator('a[href^="#"]')
        .evaluateAll((links) =>
          links.some((a) => !document.getElementById(a.hash.slice(1))),
        )
    )
      errors.push("Anchor " + path);
  }
  assert.equal(titles.size, 12);
  const res = await p.goto(base + "/real-estate/properties/invalid");
  assert.equal(res.status(), 404);
  await p.locator("main a").click();
  await p.waitForURL(base + "/");
  await p.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async () => {} },
    }),
  );
  await p.locator(".discuss").first().focus();
  await p.keyboard.press("Enter");
  await p.locator("dialog").waitFor();
  for (let i = 0; i < 9; i++) {
    await p.keyboard.press("Tab");
    assert(
      await p.evaluate(
        () =>
          !!document.activeElement.closest("dialog") ||
          document.activeElement === document.body,
      ),
    );
  }
  await p.getByText("Copy draft").click();
  assert.match(await p.locator("dialog [role=status]").innerText(), /copied/);
  await p.keyboard.press("Escape");
  await p.locator("dialog").waitFor({ state: "detached" });
  await p.locator('[aria-label="Next cover"]').click();
  assert.match(await p.locator(".slider").innerText(), /Rep District/);
  console.log(
    titles.size,
    "unique details, 404, clipboard, keyboard and cover control",
    errors,
  );
  assert(!errors.length);
} finally {
  await b.close();
}
