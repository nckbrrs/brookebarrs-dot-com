import type { Metadata } from "next";
import Image from "next/image";
import { FitImage } from "@/components/fit-image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { TextLink } from "@/components/text-link";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/serenity-fest/hero.jpg";
import header from "../../../../public/images/design/serenity-fest/header.jpg";
import posters from "../../../../public/images/design/serenity-fest/posters.jpg";

export const metadata: Metadata = { title: `${getProject("serenity-fest").project.title} — Brooke Barrs` };

export default function SerenityFest() {
  return (
    <>
      <ProjectHero
        label="BRAND IDENTITY CONCEPT"
        title="Serenity Fest"
        image={hero}
        position="43.6974% 61.6039%"
        overlay={0.25}
        rows="[--rows-md:5] [--rows:4]"
        titleArea="[grid-area:3/2/5/10] md:[grid-area:2/5/5/23]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:8] [--rows:19]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <div className="[grid-area:2/2/10/10] md:[grid-area:2/2/7/18]">
            <p className="reveal">
              A creative brief for a music and food festival brand. I expanded the original scope to design a full event system — posters, wristbands,
              tickets, t-shirts, and banners — to show how a single brand identity could scale across every touchpoint of a live event.
            </p>
            <p className="reveal fluid-[0.9] mt-4 leading-[1.5em]">Concept project — not produced for an actual client.</p>
            <p className="reveal fluid-[0.9] mt-4 leading-[1.5em] italic">
              Creative brief by <TextLink href="https://www.instagram.com/briefclub/">@briefclub</TextLink>
            </p>
          </div>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:10/2/11/10] md:[grid-area:7/2/8/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:11/2/13/6] md:[grid-area:8/2/9/5]"],
            ["InDesign", "[grid-area:11/6/13/10] md:[grid-area:8/5/9/8]"],
            ["Photoshop", "[grid-area:13/4/15/8] md:[grid-area:8/8/9/11]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:16/2/17/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:17/2/20/10] md:[grid-area:2/21/5/26]">
            <p className="reveal">Branding</p>
            <p className="reveal mt-4">Printed Collateral</p>
          </div>
        </div>
      </section>

      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:142] [--rows:60]">
          <div className="reveal relative [grid-area:1/2/7/10] md:[grid-area:1/4/17/24]">
            <Image src={header} alt="Serenity Fest logo over a pattern of colored circles" fill sizes="(max-width: 767px) 88vw, 68vw" className="rounded-lg object-cover" />
          </div>
          <FitImage
            src={posters}
            alt="Serenity Fest wristbands, ticket, posters, street banner and t-shirts"
            sizes="(max-width: 767px) 88vw, 63vw"
            className="reveal [grid-area:7/2/61/10] md:[grid-area:17/4/142/24]"
          />
        </div>
      </section>

      <ProjectPager slug="serenity-fest" />
    </>
  );
}
