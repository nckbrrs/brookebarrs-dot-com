"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Photo } from "@/content/galleries";

const gutter = 20;

type Box = { x: number; y: number; width: number; height: number };

// Squarespace's "strips" gallery, packed the way its script packed it so each photo lands where it
// was: photos join a row at the target height until the row would run past the edge by more than a
// quarter of that height, then each row is scaled to fill the width. On wider screens a lone photo
// left at the end joins the row above. The rounding is Squarespace's too.
function pack(photos: Photo[], width: number, rowHeight: number) {
  const rows: { photos: Photo[]; width: number }[] = [{ photos: [], width: 0 }];
  for (const photo of photos) {
    const w = Math.round((photo.width / photo.height) * rowHeight);
    if (rows.at(-1)!.width + w > width + gutter + 0.25 * rowHeight) rows.push({ photos: [], width: 0 });
    rows.at(-1)!.photos.push(photo);
    rows.at(-1)!.width += w;
  }
  const last = rows.at(-1)!;
  const prev = rows.at(-2);
  if (width > 500 && prev && last.photos.length === 1 && prev.photos.length > 1) {
    prev.photos.push(last.photos[0]);
    prev.width += Math.round((last.photos[0].width / last.photos[0].height) * rowHeight);
    rows.pop();
  }

  const boxes: Box[] = [];
  let y = 0;
  for (const row of rows) {
    // A photo too wide for even the first row leaves that row empty; it still takes a gutter.
    const height = Math.round(((width - gutter * (row.photos.length - 1)) / row.width) * rowHeight);
    let x = 0;
    for (const photo of row.photos) {
      const w = (photo.width / photo.height) * height;
      boxes.push({ x, y, width: Math.round(w), height });
      x += w + gutter;
    }
    y += (row.photos.length ? height : 0) + gutter;
  }
  return { boxes, height: y - gutter };
}

// Packs once it knows its width (and again when that changes). Until then, and without JavaScript,
// the photos wrap in rows of roughly the right size.
export function GalleryStrips({ photos, rowHeight = 338 }: { photos: Photo[]; rowHeight?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number>();

  useLayoutEffect(() => {
    const list = ref.current!;
    const observer = new ResizeObserver(() => setWidth(list.clientWidth));
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  const layout = width === undefined ? undefined : pack(photos, width, rowHeight);

  return (
    <div ref={ref} className={layout ? "relative" : "flex flex-wrap gap-5"} style={{ height: layout?.height }}>
      {photos.map((photo, i) => {
        const box = layout?.boxes[i];
        const ratio = photo.width / photo.height;
        return (
          // Fades in without rising, as the old gallery did.
          <figure
            key={photo.src}
            className="reveal m-0 transform-none!"
            style={
              box
                ? { position: "absolute", translate: `${box.x}px ${box.y}px`, width: box.width, height: box.height }
                : { flex: `${ratio} 1 ${ratio * rowHeight}px`, aspectRatio: ratio }
            }
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes={`${box?.width ?? Math.round(ratio * rowHeight)}px`}
              className="size-full object-cover"
            />
          </figure>
        );
      })}
    </div>
  );
}
