import path from "node:path";
import sharp from "sharp";

// A tiny copy of a photo in /public for next/image's placeholder="blur": statically imported
// images get one from Next, photos referenced by path don't. Runs while the page is prerendered at
// build time, so visitors only receive the few hundred bytes it returns. (If the photos move to R2,
// this reads the remote copy instead.)
export async function blurPlaceholder(src: string) {
  const buffer = await sharp(path.join(process.cwd(), "public", src)).resize(8).jpeg({ quality: 70 }).toBuffer();
  return `data:image/jpeg;base64,${buffer.toString("base64")}`;
}
