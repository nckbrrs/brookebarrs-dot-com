import type { Metadata } from "next";
import Image from "next/image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/spire-conference/hero.jpg";
import photo1 from "../../../../public/images/design/spire-conference/photo-1.jpg";
import photo2 from "../../../../public/images/design/spire-conference/photo-2.jpg";

export const metadata: Metadata = { title: `${getProject("spire-conference").project.title} — Brooke Barrs` };

const photos = [
  { image: hero, alt: "CDF Capital wall wrap in the Spire Conference lobby", sizes: "(max-width: 767px) 88vw, 38vw", area: "[grid-area:1/2/7/10] md:[grid-area:1/2/10/13]" },
  { image: photo1, alt: "Lounge seating in the CDF Capital space", sizes: "(max-width: 767px) 88vw, 17vw", area: "[grid-area:7/2/16/10] md:[grid-area:1/13/10/18]" },
  { image: photo2, alt: "Welcome to Spire tower display", sizes: "(max-width: 767px) 88vw, 27vw", area: "[grid-area:16/2/26/10] md:[grid-area:1/18/10/26]" },
];

export default function SpireConference() {
  return (
    <>
      <ProjectHero
        label="EVENT DESIGN"
        title="Spire Conference for CDF Capital"
        image={hero}
        position="50% 50%"
        overlay={0.25}
        rows="[--rows-md:4] [--rows:6]"
        titleArea="[grid-area:3/2/7/10] md:[grid-area:2/2/5/26]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:8] [--rows:20]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <p className="reveal [grid-area:2/2/10/10] md:[grid-area:2/2/6/18]">
            For three years, I was tasked with creating welcoming environments for church leaders and potential investors to connect with the CDF
            Capital team. From experiential design with massive wall wraps and large displays to interior design and motion graphics, every element of
            our space at Spire was designed to tell the story of CDF Capital’s history and present work helping churches grow.
          </p>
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
          <div className="[grid-area:17/2/21/10] md:[grid-area:2/21/6/26]">
            <p className="reveal">Experiential Design</p>
            <p className="reveal mt-4">Interior Design</p>
            <p className="reveal mt-4">Motion Graphics</p>
          </div>
        </div>
      </section>

      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:11] [--rows:25]">
          {photos.map(({ image, alt, sizes, area }) => (
            <div key={alt} className={`reveal relative ${area}`}>
              <Image src={image} alt={alt} fill sizes={sizes} className="rounded-[5px] object-cover" />
            </div>
          ))}
        </div>
      </section>

      <ProjectPager slug="spire-conference" />
    </>
  );
}
