import type { Metadata } from "next";
import Image from "next/image";
import { FitImage } from "@/components/fit-image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/sauce-by-paprika/hero.jpg";
import bottlesWide from "../../../../public/images/design/sauce-by-paprika/bottles-wide.jpg";
import logo from "../../../../public/images/design/sauce-by-paprika/logo.jpg";
import guac1 from "../../../../public/images/design/sauce-by-paprika/guac-1.jpg";
import guac2 from "../../../../public/images/design/sauce-by-paprika/guac-2.jpg";
import photo61 from "../../../../public/images/design/sauce-by-paprika/photo-61.jpg";
import photo67 from "../../../../public/images/design/sauce-by-paprika/photo-67.jpg";
import photo122 from "../../../../public/images/design/sauce-by-paprika/photo-122.jpg";
import photo149 from "../../../../public/images/design/sauce-by-paprika/photo-149.jpg";
import photo213 from "../../../../public/images/design/sauce-by-paprika/photo-213.jpg";

export const metadata: Metadata = { title: `${getProject("sauce-by-paprika").project.title} — Brooke Barrs` };

const photos = [
  { image: photo61, area: "[grid-area:34/2/45/10] md:[grid-area:42/4/53/12]", sizes: "(max-width: 767px) 88vw, 27vw" },
  { image: photo67, area: "[grid-area:45/2/56/10] md:[grid-area:53/4/61/10]", sizes: "(max-width: 767px) 88vw, 20vw" },
  { image: photo149, area: "[grid-area:56/2/64/10] md:[grid-area:53/18/61/24]", sizes: "(max-width: 767px) 88vw, 20vw" },
  { image: photo122, area: "[grid-area:64/2/72/10] md:[grid-area:42/12/53/24]", sizes: "(max-width: 767px) 88vw, 41vw" },
  { image: photo213, area: "[grid-area:72/2/80/10] md:[grid-area:53/10/61/18]", sizes: "(max-width: 767px) 88vw, 27vw" },
];

export default function SauceByPaprika() {
  return (
    <>
      <ProjectHero
        label="SOCIAL MEDIA & BRAND PHOTOGRAPHY"
        title="Sauce by Paprika"
        image={hero}
        position="50% 50%"
        overlay={0.25}
        rows="[--rows-md:5] [--rows:4]"
        titleArea="[grid-area:3/2/5/10] md:[grid-area:2/5/5/23]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:8] [--rows:17]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <p className="reveal [grid-area:2/2/8/10] md:[grid-area:2/2/6/18]">
            Social media, photography, and content partner for Sauce by Paprika, a tahini brand. I managed product photography, content strategy, and
            copy across their social channels, website, and Amazon listings to support their goals of growing category awareness and sales.
          </p>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:8/2/9/10] md:[grid-area:6/2/7/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:9/2/11/6] md:[grid-area:7/2/8/5]"],
            ["Photoshop", "[grid-area:9/6/11/10] md:[grid-area:7/5/8/8]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:12/2/13/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:13/2/18/10] md:[grid-area:2/21/8/26]">
            <p className="reveal">Social Media Content Creation</p>
            <p className="reveal mt-4">Product Photography</p>
            <p className="reveal mt-4">Graphic Design</p>
            <p className="reveal mt-4">Illustration</p>
          </div>
        </div>
      </section>

      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:65] [--rows:82]">
          <div className="reveal relative [grid-area:1/2/7/10] md:[grid-area:1/4/18/24]">
            <Image src={bottlesWide} alt="Sauce by Paprika bottles" fill sizes="(max-width: 767px) 88vw, 68vw" className="rounded-lg object-cover" />
          </div>
          <FitImage src={logo} alt="Sauce by Paprika logo" sizes="(max-width: 767px) 88vw, 68vw" imgClassName="rounded-lg" className="reveal [grid-area:7/2/11/10] md:[grid-area:18/4/27/24]" />
          <FitImage src={guac1} alt="Jalapeño guacamole recipe post" sizes="(max-width: 767px) 88vw, 34vw" imgClassName="rounded-lg" className="reveal [grid-area:11/2/23/10] md:[grid-area:27/4/42/14]" />
          <FitImage src={guac2} alt="Jalapeño guacamole recipe post" sizes="(max-width: 767px) 88vw, 34vw" imgClassName="rounded-lg" className="reveal [grid-area:22/2/34/10] md:[grid-area:27/14/42/24]" />
          {photos.map(({ image, area, sizes }) => (
            <div key={image.src} className={`reveal relative ${area}`}>
              <Image src={image} alt="Sauce by Paprika product photo" fill sizes={sizes} className="rounded-lg object-cover" />
            </div>
          ))}
          {/* Fills its area, but never under 48px tall, and wraps on tablets with no padding above or below the text, as on the old site (both stretch its rows there). */}
          <a
            href="https://www.instagram.com/saucebypaprika/"
            target="_blank"
            className="fluid-[1.2] petal-button z-1 flex min-h-12 items-center justify-center bg-coral py-0 text-center whitespace-normal text-white [--petal-border:var(--color-coral)] [grid-area:80/2/82/10] md:[grid-area:62/10/64/18]"
          >
            Browse Sauce by Paprika&apos;s Instagram
          </a>
        </div>
      </section>

      <ProjectPager slug="sauce-by-paprika" />
    </>
  );
}
