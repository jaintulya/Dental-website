import sharp from "sharp";
import { readdirSync } from "node:fs";
for (const width of [390, 1440]) {
  const root = "qa-output/pages/";
  const files = readdirSync(root)
    .filter((f) => f.endsWith("-" + width + ".jpg"))
    .sort();
  const tile = width === 390 ? 80 : 144,
    h = width === 390 ? 184 : 90,
    cols = width === 390 ? 15 : 10;
  const tiles = [];
  for (const [n, f] of files.entries())
    tiles.push({
      input: await sharp(root + f)
        .resize(tile, h)
        .toBuffer(),
      left: (n % cols) * (tile + 2),
      top: Math.floor(n / cols) * (h + 2),
    });
  await sharp({
    create: {
      width: (tile + 2) * cols,
      height: Math.ceil(files.length / cols) * (h + 2),
      channels: 3,
      background: "#bbb",
    },
  })
    .composite(tiles)
    .jpeg()
    .toFile("qa-output/chapters-" + width + ".jpg");
}
const previews = [
  "index",
  "dentist",
  "event-planner",
  "restaurant",
  "wedding-photography",
  "interior-design",
  "gym",
  "salon",
  "real-estate",
  "hotel-resort",
  "car-detailing",
  "spa",
  "hostel-pg",
  "coaching",
];
const covers = await Promise.all(
  previews.map(async (id, n) => ({
    input: await sharp("public/preview/" + id + ".webp")
      .resize(640, 400)
      .toBuffer(),
    left: 20 + 660 * (n % 2),
    top: 20 + 420 * Math.floor(n / 2),
  })),
);
await sharp({
  create: { width: 1340, height: 2960, channels: 3, background: "#e7e4df" },
})
  .composite(covers)
  .jpeg({ quality: 91 })
  .toFile("qa-output/portfolio.jpg");
