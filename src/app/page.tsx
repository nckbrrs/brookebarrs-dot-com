import Image from "next/image";
import Link from "next/link";
import { Marquee } from "@/components/marquee";
import { Starburst } from "@/components/starburst";
import headshot from "../../public/images/headshot.jpg";
import akelNikki from "../../public/images/work-akel-nikki.jpg";
import serenityFest from "../../public/images/work-serenity-fest.jpg";
import newBalance from "../../public/images/work-new-balance.jpg";
import wildPetals from "../../public/images/work-wild-petals.jpg";
import oilHoney from "../../public/images/work-oil-honey.png";

// Each section is a fluid grid (see globals.css). Blocks are placed with two grid-areas, mobile
// then desktop, copied from the Squarespace layout this replaces.

// Left to right on desktop. On mobile they stack two, one, two, in a different order.
const work = [
  { src: akelNikki, alt: "Campaign poster for Akel Williams and Nakisha Evans", area: "[grid-area:1/6/12/11] md:[grid-area:1/1/15/5] z-4" },
  { src: serenityFest, alt: "Serenity Fest posters pasted on a wall", area: "[grid-area:23/1/34/6] md:[grid-area:1/5/15/11] z-6" },
  { src: newBalance, alt: "New Balance ad of two runners", area: "[grid-area:1/1/12/6] md:[grid-area:1/11/15/17] z-5" },
  { src: wildPetals, alt: "Wild Petals packaging", area: "[grid-area:23/6/34/11] md:[grid-area:1/17/15/23] z-6" },
  { src: oilHoney, alt: "Oil & Honey Photography logo over a photo", area: "[grid-area:12/1/23/11] md:[grid-area:1/23/15/27] z-7" },
];

export default function Home() {
  return (
    <>
      <section>
        <div className="fluid-grid [--rows-md:18] [--rows:14]">
          <div className="reveal z-1 flex flex-col justify-center [grid-area:1/1/8/11] md:justify-start md:[grid-area:1/1/2/27]">
            <h1 className="heading-[8] fluid-[8] text-periwinkle">
              <Marquee items={["nice to meet you", "• "]} waveFrequency={4} waveIntensity={90} spacing={0.5} />
            </h1>
          </div>

          {/* Fits the largest 2:3 arch it can inside its area. */}
          <div className="reveal z-2 flex items-center justify-center [container-type:size] [grid-area:1/7/8/10] md:[grid-area:2/15/18/25]">
            <div className="relative aspect-2/3 w-[min(100cqw,100cqh*2/3)] [clip-path:url(#arch)]">
              <Image src={headshot} alt="Brooke Barrs" fill sizes="(max-width: 767px) 33vw, 30vw" preload placeholder="blur" className="object-cover" />
            </div>
            <svg width="0" height="0" className="absolute">
              <clipPath id="arch" clipPathUnits="objectBoundingBox">
                <path d="M0.495,0 A0.505,0.336,0,0,0,0,0.329 V1 H1 V0.329 A0.505,0.336,0,0,0,0.495,0" />
              </clipPath>
            </svg>
          </div>

          <Starburst color="coral" className="reveal z-3 [grid-area:5/6/7/8] md:[grid-area:5/23/13/25]" />

          <h2 className="reveal heading-[3.3] fluid-[3.3] z-0 self-start [grid-area:7/2/15/10] md:[grid-area:2/3/13/15]">
            Hey there, I’m a graphic designer and creative hobby collector living and working in Brooklyn.
          </h2>
        </div>
      </section>

      <section className="bg-navy">
        <div className="fluid-grid [--gap:0px] [--rows-md:14] [--rows:33]">
          {work.map(({ src, alt, area }) => (
            <div key={src.src} className={`reveal relative ${area}`}>
              <Image src={src} alt={alt} fill sizes="(max-width: 767px) 100vw, 25vw" placeholder="blur" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section className="flex min-h-[1vh] items-center bg-periwinkle py-[0.1vmax] text-bone">
        <div className="fluid-grid w-full [--rows-md:4] [--rows:7]">
          <h3 className="heading-[2.3] fluid-[2.3] self-start [grid-area:2/2/5/10] md:self-center md:[grid-area:2/2/4/16]">
            Want to see more of my creative work?
          </h3>
          {/* 300px wide whatever the block's width, centered on it: the old site's quirk. */}
          <div className="reveal flex flex-col items-center justify-center overflow-hidden [grid-area:5/2/7/6] md:[grid-area:2/16/4/21]">
            <div className="fluid-[1.5] w-[300px]">
              <Marquee items={["→", "→"]} waveFrequency={4} direction="right" speed={0.5} spacing={0.6} />
            </div>
          </div>
          <div className="reveal flex items-center justify-end overflow-hidden [grid-area:5/6/7/10] md:[grid-area:2/21/4/25]">
            <Link href="/design" className="fluid-[1.25] petal-button inline-block bg-bone text-navy [--petal-border:var(--color-navy)]">
              Portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
