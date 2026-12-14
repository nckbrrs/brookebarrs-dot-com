import type { Metadata } from "next";
import { FitImage } from "@/components/fit-image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { TextLink } from "@/components/text-link";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/curogram/hero.jpg";
import header from "../../../../public/images/design/curogram/header.jpg";
import brochure from "../../../../public/images/design/curogram/brochure.jpg";
import flyer from "../../../../public/images/design/curogram/flyer.jpg";
import logos from "../../../../public/images/design/curogram/logos.jpg";
import colors from "../../../../public/images/design/curogram/colors.jpg";
import typography from "../../../../public/images/design/curogram/typography.jpg";
import gem from "../../../../public/images/design/curogram/gem.jpg";
import personality from "../../../../public/images/design/curogram/personality.jpg";

export const metadata: Metadata = { title: `${getProject("curogram").project.title} — Brooke Barrs` };

// Fitted on desktop, but cropped to fill their areas on phones, as on the old site.
const coverOnPhones = "rounded-lg max-md:h-full! max-md:w-full! max-md:object-cover";

const guidelines = [
  { image: logos, alt: "Curogram logo guidelines", area: "[grid-area:1/2/8/10] md:[grid-area:1/4/16/24]" },
  { image: colors, alt: "Curogram color guidelines", area: "[grid-area:8/2/15/10] md:[grid-area:16/4/31/24]" },
  { image: typography, alt: "Curogram typography guidelines", area: "[grid-area:15/2/22/10] md:[grid-area:31/4/46/24]" },
  { image: gem, alt: "Curogram gem motif", area: "[grid-area:22/2/29/10] md:[grid-area:46/4/61/24]" },
  { image: personality, alt: "Curogram brand personality", area: "[grid-area:29/2/36/10] md:[grid-area:61/4/76/24]" },
];

export default function Curogram() {
  return (
    <>
      <ProjectHero
        label="BRAND IDENTITY CREATION"
        title="Curogram"
        image={hero}
        position="42.808% 56.8036%"
        overlay={0}
        rows="[--rows-md:5] [--rows:4]"
        titleArea="[grid-area:3/2/5/10] md:[grid-area:2/5/5/23]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:8] [--rows:19]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <div className="[grid-area:2/2/10/10] md:[grid-area:2/2/7/18]">
            <p className="reveal">
              Brand development for Curogram, a healthcare communication platform. I designed a full visual identity centered on a custom gem motif — a
              nod to Curogram&apos;s role as a trusted, essential connector between patients and providers — including logo, color system, and brand
              guidelines.
            </p>
            <p className="reveal mt-4">
              <TextLink href="/contact">Reach out</TextLink>{" "}
              to view their Brand Guidelines in its entirety.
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
            <p className="reveal mt-4">Marketing Collateral</p>
          </div>
        </div>
      </section>

      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:33] [--rows:19]">
          <FitImage src={header} alt="Curogram brand header" sizes="(max-width: 767px) 88vw, 82vw" imgClassName="rounded-lg" className="reveal [grid-area:1/2/5/10] md:[grid-area:2/2/12/26]" />
          <FitImage src={brochure} alt="Curogram trifold brochure" sizes="(max-width: 767px) 88vw, 48vw" imgClassName={coverOnPhones} className="reveal [grid-area:5/2/13/10] md:[grid-area:13/3/27/17]" />
          <FitImage src={flyer} alt="Curogram flyer" sizes="(max-width: 767px) 88vw, 48vw" imgClassName={coverOnPhones} className="reveal [grid-area:13/2/20/10] md:[grid-area:23/11/34/25]" />
        </div>
      </section>

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:76] [--rows:35]">
          {guidelines.map(({ image, alt, area }) => (
            <FitImage key={alt} src={image} alt={alt} sizes="(max-width: 767px) 88vw, 68vw" imgClassName="rounded-lg" className={`reveal md:items-start ${area}`} />
          ))}
        </div>
      </section>

      <ProjectPager slug="curogram" />
    </>
  );
}
