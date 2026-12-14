import type { Metadata } from "next";
import { FitImage } from "@/components/fit-image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/the-cornerstone/hero.jpg";
import spread from "../../../../public/images/design/the-cornerstone/spread.jpg";

export const metadata: Metadata = { title: `${getProject("the-cornerstone").project.title} — Brooke Barrs` };

export default function TheCornerstone() {
  return (
    <>
      <ProjectHero
        label="PRINT PUBLICATION"
        title="The Cornerstone for CDF Capital"
        image={hero}
        position="50.3906% 31.4426%"
        overlay={0.25}
        rows="[--rows-md:4] [--rows:6]"
        titleArea="[grid-area:3/2/7/10] md:[grid-area:2/2/4/26]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:9] [--rows:23]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <p className="reveal [grid-area:2/2/11/10] md:[grid-area:2/2/7/18]">
            Art directed The Cornerstone, CDF Capital&apos;s quarterly investor publication, for three years — managing outside designers before taking
            over full design of the Spring 2021 issue myself. While most of the design for the Cornerstone relied heavily on our existing brand, we were
            allowed to break out of the constraints of the brand when it came to fonts, colors, and design elements for the center spread—this allowed
            us to take visual storytelling to the next level for our most important pieces.
          </p>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:12/2/13/10] md:[grid-area:8/2/9/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:13/2/15/6] md:[grid-area:9/2/10/5]"],
            ["InDesign", "[grid-area:13/6/15/10] md:[grid-area:9/5/10/8]"],
            ["Photoshop", "[grid-area:15/2/17/6] md:[grid-area:9/8/10/11]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:18/2/19/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:19/2/24/10] md:[grid-area:2/21/7/26]">
            <p className="reveal">Data Visualization</p>
            <p className="reveal mt-4">Graphic Design</p>
            <p className="reveal mt-4">Layout Design</p>
            <p className="reveal mt-4">Photography</p>
          </div>
        </div>
      </section>

      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:18] [--rows:8]">
          {/* The mockup's "See More" button is part of the picture; the whole picture opens the issue. */}
          <a href="/images/design/the-cornerstone/cornerstone.pdf" target="_blank" className="reveal [grid-area:1/2/8/10] md:[grid-area:1/3/18/25]">
            <FitImage src={spread} alt="The Cornerstone Spring 2021 issue, open spread and covers" sizes="(max-width: 767px) 88vw, 75vw" className="size-full" />
          </a>
        </div>
      </section>

      <ProjectPager slug="the-cornerstone" />
    </>
  );
}
