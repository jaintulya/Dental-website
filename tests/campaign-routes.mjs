import { chromium } from "playwright-core";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3221";
const out = "qa-output/campaign/routes/";
mkdirSync(out, { recursive: true });
const paths = Object.keys(JSON.parse(readFileSync("out/policies.json")))
  .filter((x) => /^(gym|salon).*\.html$/.test(x))
  .map((x) => x.slice(0, -5));
const browser = await chromium.launch({ channel: "chrome" }),
  issues = [],
  titles = new Set();
const widths = process.argv.slice(2).length
  ? process.argv.slice(2).map(Number)
  : [390, 1440, 360, 430, 768, 1024, 1920];
async function sweep(width) {
  const height = width < 700 ? 844 : Math.max(920, Math.ceil(width * 0.64));
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: "reduce",
  });
  page.on("pageerror", (e) => issues.push([page.url(), String(e)]));
  page.on("console", (m) => {
    if (m.type() === "error") issues.push([page.url(), m.text().slice(0, 180)]);
  });
  page.on("response", (r) => {
    if (r.status() >= 400) issues.push([r.url(), r.status()]);
  });
  const tiles = [],
    tw = width < 700 ? 160 : 300,
    th = Math.round((height * tw) / width);
  for (const [i, path] of paths.entries()) {
    await page.goto(base + "/" + path);
    const report = await page.evaluate(async () => {
      await document.fonts.ready;
      const errors = [];
      await Promise.all(
        [...document.images].map(async (img) => {
          img.loading = "eager";
          try {
            await img.decode();
          } catch {
            errors.push(img.src);
          }
        }),
      );
      if (document.documentElement.scrollWidth > innerWidth + 1)
        errors.push("overflow");
      if (
        !document.querySelector(".disclosure") ||
        !document.querySelector("#demoHub")
      )
        errors.push("portfolio");
      for (const el of document.querySelectorAll(
        "main h1, main h2, main button:not(.rack button), main .rack span, main .btn,header a, main .lead, .notes strong",
      )) {
        const { right, left, width } = el.getBoundingClientRect();
        if (
          width &&
          (right > innerWidth + 2 ||
            left < -2 ||
            (el.scrollWidth > el.clientWidth + 4 && el.clientWidth))
        )
          errors.push([
            el.innerText.slice(0, 25),
            Math.round(left),
            Math.round(right),
            el.scrollWidth,
            el.clientWidth,
          ]);
      }
      return {
        errors,
        title: document.title,
        links: [...document.links]
          .map((a) => a.pathname)
          .filter((x) => /^\/(gym|salon)/.test(x)),
      };
    });
    for (const l of report.links)
      if (!paths.includes(l.slice(1))) report.errors.push(l);
    if (report.errors.length) issues.push([path, width, report.errors]);
    titles.add(report.title);
    if ([390, 1440].includes(width)) {
      const shot = await page.screenshot({
        path: out + path.replaceAll("/", "-") + width + ".jpg",
        quality: 80,
      });
      tiles.push({
        input: await sharp(shot).resize(tw, th).toBuffer(),
        left: (i % 4) * tw,
        top: Math.floor(i / 4) * th,
      });
    }
  }
  if (tiles.length)
    await sharp({
      create: {
        width: tw * 4,
        height: th * 5,
        channels: 3,
        background: "black",
      },
    })
      .composite(tiles)
      .jpeg({ quality: 86 })
      .toFile(out + "contact" + width + ".jpg");
  await page.close();
  console.log(width, paths.length, "routes checked");
}
try {
  for (let i = 0; i < widths.length; i += 2)
    await Promise.all(widths.slice(i, i + 2).map(sweep));
} finally {
  await browser.close();
}
console.log(titles.size, "titles", issues.length, "issues");
writeFileSync(out + "report.json", JSON.stringify(issues, null, 1));
if (issues.length) {
  console.log(JSON.stringify(issues).slice(0, 1300));
  process.exitCode = 1;
}
