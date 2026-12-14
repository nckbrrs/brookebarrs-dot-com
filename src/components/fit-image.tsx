import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

// Squarespace's image block set to "fit": the image keeps its shape and is as big as fits its grid
// area, so rounded corners (imgClassName) follow the picture, not the area. It sits centered;
// pass items-start / items-end in className where the old layout pinned it to the top or bottom.
export function FitImage({
  src,
  alt,
  sizes,
  className,
  imgClassName,
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div className={cn("flex items-center justify-center [container-type:size]", className)}>
      <Image
        src={src}
        alt={alt}
        sizes={sizes}
        placeholder={src.blurDataURL ? "blur" : "empty"}
        style={{ width: `min(100cqw, 100cqh * ${src.width / src.height})` }}
        className={cn("h-auto", imgClassName)}
      />
    </div>
  );
}
