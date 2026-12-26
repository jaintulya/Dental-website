import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chrome" });
try {
  for (const id of process.argv.slice(2)) {
    const p = await b.newPage({ viewport: { width: 412, height: 823 } });
    await p.route("**/*.woff2", async (r) => {
      await new Promise((done) => setTimeout(done, 700));
      await r.continue();
    });
    await p.addInitScript(() => {
      window.shifts = [];
      new PerformanceObserver((list) =>
        list
          .getEntries()
          .forEach((e) =>
            window.shifts.push([
              e.value,
              e.sources.map((s) => [
                s.node?.className || s.node?.nodeName,
                s.previousRect.y,
                s.currentRect.y,
              ]),
            ]),
          ),
      ).observe({ type: "layout-shift", buffered: true });
    });
    await p.goto(
      (process.env.QA_BASE_URL || "http://127.0.0.1:3221") +
        "/" +
        (id === "index" ? "" : id),
    );
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    console.log(
      id,
      JSON.stringify(await p.evaluate(() => window.shifts)).slice(0, 550),
    );
    await p.close();
  }
} finally {
  await b.close();
}
