import Image, { type StaticImageData } from "next/image";
import { WaveDivider } from "@/components/wave-divider";
import { cn } from "@/lib/utils";

// The top of every design project page: a photo under a navy tint, the kind of work in small caps,
// the title, and a wave into the page. Only the grid differs between projects (long titles wrap
// onto more rows), so rows and titleArea are copied from each Squarespace page.
export function ProjectHero({
  label,
  title,
  image,
  position,
  overlay,
  rows,
  titleArea,
  className,
}: {
  label: string;
  title: string;
  image: StaticImageData;
  /** object-position, from the old page's focal point */
  position: string;
  /** opacity of the navy tint, 0 to 1 */
  overlay: number;
  /** e.g. "[--rows-md:5] [--rows:4]" */
  rows: string;
  /** e.g. "[grid-area:3/2/5/10] md:[grid-area:2/5/5/23]" */
  titleArea: string;
  /** for the rare page that needs more, e.g. navy type over a pale photo */
  className?: string;
}) {
  return (
    <section className="relative bg-navy pt-[3.3vmax] pb-[calc(3.3vmax+6vw)] text-bone">
      {/* The photo runs up behind the header, as on the old site, so it crops the same. */}
      <div className="absolute inset-x-0 bottom-0 -top-(--header-height)">
        <Image src={image} alt="" fill preload sizes="100vw" placeholder="blur" className="object-cover" style={{ objectPosition: position }} />
        {overlay > 0 && <div className="absolute inset-0 bg-navy" style={{ opacity: overlay }} />}
      </div>
      <div className={cn("fluid-grid", rows, className)}>
        <p className="reveal fluid-[0.9] z-3 text-center leading-[1.5em] font-bold [grid-area:1/2/3/10] md:[grid-area:1/9/2/19]">{label}</p>
        {/* pre-wrap like the old site, where some titles end in a space that nudges them off center. */}
        <h1 className={cn("reveal heading-[4.3] fluid-[4.3] text-center whitespace-pre-wrap", titleArea)}>{title}</h1>
      </div>
      <WaveDivider className="text-bone" />
    </section>
  );
}
