import type { Metadata } from "next";
import Image from "next/image";
import { FitImage } from "@/components/fit-image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/alder/hero.jpg";
import option1 from "../../../../public/images/design/alder/option-1.png";
import option2 from "../../../../public/images/design/alder/option-2.png";
import option3 from "../../../../public/images/design/alder/option-3.png";
import discoveryColor from "../../../../public/images/design/alder/discovery-color.jpg";
import discoveryFont from "../../../../public/images/design/alder/discovery-font.jpg";
import discoveryOther from "../../../../public/images/design/alder/discovery-other.jpg";
import development from "../../../../public/images/design/alder/development.png";
import guidelinesCover from "../../../../public/images/design/alder/guidelines-cover.jpg";

export const metadata: Metadata = { title: `${getProject("alder").project.title} — Brooke Barrs` };

const guidelines = "/images/design/alder/brand-guidelines.pdf";

const options = [
  { image: option1, title: "Option 1: Perspective", text: "Drawing on architectural design elements.", imageArea: "[grid-area:5/2/9/10] md:[grid-area:5/2/16/26]", textArea: "[grid-area:3/2/6/10] md:[grid-area:3/8/6/19]" },
  { image: option2, title: "Option 2: Elemental", text: "Perspective and minimal line work.", imageArea: "[grid-area:11/2/15/10] md:[grid-area:17/2/28/26]", textArea: "[grid-area:9/2/12/10] md:[grid-area:16/8/19/20]" },
  { image: option3, title: "Option 3: Angular Movement", text: "Scaling back to the boldest shapes.", imageArea: "[grid-area:17/2/21/10] md:[grid-area:30/2/41/26]", textArea: "[grid-area:15/2/18/10] md:[grid-area:28/8/31/20]" },
];

const discovery = [
  { image: discoveryColor, alt: "Alder color exploration", area: "[grid-area:26/2/32/10] md:[grid-area:46/2/55/14]" },
  { image: discoveryFont, alt: "Alder type exploration", area: "[grid-area:32/2/38/10] md:[grid-area:46/14/55/26]" },
  { image: discoveryOther, alt: "Alder visual language exploration", area: "[grid-area:38/2/44/10] md:[grid-area:55/8/64/20]" },
];

export default function Alder() {
  return (
    <>
      <ProjectHero
        label="BRAND IDENTITY CREATION"
        title="Alder "
        image={hero}
        position="40.1103% 80.8051%"
        overlay={0}
        rows="[--rows-md:5] [--rows:4]"
        titleArea="[grid-area:3/2/5/10] md:[grid-area:2/5/5/23]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:7] [--rows:18]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <p className="reveal [grid-area:2/2/9/10] md:[grid-area:2/2/6/18]">
            Alder Systems, a small North Carolina business specializing in construction, architecture, and development, met with me to develop a new
            identity. They wanted an inspired, minimal, retro identity that could scale with their work. Below, I’ve pulled out key moments from our
            collaborative process to show how we went from concept to a final, lived-in brand.
          </p>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:9/2/10/10] md:[grid-area:6/2/7/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:10/2/12/6] md:[grid-area:7/2/8/5]"],
            ["InDesign", "[grid-area:10/6/12/10] md:[grid-area:7/5/8/8]"],
            ["Figma", "[grid-area:12/6/14/10] md:[grid-area:7/8/8/11]"],
            ["Photoshop", "[grid-area:12/2/14/6] md:[grid-area:7/11/8/14]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:15/2/16/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:16/2/19/10] md:[grid-area:2/21/5/26]">
            <p className="reveal">Brand Development</p>
            <p className="reveal mt-4">Website Design</p>
          </div>
        </div>
      </section>

      <section className="py-[2.1vmax]">
        <div className="fluid-grid [--rows-md:100] [--rows:72]">
          <h2 className="reveal heading-[2.3] fluid-[2.3] text-center [grid-area:1/2/3/10] md:[grid-area:1/9/3/18]">Exploration</h2>
          {options.map(({ image, title, text, imageArea, textArea }) => (
            <div key={title} className="contents">
              <FitImage src={image} alt={`Alder logo ${title}`} sizes="(max-width: 767px) 88vw, 82vw" className={`reveal md:items-start ${imageArea}`} />
              <div className={`text-center ${textArea}`}>
                <p className="reveal font-bold">{title}</p>
                <p className="reveal mt-4">{text}</p>
              </div>
            </div>
          ))}

          <div className="text-center [grid-area:22/2/26/10] md:[grid-area:42/9/46/19]">
            <h2 className="reveal heading-[2.3] fluid-[2.3]">Discovery</h2>
            <p className="reveal mt-8 whitespace-pre-wrap">Fonts, colors, and visual language experimentation </p>
          </div>
          {discovery.map(({ image, alt, area }) => (
            <div key={alt} className={`reveal relative ${area}`}>
              <Image src={image} alt={alt} fill sizes="(max-width: 767px) 88vw, 41vw" className="rounded-lg object-cover" />
            </div>
          ))}

          <div className="text-center [grid-area:46/2/52/10] md:[grid-area:66/9/71/19]">
            <h2 className="reveal heading-[2.3] fluid-[2.3]">Developement</h2>
            <p className="reveal mt-8">
              Once the final brandmark, fonts, and colors were selected, we began building out the full guidelines, initial assets, and website
              framework.
            </p>
          </div>
          <FitImage src={development} alt="Alder brand guidelines pages" sizes="(max-width: 767px) 88vw, 82vw" className="reveal [grid-area:50/2/58/10] md:[grid-area:70/2/90/26]" />
          {/* A short silent screen recording of the website, playing on a loop like a GIF. */}
          <div className="reveal flex items-start justify-center [container-type:size] [grid-area:57/2/64/10] md:[grid-area:90/2/100/14]">
            <video src="/images/design/alder/website.mp4" autoPlay muted loop playsInline className="aspect-video w-[min(100cqw,100cqh*16/9)] rounded-lg" />
          </div>
          <a href={guidelines} target="_blank" className="reveal [grid-area:64/2/71/10] md:[grid-area:90/14/100/26]">
            <FitImage src={guidelinesCover} alt="Alder brand guidelines cover" sizes="(max-width: 767px) 88vw, 41vw" imgClassName="rounded-lg" className="size-full items-start" />
          </a>
          {/* Fills its area, but never under 48px tall (which, on tablets, stretches its rows). */}
          <a
            href={guidelines}
            target="_blank"
            className="fluid-[1.2] petal-button z-1 flex min-h-12 items-center justify-center bg-coral text-white [--petal-border:var(--color-coral)] [grid-area:71/3/73/9] md:[grid-area:97/21/99/25]"
          >
            View full guidelines
          </a>
        </div>
      </section>

      <ProjectPager slug="alder" />
    </>
  );
}
