import type { Metadata } from "next";
import { FitImage } from "@/components/fit-image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { TextLink } from "@/components/text-link";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/akel-nikki/hero.jpg";
import mailer1 from "../../../../public/images/design/akel-nikki/mailer-1.jpg";
import mailer2 from "../../../../public/images/design/akel-nikki/mailer-2.jpg";
import palmCard1 from "../../../../public/images/design/akel-nikki/palm-card-1.jpg";
import palmCard2 from "../../../../public/images/design/akel-nikki/palm-card-2.jpg";
import poster from "../../../../public/images/design/akel-nikki/poster.jpg";

export const metadata: Metadata = { title: `${getProject("akel-nikki").project.title} — Brooke Barrs` };

export default function AkelNikki() {
  return (
    <>
      <ProjectHero
        label="PRINTED COLLATERAL"
        title="Akel & Nikki "
        image={hero}
        position="49.5521% 27.2017%"
        overlay={0.25}
        rows="[--rows-md:5] [--rows:4]"
        titleArea="[grid-area:3/2/5/10] md:[grid-area:2/5/5/23]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:7] [--rows:17]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <p className="reveal [grid-area:2/2/14/10] md:[grid-area:2/2/6/18]">
            Printed collateral for <TextLink href="https://www.akelwilliams.com/">Akel Williams</TextLink> and{" "}
            <TextLink href="https://www.evansforbrooklyn.com/">Nakisha &apos;Nikki&apos; Evans&apos;</TextLink> campaign for District Leader in the NY
            Democratic State Committee. Working with <TextLink href="https://www.newkingsdemocrats.com/">New Kings Democrats</TextLink>, I designed a
            cohesive visual system — palm cards, a poster, and a mailer — turned around in three weeks to support final canvassing efforts. Akel and
            Nikki won their seats on June 23, 2026.
          </p>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:10/2/11/10] md:[grid-area:6/2/7/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:11/2/13/6] md:[grid-area:7/2/8/5]"],
            ["InDesign", "[grid-area:11/6/13/10] md:[grid-area:7/5/8/8]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:14/2/15/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:15/2/18/10] md:[grid-area:2/21/5/26]">
            <p className="reveal">Graphic Design</p>
            <p className="reveal mt-4">Print Collateral</p>
          </div>
        </div>
      </section>

      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:51] [--rows:69]">
          <p className="reveal text-center font-bold [grid-area:1/2/2/10] md:[grid-area:2/3/3/12]">Printed Mailer</p>
          <FitImage src={mailer1} alt="Campaign mailer, front" sizes="(max-width: 767px) 88vw, 30vw" className="reveal [grid-area:2/2/11/10] md:[grid-area:3/3/12/12]" />
          <FitImage src={mailer2} alt="Campaign mailer, back" sizes="(max-width: 767px) 88vw, 30vw" className="reveal [grid-area:11/2/20/10] md:[grid-area:12/3/21/12]" />
          <p className="reveal text-center font-bold [grid-area:20/2/21/10] md:[grid-area:2/13/3/25]">Printed Cards for Canvassing</p>
          <FitImage src={palmCard1} alt="Palm card, front" sizes="(max-width: 767px) 63vw, 20vw" className="reveal [grid-area:21/2/37/10] md:[grid-area:3/13/21/19]" />
          <FitImage src={palmCard2} alt="Palm card, back" sizes="(max-width: 767px) 63vw, 20vw" className="reveal [grid-area:37/2/53/10] md:[grid-area:3/19/21/25]" />
          <p className="reveal text-center font-bold [grid-area:53/2/54/10] md:[grid-area:22/7/23/21]">Printed Poster</p>
          <FitImage src={poster} alt="Campaign poster" sizes="(max-width: 767px) 88vw, 47vw" className="reveal [grid-area:54/2/69/10] md:[grid-area:23/7/51/21]" />
        </div>
      </section>

      <ProjectPager slug="akel-nikki" />
    </>
  );
}
