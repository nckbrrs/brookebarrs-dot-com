import type { Metadata } from "next";
import { FitImage } from "@/components/fit-image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/cxlens/hero.jpg";
import exploration from "../../../../public/images/design/cxlens/exploration.png";
import discovery1 from "../../../../public/images/design/cxlens/discovery-1.png";
import discovery2 from "../../../../public/images/design/cxlens/discovery-2.png";
import discovery3 from "../../../../public/images/design/cxlens/discovery-3.png";
import discovery4 from "../../../../public/images/design/cxlens/discovery-4.png";
import development1 from "../../../../public/images/design/cxlens/development-1.png";
import development2 from "../../../../public/images/design/cxlens/development-2.png";
import development3 from "../../../../public/images/design/cxlens/development-3.png";
import development4 from "../../../../public/images/design/cxlens/development-4.png";
import guidelinesCover from "../../../../public/images/design/cxlens/guidelines-cover.jpg";

export const metadata: Metadata = { title: `${getProject("cxlens").project.title} — Brooke Barrs` };

const guidelines = "/images/design/cxlens/brand-guidelines.pdf";

const discovery = [
  { image: discovery1, alt: "CXLens logo lockups in black and blue", area: "[grid-area:17/2/23/10] md:[grid-area:22/2/31/14]" },
  { image: discovery2, alt: "CXLens logo lockups in blue", area: "[grid-area:23/2/29/10] md:[grid-area:31/2/39/14]" },
  { image: discovery3, alt: "CXLens logo lockups in navy", area: "[grid-area:28/2/34/10] md:[grid-area:22/14/31/26]" },
  { image: discovery4, alt: "CXLens website hero exploration", area: "[grid-area:45/2/51/10] md:[grid-area:31/14/39/26]" },
];

const development = [
  { image: development1, alt: "Final CXLens logo, secondary logo, brandmark and app icon", sizes: "(max-width: 767px) 88vw, 82vw", area: "[grid-area:40/2/46/10] md:[grid-area:45/2/59/26]" },
  { image: development2, alt: "CXLens colors and typography", sizes: "(max-width: 767px) 88vw, 82vw", area: "[grid-area:51/2/57/10] md:[grid-area:58/2/71/26]" },
  { image: development3, alt: "CXLens social posts", sizes: "(max-width: 767px) 88vw, 27vw", area: "[grid-area:56/2/62/10] md:[grid-area:70/2/78/10]" },
  { image: development4, alt: "CXLens icon set", sizes: "(max-width: 767px) 88vw, 55vw", area: "[grid-area:62/2/66/10] md:[grid-area:70/10/78/26]" },
];

export default function CXLens() {
  return (
    <>
      <ProjectHero
        label="BRAND IDENTITY CREATION"
        title="CXLens "
        image={hero}
        position="50% 50%"
        overlay={0}
        rows="[--rows-md:5] [--rows:4]"
        titleArea="[grid-area:3/2/5/10] md:[grid-area:2/5/5/23]"
        // Navy type, unlike the other heroes: this photo is a pale gradient.
        className="text-navy"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:7] [--rows:19]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <p className="reveal [grid-area:2/2/10/10] md:[grid-area:2/2/6/18]">
            The team at CXLens approached me before they launched to develop a brand identity for their new app, a one-stop aggregator tool for
            complex construction project management. They were offering a first-of-its-kind app that would streamline construction management
            workflows for teams. Our first directive was to build a recognizable brandmark, setting CXLens apart as the single lens through which
            construction management works.
          </p>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:10/2/11/10] md:[grid-area:6/2/7/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:11/2/13/6] md:[grid-area:7/2/8/5]"],
            ["InDesign", "[grid-area:11/6/13/10] md:[grid-area:7/5/8/8]"],
            ["Figma", "[grid-area:13/2/15/6] md:[grid-area:7/8/8/11]"],
            ["Photoshop", "[grid-area:13/6/15/10] md:[grid-area:7/11/8/14]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:16/2/17/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:17/2/20/10] md:[grid-area:2/21/5/26]">
            <p className="reveal">Brand Development</p>
            <p className="reveal mt-4">Website Design</p>
          </div>
        </div>
      </section>

      <section className="py-[2.1vmax]">
        <div className="fluid-grid [--rows-md:89] [--rows:82]">
          <div className="text-center [grid-area:1/2/5/10] md:[grid-area:1/6/5/22]">
            <h2 className="reveal heading-[2.3] fluid-[2.3]">Exploration</h2>
            <p className="reveal mt-8">Inspired by physical lenses, the movement of light, and minimal forms.</p>
          </div>
          <FitImage src={exploration} alt="CXLens brandmark sketches" sizes="(max-width: 767px) 88vw, 46vw" className="reveal [grid-area:5/2/12/10] md:[grid-area:4/2/18/26]" />

          <div className="text-center [grid-area:13/2/17/10] md:[grid-area:19/9/23/19]">
            <h2 className="reveal heading-[2.3] fluid-[2.3]">Discovery</h2>
            <p className="reveal mt-8 whitespace-pre-wrap">Fonts, colors, and visual language experimentation </p>
          </div>
          {discovery.map(({ image, alt, area }) => (
            <FitImage key={alt} src={image} alt={alt} sizes="(max-width: 767px) 88vw, 41vw" className={`reveal ${area}`} />
          ))}

          <div className="text-center [grid-area:35/2/41/10] md:[grid-area:41/7/45/21]">
            <h2 className="reveal heading-[2.3] fluid-[2.3]">Developement</h2>
            <p className="reveal mt-8">
              Once the final brandmark, fonts, and colors were selected, we began building out the full guidelines, initial assets, and single-scroll
              website.
            </p>
          </div>
          {development.map(({ image, alt, sizes, area }) => (
            <FitImage key={alt} src={image} alt={alt} sizes={sizes} className={`reveal ${area}`} />
          ))}
          {/* A short silent screen recording of the website, playing on a loop like a GIF. */}
          <div className="reveal flex items-start justify-center [container-type:size] [grid-area:66/2/73/10] md:[grid-area:79/2/89/14]">
            <video src="/images/design/cxlens/website.mp4" autoPlay muted loop playsInline className="aspect-video w-[min(100cqw,100cqh*16/9)] rounded-lg" />
          </div>
          <a href={guidelines} target="_blank" className="reveal [grid-area:73/2/80/10] md:[grid-area:79/14/90/26]">
            <FitImage src={guidelinesCover} alt="CXLens brand guidelines cover" sizes="(max-width: 767px) 88vw, 41vw" imgClassName="rounded-lg" className="size-full items-start" />
          </a>
          {/* Fills its area, but never under 48px tall (which, on tablets, stretches its rows). */}
          <a
            href={guidelines}
            target="_blank"
            className="fluid-[1.2] petal-button z-1 flex min-h-12 items-center justify-center bg-coral text-white [--petal-border:var(--color-coral)] [grid-area:80/3/82/9] md:[grid-area:86/19/88/25]"
          >
            View Full Guidelines
          </a>
        </div>
      </section>

      <ProjectPager slug="cxlens" />
    </>
  );
}
