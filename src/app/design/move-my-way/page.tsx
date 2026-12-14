import type { Metadata } from "next";
import { FitImage } from "@/components/fit-image";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { TextLink } from "@/components/text-link";
import { getProject } from "@/content/design";
import hero from "../../../../public/images/design/move-my-way/hero.jpg";
import wide1 from "../../../../public/images/design/move-my-way/wide-1.jpg";
import wide2 from "../../../../public/images/design/move-my-way/wide-2.jpg";
import wide3 from "../../../../public/images/design/move-my-way/wide-3.jpg";
import wide4 from "../../../../public/images/design/move-my-way/wide-4.jpg";
import wide5 from "../../../../public/images/design/move-my-way/wide-5.jpg";
import square1 from "../../../../public/images/design/move-my-way/square-1.jpg";
import square2 from "../../../../public/images/design/move-my-way/square-2.jpg";
import square3 from "../../../../public/images/design/move-my-way/square-3.jpg";
import tall1 from "../../../../public/images/design/move-my-way/tall-1.jpg";
import tall2 from "../../../../public/images/design/move-my-way/tall-2.jpg";
import tall3 from "../../../../public/images/design/move-my-way/tall-3.jpg";
import tall4 from "../../../../public/images/design/move-my-way/tall-4.jpg";
import tall5 from "../../../../public/images/design/move-my-way/tall-5.jpg";

export const metadata: Metadata = { title: `${getProject("move-my-way").project.title} — Brooke Barrs` };

const wide = "(max-width: 767px) 88vw, 68vw";
const half = "(max-width: 767px) 43vw, 34vw";

export default function MoveMyWay() {
  return (
    <>
      <ProjectHero
        label="NEW BALANCE AD CAMPAIGN CONCEPT"
        title="Move My Way"
        image={hero}
        position="71.875% 89.4864%"
        overlay={0.25}
        rows="[--rows-md:5] [--rows:4]"
        titleArea="[grid-area:3/2/5/10] md:[grid-area:2/5/5/23]"
      />

      <section className="py-[3.3vmax]">
        <div className="fluid-grid [--rows-md:9] [--rows:20]">
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:1/2/2/10] md:[grid-area:1/2/2/17]">OVERVIEW</p>
          <div className="[grid-area:2/2/10/10] md:[grid-area:2/2/7/18]">
            <p className="reveal">
              This project was a creative collaboration between Tyler Bradford Wright, a content writer, and me. A speculative ad campaign concept
              exploring inclusive movement and community.
            </p>
            {/* Bold text stays navy inside the (black) link, as on the old site. */}
            <p className="reveal mt-4 font-bold">
              Content by{" "}
              <TextLink href="https://www.tbwright.com">
                <strong className="font-bold text-navy">Tyler Bradford Wright</strong>
              </TextLink>
            </p>
            <p className="reveal fluid-[0.9] mt-4 leading-[1.5em] italic">Images from New Balance</p>
            <p className="reveal fluid-[0.9] mt-4 leading-[1.5em] italic">Spec project only — not affiliated with or produced for New Balance.</p>
          </div>
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:11/2/12/10] md:[grid-area:8/2/9/17]">TOOLS/APPS</p>
          {[
            ["Illustrator", "[grid-area:12/2/14/6] md:[grid-area:9/2/10/5]"],
            ["InDesign", "[grid-area:12/6/14/10] md:[grid-area:9/5/10/8]"],
            ["Photoshop", "[grid-area:14/4/16/8] md:[grid-area:9/8/10/11]"],
          ].map(([tool, area]) => (
            <p key={tool} className={`fluid-[0.9] flex flex-col justify-center rounded-lg bg-teal px-[3%] py-[2%] text-center leading-[1.5em] font-bold wrap-break-word ${area}`}>
              {tool}
            </p>
          ))}
          <p className="reveal fluid-[0.9] leading-[1.5em] font-bold [grid-area:17/2/18/10] md:[grid-area:1/21/2/26]">SERVICES</p>
          <div className="[grid-area:18/2/21/10] md:[grid-area:2/21/5/26]">
            <p className="reveal">Campaign Design</p>
            <p className="reveal mt-4">Graphic Design</p>
          </div>
        </div>
      </section>

      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:113] [--rows:55]">
          <FitImage src={wide1} alt="Move My Way ad" sizes={wide} imgClassName="rounded-lg" className="reveal [grid-area:1/2/7/10] md:[grid-area:1/4/15/24]" />
          <FitImage src={square1} alt="Move My Way ad" sizes={half} imgClassName="rounded-lg" className="reveal [grid-area:7/6/12/10] md:[grid-area:15/14/29/24]" />
          <FitImage src={square2} alt="Move My Way ad" sizes={half} imgClassName="rounded-lg" className="reveal [grid-area:7/2/12/6] md:[grid-area:15/4/29/14]" />
          <FitImage src={tall1} alt="Move My Way ad" sizes={half} imgClassName="rounded-lg" className="reveal [grid-area:12/6/19/10] md:items-start md:[grid-area:29/14/47/24]" />
          <FitImage src={tall2} alt="Move My Way ad" sizes={half} imgClassName="rounded-lg" className="reveal [grid-area:12/2/19/6] md:items-start md:[grid-area:29/4/47/14]" />
          <FitImage src={wide2} alt="Move My Way ad" sizes={wide} imgClassName="rounded-lg" className="reveal [grid-area:19/2/25/10] md:items-start md:[grid-area:73/4/80/14]" />
          <FitImage src={tall3} alt="Move My Way ad" sizes={half} imgClassName="rounded-lg" className="reveal [grid-area:25/6/32/10] md:justify-start md:[grid-area:98/4/113/13]" />
          <FitImage src={tall4} alt="Move My Way ad" sizes={half} imgClassName="rounded-lg" className="reveal [grid-area:25/2/32/6] md:items-start md:[grid-area:80/4/98/14]" />
          <FitImage src={wide3} alt="Move My Way ad" sizes={wide} imgClassName="rounded-lg" className="reveal [grid-area:32/2/38/10] md:items-start md:[grid-area:73/14/80/24]" />
          <FitImage src={tall5} alt="Move My Way ad" sizes={half} imgClassName="rounded-lg" className="reveal [grid-area:38/2/44/6] md:items-start md:[grid-area:80/14/98/24]" />
          <FitImage src={square3} alt="Move My Way ad" sizes={half} imgClassName="rounded-lg" className="reveal [grid-area:38/6/44/10] md:items-start md:[grid-area:98/13/113/24]" />
          <FitImage src={wide4} alt="Move My Way ad" sizes={wide} imgClassName="rounded-lg" className="reveal [grid-area:44/2/50/10] md:items-start md:[grid-area:47/4/60/24]" />
          <FitImage src={wide5} alt="Move My Way ad" sizes={wide} imgClassName="rounded-lg" className="reveal [grid-area:50/2/56/10] md:items-start md:[grid-area:60/4/73/24]" />
        </div>
      </section>

      <ProjectPager slug="move-my-way" />
    </>
  );
}
