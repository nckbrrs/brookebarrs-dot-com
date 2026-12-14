import type { Metadata } from "next";
import { FitImage } from "@/components/fit-image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/oil-honey/hero.jpg";
import wide from "../../../../public/images/design/oil-honey/wide.jpg";
import greenery from "../../../../public/images/design/oil-honey/greenery.jpg";
import website from "../../../../public/images/design/oil-honey/website.jpg";
import logo from "../../../../public/images/design/oil-honey/logo.jpg";
import logo2 from "../../../../public/images/design/oil-honey/logo-2.jpg";
import colors from "../../../../public/images/design/oil-honey/colors.png";

export const metadata: Metadata = { title: `${getProject("oil-honey").project.title} — Brooke Barrs` };

export default function OilHoney() {
  return (
    <>
      <ProjectHero
        label="BRANDING"
        title="Oil & Honey Photography"
        image={hero}
        position="52.1312% 32.002%"
        overlay={0.25}
        rows="[--rows-md:5] [--rows:6]"
        titleArea="[grid-area:3/2/7/10] md:[grid-area:2/5/5/23]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:6] [--rows:17]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <p className="reveal [grid-area:2/2/9/10] md:[grid-area:2/2/5/18]">
            Before moving to Brooklyn, I decided to launch a new brand for my photography work in the Carolinas. I wanted to convey warmth and
            invitation through the branding, which felt true to my photography style. While this brand was short-lived, the work that I put into its
            style and design is some of the work I am most proud of.
          </p>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:9/2/10/10] md:[grid-area:5/2/6/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:10/2/12/6] md:[grid-area:6/2/7/5]"],
            ["Squarespace", "[grid-area:10/6/12/10] md:[grid-area:6/5/7/8]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:13/2/14/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:14/2/18/10] md:[grid-area:2/21/6/26]">
            <p className="reveal">Branding</p>
            <p className="reveal mt-4">Website Design</p>
            <p className="reveal mt-4">Photography</p>
          </div>
        </div>
      </section>

      {/* This page's photos have 5px corners, not the 8px of the other projects. */}
      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:29] [--rows:19]">
          <FitImage src={wide} alt="Oil & Honey Photography logo over a wedding photo" sizes="(max-width: 767px) 88vw, 82vw" imgClassName="rounded-[5px]" className="reveal [grid-area:1/2/5/10] md:[grid-area:1/2/13/26]" />
          <FitImage src={greenery} alt="Oil & Honey line drawing of an olive branch" sizes="(max-width: 767px) 43vw, 20vw" imgClassName="rounded-[5px]" className="reveal [grid-area:5/2/11/6] md:[grid-area:14/2/23/8]" />
          <a href="/images/design/oil-honey/website.pdf" target="_blank" className="reveal [grid-area:11/2/19/10] md:[grid-area:13/11/29/26]">
            <FitImage src={website} alt="Oil & Honey Photography website on a laptop" sizes="(max-width: 767px) 88vw, 51vw" className="size-full" />
          </a>
          {/* The two logos are cropped to circles, as on the old site. */}
          <FitImage src={logo} alt="Oil & Honey Photography wordmark" sizes="(max-width: 767px) 25vw, 15vw" imgClassName="rounded-full" className="reveal [grid-area:5/6/8/9] md:[grid-area:21/6/27/11]" />
          <FitImage src={logo2} alt="Oil & Honey Photography round badge" sizes="(max-width: 767px) 25vw, 12vw" imgClassName="rounded-full" className="reveal [grid-area:8/6/11/9] md:[grid-area:13/23/18/27]" />
          <FitImage src={colors} alt="Oil & Honey color palette" sizes="(max-width: 767px) 9vw, 5vw" className="reveal [grid-area:5/9/11/10] md:[grid-area:13/8/21/11]" />
        </div>
      </section>

      <ProjectPager slug="oil-honey" />
    </>
  );
}
