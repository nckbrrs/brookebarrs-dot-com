// Where next/image finds each photo: the copies scripts/resize-photos.mjs makes before a build. In dev
// it's the original, so a new photo shows up without running the script.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  // Anything else has no resized copies, so fail the build rather than ship a photo that won't load.
  if (!/^\/images\/.+\.(jpe?g|png)$/i.test(src)) throw new Error(`Not a JPG or PNG in public/images: ${src}`);
  return process.env.NODE_ENV === "development" ? `${src}?w=${width}` : `/resized${src}-${width}.webp`;
}
