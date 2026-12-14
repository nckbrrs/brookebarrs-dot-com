import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WaveDivider } from "@/components/wave-divider";
import { projects } from "@/content/design";

export const metadata: Metadata = { title: "Design — Brooke Barrs" };

export default function Design() {
  return (
    <>
      <section className="relative bg-periwinkle pt-[3.3vmax] pb-[calc(3.3vmax+6vw)] text-bone">
        <div className="fluid-grid [--rows-md:9] [--rows:4]">
          <div className="text-center [grid-area:1/2/5/10] md:[grid-area:2/6/10/22]">
            <h1 className="reveal heading-[4.3] fluid-[4.3]">
              {/* The old site's hand-drawn teal underline, drawn to the word's size. */}
              <span className="relative">
                Design.
                <svg
                  viewBox="0 0 265 96"
                  aria-hidden
                  className="pointer-events-none absolute top-0 left-1/2 h-[1.3146em] w-[3.629em] -translate-x-1/2 overflow-visible"
                >
                  <path
                    d="M0,95.04 c33.125,-2.64 66.25,-8.16 132.5,-10.56 c66.25,-2.4 100.7,0 132.5,0.96 c6.36,0.192 -5.035,2.736 -5.3,2.88"
                    fill="none"
                    stroke="var(--color-teal)"
                    strokeWidth={7.3}
                    strokeLinecap="square"
                    strokeLinejoin="bevel"
                  />
                </svg>
              </span>
            </h1>
            <p className="reveal fluid-[1.3] mt-8 leading-[1.5em] font-bold italic">Creative problem-solving and brand development</p>
            <p className="reveal mt-4">
              For eight years, I’ve designed brands, campaigns, and event experiences that help companies communicate clearly and creatively. Below
              you&apos;ll find a mix of client work and concept projects from the last several years — spanning identity systems, print collateral, and
              digital design.
            </p>
          </div>
        </div>
        <WaveDivider className="text-bone" />
      </section>

      {/* Squarespace's "portfolio grid overlay": on hover the photo eases up and in, and a navy veil
          brings in the title. */}
      <section className="grid gap-[30px] px-[6vw] py-[3.3vw] md:grid-cols-3 md:px-[9vw]">
        {projects.map(({ slug, title, thumbnail }) => (
          <Link key={slug} href={`/design/${slug}`} className="group reveal relative block aspect-square overflow-hidden">
            <Image
              src={thumbnail.src}
              alt={thumbnail.alt}
              fill
              sizes="(max-width: 767px) 100vw, 30vw"
              className="object-cover transition-transform duration-650 ease-flex group-hover:[transform:scale(1.05)_translateY(-2.5%)]"
              style={{ objectPosition: thumbnail.position }}
            />
            <div className="absolute inset-0 bg-navy opacity-0 transition-opacity duration-200 ease-[ease] group-hover:opacity-91 group-focus-visible:opacity-91" />
            <div className="absolute inset-0 flex flex-col justify-center p-[7%] text-center text-bone opacity-0 group-hover:opacity-100 group-hover:transition-opacity group-hover:duration-650 group-hover:ease-flex group-focus-visible:opacity-100">
              <h2 className="fluid-[2.3] font-heading leading-[1.4em] font-semibold group-hover:-translate-y-[10%] group-hover:transition-transform group-hover:duration-650 group-hover:ease-flex">
                {title}
              </h2>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
