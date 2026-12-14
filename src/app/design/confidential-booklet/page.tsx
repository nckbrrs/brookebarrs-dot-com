import type { Metadata } from "next";
import Image from "next/image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/confidential-booklet/hero.jpg";
import cover from "../../../../public/images/design/confidential-booklet/booklet-cover.jpg";

export const metadata: Metadata = { title: `${getProject("confidential-booklet").project.title} — Brooke Barrs` };

const booklet = "/images/design/confidential-booklet/narrative-booklet.pdf";

export default function ConfidentialBooklet() {
  return (
    <>
      <ProjectHero
        label="SPEC BRAND NARRATIVE"
        title="Confidential Client"
        image={hero}
        position="50% 50%"
        overlay={0.39}
        rows="[--rows-md:5] [--rows:6]"
        titleArea="[grid-area:3/2/7/10] md:[grid-area:2/5/5/23]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:9] [--rows:26]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <p className="reveal [grid-area:2/2/17/10] md:[grid-area:2/2/8/18]">
            A confidential client approached us to develop a narrative to help them communicate upcoming changes. The brief was to expand beyond
            their brand with a storytelling approach to their historic success and how they would grow through changes ahead, with compelling
            hand-drawn details. The client ultimately scaled back the approach and pulled the design closer to their brand, but our design choices
            still shaped much of the final narrative deck. Not every project comes to fruition or makes it into production, but it’s always a win
            when the client takes on your creative vision as their own.
          </p>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:16/2/17/10] md:[grid-area:8/2/9/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:17/2/19/6] md:[grid-area:9/2/10/5]"],
            ["InDesign", "[grid-area:17/6/19/10] md:[grid-area:9/5/10/8]"],
            ["Photoshop", "[grid-area:19/4/21/8] md:[grid-area:9/8/10/11]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:22/2/23/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:23/2/27/10] md:[grid-area:2/21/5/26]">
            <p className="reveal">Graphic Design</p>
            <p className="reveal mt-4">Print Collateral</p>
            <p className="reveal mt-4">Storytelling</p>
          </div>
        </div>
      </section>

      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:21] [--rows:8]">
          <a href={booklet} target="_blank" className="reveal relative [grid-area:1/2/7/10] md:[grid-area:1/2/20/26]">
            <Image src={cover} alt="Booklet cover: Protecting What Matters, Building What’s Next" fill sizes="(max-width: 767px) 88vw, 82vw" className="rounded-lg object-cover" />
          </a>
          {/* Fills its area, but never under 48px tall (which, on tablets, stretches its rows). */}
          <a
            href={booklet}
            target="_blank"
            className="fluid-[1.2] petal-button z-1 flex min-h-12 items-center justify-center bg-coral text-white [--petal-border:var(--color-coral)] [grid-area:7/3/9/9] md:[grid-area:17/19/19/25]"
          >
            View Full Booklet
          </a>
        </div>
      </section>

      <ProjectPager slug="confidential-booklet" />
    </>
  );
}
