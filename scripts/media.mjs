import sharp from "sharp";
import { basename } from "node:path";
for (const pair of process.argv.slice(2)) {
  const [key, file] = pair.split("=");
  const { width, height } = await sharp(file).metadata();
  console.log(key, basename(file), width, height);
  const grid = ["dental","smile","vows","supper"].includes(key) ? 1 : 2;
  const w = Math.floor(width / grid),
    h = Math.floor(height / grid);
  for (let i = 0; i < grid ** 2; i++)
    for (const size of [400, 1200]) {
      await sharp(file)
        .extract({
          left: (i % grid) * w + 9,
          top: Math.floor(i / grid) * h + 9,
          width: w - 18,
          height: h - 18,
        })
        .resize({ width: size, withoutEnlargement: true })
        .webp({
          quality: size === 400 ? 75 : key === "food" && i === 0 ? 68 : 79,
        })
        .toFile(
          "public/art/" + key + i + (size === 400 ? "-sm" : "") + ".webp",
        );
    }
}

