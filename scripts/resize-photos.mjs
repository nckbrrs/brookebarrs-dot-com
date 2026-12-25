// Makes the smaller copies of every photo that visitors download (see src/lib/image-loader.ts).
// Runs before each build. Copies newer than their photo are kept, so repeat builds are quick.
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import sharp from "sharp";
import nextConfig from "../next.config.ts";

const widths = nextConfig.images.deviceSizes;
const modified = (file) => stat(file).then((s) => s.mtimeMs, () => 0);

const photos = (await readdir("public/images", { recursive: true })).filter((file) => /\.(jpe?g|png)$/i.test(file));
const total = photos.length;
let made = 0;

sharp.concurrency(1); // one thread per photo; the photos themselves run in parallel
await Promise.all(
  Array.from({ length: availableParallelism() }, async () => {
    for (let file; (file = photos.pop()); ) {
      const source = path.join("public/images", file);
      for (const width of widths) {
        const copy = path.join("public/resized/images", `${file}-${width}.webp`);
        if ((await modified(copy)) > (await modified(source))) continue;
        const data = await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 75 }).toBuffer();
        await mkdir(path.dirname(copy), { recursive: true });
        await writeFile(copy, data);
        made++;
      }
    }
  }),
);
console.log(`Photos: ${total}, at ${widths.length} widths each; ${made} copies made, the rest already up to date`);
