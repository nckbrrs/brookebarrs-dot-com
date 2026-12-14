import type { Metadata } from "next";
import Image from "next/image";
import { FitImage } from "@/components/fit-image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/svs-brand/hero.jpg";
import logoHeader from "../../../../public/images/design/svs-brand/logo-header.jpg";
import socialCards from "../../../../public/images/design/svs-brand/social-cards.png";
import brandmark from "../../../../public/images/design/svs-brand/brandmark.png";
import photos from "../../../../public/images/design/svs-brand/photos.png";
import colors from "../../../../public/images/design/svs-brand/colors.jpg";
import website from "../../../../public/images/design/svs-brand/website.png";

export const metadata: Metadata = { title: `${getProject("svs-brand").project.title} — Brooke Barrs` };

// Fills its area, but never under 48px tall, and wraps where it must with no padding above or
// below the text, as on the old site.
const button =
  "fluid-[1.2] petal-button z-1 flex min-h-12 items-center justify-center bg-coral py-0 text-center whitespace-normal text-white [--petal-border:var(--color-coral)]";

export default function SvsBrand() {
  return (
    <>
      <ProjectHero
        label="BRAND IDENTITY CREATION"
        title="Sempervirens Solutions"
        image={hero}
        position="50% 50%"
        overlay={0}
        rows="[--rows-md:4] [--rows:6]"
        titleArea="[grid-area:3/2/7/10] md:[grid-area:2/5/4/23]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:7] [--rows:19]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <p className="reveal [grid-area:2/2/9/10] md:[grid-area:2/2/6/18]">
            As design partner for Sempervirens Solutions, I developed a brand that stood apart in a crowded, conservative industry: logo, full brand
            guidelines, and website design. The goal was to give a technical, B2B company a visual identity with more warmth and distinction than its
            competitors.
          </p>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:9/2/10/10] md:[grid-area:6/2/7/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:10/2/12/6] md:[grid-area:7/2/8/5]"],
            ["InDesign", "[grid-area:10/6/12/10] md:[grid-area:7/5/8/8]"],
            ["Figma", "[grid-area:12/2/14/6] md:[grid-area:7/8/8/11]"],
            ["Squarespace", "[grid-area:12/6/14/10] md:[grid-area:7/11/8/14]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:15/2/16/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:16/2/20/10] md:[grid-area:2/21/6/26]">
            <p className="reveal">Branding</p>
            <p className="reveal mt-4">Project Management</p>
            <p className="reveal mt-4">Website Design</p>
          </div>
        </div>
      </section>

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:44] [--rows:44]">
          <div className="reveal relative [grid-area:1/2/5/10] md:[grid-area:1/4/10/24]">
            <Image src={logoHeader} alt="Sempervirens Solutions logo" fill sizes="(max-width: 767px) 88vw, 68vw" className="rounded-lg object-cover" />
          </div>
          <FitImage src={socialCards} alt="Sempervirens Solutions social media cards" sizes="(max-width: 767px) 88vw, 30vw" imgClassName="rounded-lg" className="reveal [grid-area:5/2/16/10] md:[grid-area:30/15/42/24]" />
          <FitImage src={brandmark} alt="Sempervirens Solutions fern brandmark" sizes="(max-width: 767px) 43vw, 20vw" className="reveal [grid-area:16/4/22/8] md:[grid-area:10/4/21/10]" />
          <FitImage src={photos} alt="Sempervirens Solutions brand photography" sizes="(max-width: 767px) 88vw, 48vw" className="reveal [grid-area:22/2/28/10] md:[grid-area:10/10/21/24]" />
          <FitImage src={colors} alt="Sempervirens Solutions color palette" sizes="(max-width: 767px) 88vw, 68vw" imgClassName="rounded-lg" className="reveal [grid-area:28/2/32/10] md:[grid-area:21/4/30/24]" />
          <FitImage src={website} alt="Sempervirens Solutions website" sizes="(max-width: 767px) 88vw, 37vw" imgClassName="rounded-lg" className="reveal [grid-area:32/2/41/10] md:[grid-area:30/4/42/15]" />
          <a href="/images/design/svs-brand/brand-guidelines.pdf" target="_blank" className={`${button} [grid-area:41/3/43/9] md:[grid-area:43/8/45/14]`}>
            View Full Brand Guidelines
          </a>
          <a href="https://www.sempervirenssolutions.com/" target="_blank" className={`${button} [grid-area:43/3/45/9] md:[grid-area:43/14/45/20]`}>
            View Full Site
          </a>
        </div>
      </section>

      <ProjectPager slug="svs-brand" />
    </>
  );
}
