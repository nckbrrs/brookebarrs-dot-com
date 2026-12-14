import { Fragment } from "react";
import Image from "next/image";
import { GalleryStrips } from "@/components/gallery-strips";
import type { Gallery } from "@/content/galleries";
import { blurPlaceholder } from "@/lib/blur-placeholder";
import { cn } from "@/lib/utils";

// /weddings, /couples-families and /event-photography: a hero, then each shoot's heading and its
// photos.
export async function PhotoGallery({ gallery }: { gallery: Gallery }) {
  const { hero } = gallery;
  const blurDataURL = await blurPlaceholder(hero.src);
  return (
    <>
      <section
        // The old header floated over this section, which counted it in its height and ran its photo
        // up behind it; ours takes its own space, so subtract it to keep that height and that crop.
        className="relative isolate flex min-h-[calc(66vh-var(--header-height))] items-center justify-center px-[6vw] py-[6.6vmax] text-bone md:px-[9vw]"
      >
        <div className="absolute inset-x-0 -top-(--header-height) bottom-0 -z-10">
          <Image src={hero.src} alt="" fill preload sizes="100vw" placeholder="blur" blurDataURL={blurDataURL} className="object-cover" style={{ objectPosition: hero.position }} />
          <div className="absolute inset-0 bg-periwinkle opacity-15" />
        </div>
        <h2 className="heading-[3.3] fluid-[3.3] text-center">{gallery.heading}</h2>
      </section>

      {gallery.shoots.map((shoot) => (
        <Fragment key={shoot.title}>
          <section className="px-[6vw] py-[1vmax] text-center md:px-[9vw]">
            {shoot.spacer && <div className={cn("box-content hidden md:block", shoot.spacer)} />}
            <div className={cn("py-[17px]", !shoot.spacer && "md:py-0")}>
              <h3 className="reveal heading-[2.3] fluid-[2.3] mb-8 text-coral">
                <strong className="font-bold">
                  <em>{shoot.title}</em>
                </strong>
              </h3>
              <p className="reveal fluid-[0.9] leading-[1.5em]">{shoot.details}</p>
            </div>
          </section>
          <section className="p-[6vw] md:p-[9vw]">
            <GalleryStrips photos={shoot.photos} rowHeight={shoot.rowHeight} />
          </section>
        </Fragment>
      ))}
    </>
  );
}
