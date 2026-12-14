import type { Metadata } from "next";
import Image from "next/image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/xps/hero.jpg";
import options from "../../../../public/images/design/xps/options.jpg";
import event1 from "../../../../public/images/design/xps/event-1.jpg";
import event2 from "../../../../public/images/design/xps/event-2.jpg";
import booklet from "../../../../public/images/design/xps/booklet.jpg";

export const metadata: Metadata = { title: `${getProject("xps").project.title} — Brooke Barrs` };

const photos = [
  { image: options, alt: "XP Summit websites on three laptops", sizes: "(max-width: 767px) 88vw, 82vw", area: "[grid-area:1/2/4/10] md:[grid-area:1/2/12/26]" },
  { image: event1, alt: "XP Summit registration table", sizes: "(max-width: 767px) 88vw, 31vw", area: "[grid-area:4/2/10/10] md:[grid-area:12/2/22/11]" },
  { image: event2, alt: "XP Summit gift bags", sizes: "(max-width: 767px) 88vw, 17vw", area: "[grid-area:10/2/19/10] md:[grid-area:22/21/31/26]", position: "object-[66.008%_77.6049%]" },
  { image: hero, alt: "XP Summit main stage", sizes: "(max-width: 767px) 88vw, 51vw", area: "[grid-area:19/2/25/10] md:[grid-area:12/11/22/26]" },
  { image: booklet, alt: "XP Summit booklets", sizes: "(max-width: 767px) 88vw, 65vw", area: "[grid-area:25/2/31/10] md:[grid-area:22/2/31/21]" },
];

export default function Xps() {
  return (
    <>
      <ProjectHero
        label="EVENT BRANDING & DESIGN"
        title="XP Summit"
        image={hero}
        position="50% 50%"
        overlay={0.25}
        rows="[--rows-md:5] [--rows:4]"
        titleArea="[grid-area:3/2/5/10] md:[grid-area:2/5/5/23]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:7] [--rows:19]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <p className="reveal [grid-area:2/2/9/10] md:[grid-area:2/2/5/18]">
            Event brand design for CDF Capital&apos;s XP Summit, an annual conference for Executive Pastors hosted by CDF Capital for the last 6 years. I
            was responsible for maintaining visual consistency year over year while refreshing the brand for each new theme and cohort — including
            signage, print collateral, and digital assets.
          </p>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:9/2/10/10] md:[grid-area:6/2/7/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:10/2/12/6] md:[grid-area:7/2/8/5]"],
            ["InDesign", "[grid-area:10/6/12/10] md:[grid-area:7/5/8/8]"],
            ["Photoshop", "[grid-area:12/4/14/8] md:[grid-area:7/8/8/11]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:15/2/16/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:16/2/20/10] md:[grid-area:2/21/6/26]">
            <p className="reveal">Branding</p>
            <p className="reveal mt-4">Printed Collateral</p>
            <p className="reveal mt-4">Website Design</p>
          </div>
        </div>
      </section>

      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:31] [--rows:31]">
          {photos.map(({ image, alt, sizes, area, position }) => (
            <div key={alt} className={`reveal relative ${area}`}>
              <Image src={image} alt={alt} fill sizes={sizes} className={`rounded-[5px] object-cover ${position ?? ""}`} />
            </div>
          ))}
        </div>
      </section>

      <ProjectPager slug="xps" />
    </>
  );
}
