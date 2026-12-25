// Turbopack loader: importing a photo from public/images gives its plain /images/... path, rather than
// a hashed copy whose name no longer says which photo it is, so the image loader can find its resized
// copies. Otherwise the same as Next's own image import: width, height and a tiny blurred preview.
import path from "node:path";
import sharp from "sharp";

export default async function photoImport() {
  const image = sharp(this.resourcePath);
  const { width, height } = (await image.metadata()).autoOrient;
  const blur = await image.rotate().resize(8).webp({ quality: 70 }).toBuffer();
  const src = "/" + path.relative(path.resolve("public"), this.resourcePath).split(path.sep).join("/");
  return `export default ${JSON.stringify({ src, width, height, blurDataURL: `data:image/webp;base64,${blur.toString("base64")}` })}`;
}
