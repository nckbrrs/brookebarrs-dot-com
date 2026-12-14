import type { Metadata } from "next";
import Image from "next/image";
import { FitImage } from "@/components/fit-image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { TextLink } from "@/components/text-link";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/wild-petals/hero.jpg";
import header from "../../../../public/images/design/wild-petals/header.jpg";
import pattern from "../../../../public/images/design/wild-petals/pattern.jpg";
import logos from "../../../../public/images/design/wild-petals/logos.png";
import colors from "../../../../public/images/design/wild-petals/colors.png";
import ad1 from "../../../../public/images/design/wild-petals/ad-1.jpg";
import ad2 from "../../../../public/images/design/wild-petals/ad-2.jpg";
import ad3 from "../../../../public/images/design/wild-petals/ad-3.jpg";
import ad4 from "../../../../public/images/design/wild-petals/ad-4.jpg";
import box from "../../../../public/images/design/wild-petals/box.jpg";
import website from "../../../../public/images/design/wild-petals/website.png";
import fonts from "../../../../public/images/design/wild-petals/fonts.jpg";
import everyday1 from "../../../../public/images/design/wild-petals/everyday-1.jpg";
import everyday2 from "../../../../public/images/design/wild-petals/everyday-2.jpg";
import everyday3 from "../../../../public/images/design/wild-petals/everyday-3.jpg";

export const metadata: Metadata = { title: `${getProject("wild-petals").project.title} — Brooke Barrs` };

export default function WildPetals() {
  return (
    <>
      <ProjectHero
        label="BRAND IDENTITY CONCEPT"
        title="Wild Petals"
        image={hero}
        position="62.8064% 30.4019%"
        overlay={0.25}
        rows="[--rows-md:5] [--rows:6]"
        titleArea="[grid-area:3/2/7/10] md:[grid-area:2/5/5/23]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:8] [--rows:22]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <div className="[grid-area:2/2/12/10] md:[grid-area:2/2/7/18]">
            <p className="reveal">
              A creative brief for a London-based, family-run florist in need of a brand refresh. I developed a primary and secondary logo, packaging
              system, and full website concept, aimed at giving a legacy business a fresher, more contemporary feel without losing its family roots.
            </p>
            <p className="reveal fluid-[0.9] mt-4 leading-[1.5em] italic">Concept project — not produced for an actual client.</p>
            <p className="reveal fluid-[0.9] mt-4 leading-[1.5em] italic">
              Creative brief by <TextLink href="https://www.instagram.com/thebriefassociation/">@thebriefassociation</TextLink> &amp;{" "}
              <TextLink href="https://www.instagram.com/themondayagency/">@themondayagency</TextLink>
            </p>
          </div>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:12/2/13/10] md:[grid-area:7/2/8/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:13/2/15/6] md:[grid-area:8/2/9/5]"],
            ["InDesign", "[grid-area:13/6/15/10] md:[grid-area:8/5/9/8]"],
            ["Figma", "[grid-area:15/4/17/8] md:[grid-area:8/8/9/11]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:18/2/19/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:19/2/23/10] md:[grid-area:2/21/6/26]">
            <p className="reveal">Branding</p>
            <p className="reveal mt-4">Website Design</p>
            <p className="reveal mt-4">Packaging Design</p>
          </div>
        </div>
      </section>

      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:79] [--rows:136]">
          <FitImage src={header} alt="Wild Petals logo over orange ranunculus" sizes="(max-width: 767px) 88vw, 68vw" imgClassName="rounded-lg" className="reveal [grid-area:1/2/7/10] md:[grid-area:1/4/17/24]" />
          <div className="reveal relative [grid-area:7/2/11/10] md:[grid-area:18/4/24/16]">
            <Image src={pattern} alt="Wild Petals floral pattern" fill sizes="(max-width: 767px) 88vw, 41vw" className="rounded-lg object-cover" />
          </div>
          <FitImage src={logos} alt="Wild Petals primary and secondary logos" sizes="(max-width: 767px) 65vw, 34vw" className="reveal [grid-area:11/2/18/8] md:[grid-area:24/4/35/14]" />
          <FitImage src={colors} alt="Wild Petals color palette" sizes="(max-width: 767px) 20vw, 6vw" className="reveal [grid-area:11/8/18/10] md:[grid-area:24/14/35/16]" />
          <FitImage src={ad3} alt="Wild Petals ad" sizes="(max-width: 767px) 88vw, 20vw" imgClassName="rounded-lg" className="reveal [grid-area:18/2/30/10] md:items-start md:[grid-area:36/4/48/10]" />
          <FitImage src={ad2} alt="Wild Petals ad" sizes="(max-width: 767px) 88vw, 20vw" imgClassName="rounded-lg" className="reveal [grid-area:30/2/42/10] md:items-end md:[grid-area:48/4/60/10]" />
          <FitImage src={ad4} alt="Wild Petals ad" sizes="(max-width: 767px) 88vw, 20vw" imgClassName="rounded-lg" className="reveal [grid-area:42/2/54/10] md:items-end md:[grid-area:48/10/60/16]" />
          <FitImage src={ad1} alt="Wild Petals ad" sizes="(max-width: 767px) 88vw, 20vw" imgClassName="rounded-lg" className="reveal [grid-area:54/2/66/10] md:items-start md:[grid-area:36/10/48/16]" />
          <FitImage src={box} alt="Wild Petals flower box" sizes="(max-width: 767px) 88vw, 27vw" imgClassName="rounded-lg" className="reveal [grid-area:66/2/75/10] md:items-start md:[grid-area:49/16/60/24]" />
          <FitImage src={website} alt="Wild Petals website on a phone" sizes="(max-width: 767px) 88vw, 27vw" className="reveal [grid-area:75/2/101/10] md:items-start md:[grid-area:18/16/48/24]" />
          <FitImage src={fonts} alt="Wild Petals typefaces" sizes="(max-width: 767px) 88vw, 68vw" imgClassName="rounded-lg" className="reveal [grid-area:101/2/104/10] md:[grid-area:60/4/66/24]" />
          <FitImage src={everyday3} alt="Elegant everyday poster" sizes="(max-width: 767px) 88vw, 20vw" imgClassName="rounded-lg" className="reveal [grid-area:104/2/115/10] md:[grid-area:66/11/78/17]" />
          <FitImage src={everyday2} alt="Elegant everyday poster" sizes="(max-width: 767px) 88vw, 20vw" imgClassName="rounded-lg" className="reveal [grid-area:115/2/126/10] md:[grid-area:66/4/78/10]" />
          <FitImage src={everyday1} alt="Elegant everyday poster" sizes="(max-width: 767px) 88vw, 20vw" imgClassName="rounded-lg" className="reveal [grid-area:126/2/137/10] md:[grid-area:66/18/78/24]" />
        </div>
      </section>

      <ProjectPager slug="wild-petals" />
    </>
  );
}
