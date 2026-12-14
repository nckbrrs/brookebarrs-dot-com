import type { Metadata } from "next";
import Image from "next/image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/podcasts/hero.jpg";
import covers from "../../../../public/images/design/podcasts/covers.jpg";
import promotion from "../../../../public/images/design/podcasts/promotion.jpg";

export const metadata: Metadata = { title: `${getProject("podcasts").project.title} — Brooke Barrs` };

export default function Podcasts() {
  return (
    <>
      <ProjectHero
        label="BRANDING & SOCIAL MEDIA"
        title="Podcasts for CDF Capital"
        image={hero}
        position="50% 50%"
        overlay={0.25}
        rows="[--rows-md:5] [--rows:6]"
        titleArea="[grid-area:3/2/7/10] md:[grid-area:2/5/5/23]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:6] [--rows:17]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <p className="reveal [grid-area:2/2/8/10] md:[grid-area:2/2/4/18]">
            Led research, branding, and launch design for two podcasts under CDF Capital, managing everything from concept and visual identity through
            production and distribution logistics. This required coordinating brand consistency across audio, visual, and platform touchpoints.
          </p>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:8/2/9/10] md:[grid-area:5/2/6/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:9/2/11/6] md:[grid-area:6/2/7/5]"],
            ["RSS Feeds", "[grid-area:9/6/11/10] md:[grid-area:6/5/7/8]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:12/2/13/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:13/2/18/10] md:[grid-area:2/21/7/26]">
            <p className="reveal">Branding</p>
            <p className="reveal mt-4">Project Management</p>
            <p className="reveal mt-4">Social Media Content</p>
            <p className="reveal mt-4">RSS Feed Management</p>
          </div>
        </div>
      </section>

      {/* This page's photos have 5px corners, not the 8px of the other projects. */}
      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:14] [--rows:20]">
          <div className="reveal relative [grid-area:1/2/10/10] md:[grid-area:1/3/15/15]">
            <Image src={covers} alt="Two podcast covers on phones" fill sizes="(max-width: 767px) 88vw, 41vw" className="rounded-[5px] object-cover" />
          </div>
          <div className="reveal relative [grid-area:10/2/21/10] md:[grid-area:1/15/15/25]">
            <Image src={promotion} alt="CDF Capital podcast promotion on Instagram" fill sizes="(max-width: 767px) 88vw, 34vw" className="rounded-[5px] object-cover" />
          </div>
        </div>
      </section>

      <ProjectPager slug="podcasts" />
    </>
  );
}
