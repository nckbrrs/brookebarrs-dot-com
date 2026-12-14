import type { Metadata } from "next";
import Image from "next/image";
import { FitImage } from "@/components/fit-image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/wedding-stationery/hero.jpg";
import invite from "../../../../public/images/design/wedding-stationery/invite.jpg";
import rsvp from "../../../../public/images/design/wedding-stationery/rsvp.jpg";
import leaves from "../../../../public/images/design/wedding-stationery/leaves.png";
import photo1 from "../../../../public/images/design/wedding-stationery/photo-1.jpg";
import weDo from "../../../../public/images/design/wedding-stationery/we-do.png";
import photo2 from "../../../../public/images/design/wedding-stationery/photo-2.jpg";
import website from "../../../../public/images/design/wedding-stationery/website.png";

export const metadata: Metadata = { title: `${getProject("wedding-stationery").project.title} — Brooke Barrs` };

export default function WeddingStationery() {
  return (
    <>
      <ProjectHero
        label="WEDDING SUITE DESIGN"
        title="Brooke & Nick"
        image={hero}
        position="50% 33.8222%"
        overlay={0.25}
        rows="[--rows-md:5] [--rows:4]"
        titleArea="[grid-area:3/2/5/10] md:[grid-area:2/5/5/23]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:9] [--rows:22]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <div className="[grid-area:2/2/12/10] md:[grid-area:2/2/7/18]">
            <p className="reveal">
              Getting to design every detail for my own wedding was a dream. Trying to blend my husband’s personality, style, and taste with my own to
              create a cohesive look through our wedding stationery and signage was so fun.
            </p>
            <p className="reveal mt-4">
              Additionally, marrying a developer meant he wanted to build our wedding website from scratch. I designed the pages, and he built the site
              along with our database for RSVPs. Working together to build our site was a fun project to add to our already long to-do list.
            </p>
          </div>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:12/2/13/10] md:[grid-area:8/2/9/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:13/2/15/6] md:[grid-area:9/2/10/5]"],
            ["InDesign", "[grid-area:13/6/15/10] md:[grid-area:9/5/10/8]"],
            ["Figma", "[grid-area:15/4/17/8] md:[grid-area:9/8/10/11]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:18/2/19/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:19/2/23/10] md:[grid-area:2/21/6/26]">
            <p className="reveal">Branding</p>
            <p className="reveal mt-4">Project Management</p>
            <p className="reveal mt-4">Website Design</p>
          </div>
        </div>
      </section>

      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:52] [--rows:33]">
          <div className="reveal relative [grid-area:1/2/7/10] md:[grid-area:1/2/13/19]">
            <Image src={hero} alt="Wedding invitation suite laid out with sneakers" fill sizes="(max-width: 767px) 88vw, 58vw" className="rounded-[5px] object-cover" />
          </div>
          <FitImage src={invite} alt="Wedding invitation" sizes="(max-width: 767px) 43vw, 17vw" imgClassName="rounded-[15px]" className="reveal [grid-area:7/2/15/6] md:[grid-area:1/21/11/26]" />
          <FitImage src={rsvp} alt="RSVP card" sizes="(max-width: 767px) 41vw, 10vw" imgClassName="rounded-[15px]" className="reveal [grid-area:7/6/15/10] md:[grid-area:7/19/13/22]" />
          {/* The sprig and the "we do" seal overlap the photos, as on the old page. */}
          <FitImage src={leaves} alt="" sizes="(max-width: 767px) 30vw, 9vw" className="reveal z-2 [grid-area:21/2/27/7] md:[grid-area:23/9/29/17]" />
          <div className="reveal relative [grid-area:15/2/22/6] md:[grid-area:14/2/30/11]">
            <Image src={photo1} alt="Signature cocktails sign" fill sizes="(max-width: 767px) 43vw, 31vw" className="rounded-[5px] object-cover" />
          </div>
          <FitImage src={weDo} alt="We do seal" sizes="(max-width: 767px) 43vw, 12vw" className="reveal z-1 [grid-area:16/5/22/9] md:[grid-area:14/8/19/13]" />
          <div className="reveal relative [grid-area:20/6/27/10] md:[grid-area:14/13/30/26]">
            <Image src={photo2} alt="Reception table set with florals and place cards" fill sizes="(max-width: 767px) 43vw, 45vw" className="rounded-[5px] object-cover" />
          </div>
          <a href="https://writteninthebarrs.vercel.app/" target="_blank" className="reveal [grid-area:27/2/34/10] md:[grid-area:31/2/53/26]">
            <FitImage src={website} alt="Our wedding website on a laptop" sizes="(max-width: 767px) 88vw, 82vw" className="size-full" />
          </a>
        </div>
      </section>

      <ProjectPager slug="wedding-stationery" />
    </>
  );
}
