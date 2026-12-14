import type { Metadata } from "next";
import Image from "next/image";
import brooke from "../../../public/images/about/brooke.jpg";
import listening from "../../../public/images/about/listening.png";
import exploring from "../../../public/images/about/exploring.png";
import cooking from "../../../public/images/about/cooking.png";

export const metadata: Metadata = { title: "About — Brooke Barrs" };

// This page was built with Squarespace's older "classic" layout, not the fluid grid: blocks padded
// 17px inside rows with -17px margins, so text lines up with the section's 9vw (6vw on phones) edge.

// Underlined like the footer links: navy text over a teal 1px line.
function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" className="bg-[linear-gradient(var(--color-teal),var(--color-teal))] bg-[length:100%_1px] bg-bottom-left bg-no-repeat text-navy">
      {children}
    </a>
  );
}

// Each icon is cropped a touch from 16:9, as the old site had it.
const currently = [
  {
    icon: listening,
    aspect: "aspect-[100/49.713]",
    title: "Listening",
    body: (
      <p className="mt-8">
        Thanks to Libby, I&apos;ve been listening to classics like Pride and Prejudice and Wuthering Heights. You can also find me weekly tuning in to{" "}
        <Ext href="https://gigglysquad.com/pages/listen">Giggly Squad</Ext> or, more recently,{" "}
        <Ext href="https://open.spotify.com/show/1z20EiwuKoDiftKxMVLde1">Good Hang</Ext>, blaring the Hadestown soundtrack, sobbing to Les Mis, or Demi Lovato.
      </p>
    ),
  },
  {
    icon: exploring,
    aspect: "aspect-[100/49.522]",
    title: "Exploring",
    body: (
      <p className="mt-8">
        I&apos;m currently running through brownstone-lined streets and Prospect Park and working shifts in the community garden on our block. On weekends, you can probably find me trying a new restaurant or bakery, or returning to our neighborhood staples,{" "}
        <Ext href="https://www.instagram.com/otwaybakery/?hl=en">Otway Bakery</Ext> or <Ext href="https://www.gertie.nyc/">Gertie</Ext>
        <span className="text-navy">.</span>
      </p>
    ),
  },
  {
    icon: cooking,
    aspect: "aspect-[100/49.522]",
    title: "Cooking",
    body: (
      <>
        <p className="mt-8">Nothing makes me happier than trying a new recipe and everyone LOVING it.</p>
        <p className="mt-4">
          My new recipe obsessions are Cloudy Kitchen (I recently made this{" "}
          <Ext href="https://cloudykitchen.com/blog/lemon-poppy-seed-cake/">loaf cake</Ext>
          <span className="text-navy">,</span> and it was insane) and my new cookbook <Ext href="https://ahnestkitchen.com/cookbook">Umma</Ext>, so you can find me experimenting with more Korean food in the kitchen.
        </p>
      </>
    ),
  },
];

export default function About() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-[1800px] px-[6vw] py-[calc(6.6vmax+17px)] md:flex md:items-start md:px-[9vw] md:py-[6.6vmax]">
          {/* Squarespace's "vertical right-leaning oval" image shape. */}
          <div className="reveal relative aspect-2/3 [clip-path:url(#oval)] md:w-[46.5%] md:shrink-0">
            <Image src={brooke} alt="Brooke standing under a cherry tree in blossom" fill sizes="(max-width: 767px) 88vw, 38vw" preload placeholder="blur" className="object-cover" />
          </div>
          <svg width="0" height="0" className="absolute">
            <clipPath id="oval" clipPathUnits="objectBoundingBox">
              <path d="M0.12,0.3 A0.30 0.40, 45 1 1, 0.88 0.7 A0.40 0.30, -45 1 1, 0.12 0.3" />
            </clipPath>
          </svg>

          {/* Beside the photo it's centered on it, and pushes the section taller when it's longer. */}
          <div className="reveal mt-[9%] md:mt-0 md:ml-[9%] md:flex md:flex-1 md:flex-col md:justify-center md:self-stretch">
            <h2 className="heading-[3.3] fluid-[3.3]">Hi, I’m Brooke.</h2>
            <div className="mt-[5%] space-y-4">
              <p>In a few words, I’m a graphic designer, photographer, a lover of good food, music, and books, and a hobby collector.</p>
              <p>
                I’ve moved up and down the East Coast and landed in what feels like my forever home in Brooklyn, NY. Sometime in my early years, I realized that pretty much all I wanted to do was draw, sing, and bake—that really hasn’t changed much. What was cultivated in a small home in central Virginia has grown with each move and change of season.
              </p>
              <p>
                Now, I mostly spend my time designing or baking with a good show or good music playing in the background. Something about being locked in my home, alone, for most of 2020 reignited my love for cooking, so you can often find me in my kitchen after hours testing out a new recipe with my expert taste-tester husband.
              </p>
              <p>
                Recently, I’ve been mostly a slow runner, public knitter, falling back in love with drawing, and reader of 3 books at once. (Yes, I crocheted the garment I’m wearing on my homepage.)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* An "inset" section: the periwinkle panel sits 9vw in from every edge. */}
      <section className="p-[9vw]">
        <div className="mx-auto max-w-[1800px] bg-periwinkle px-[6vw] py-[6.6vmax] text-bone md:px-[9vw]">
          <div className="pt-[17px] pb-[17px] md:pt-0">
            <h1 className="reveal heading-[4.3] fluid-[4.3] text-center">Currently</h1>
            {/* An empty small paragraph under the heading: it's what spaces the columns off it. */}
            <div className="mt-8 h-[1.5em] fluid-[0.9]" />
          </div>
          <div className="-mx-[17px] md:grid md:grid-cols-3">
            {currently.map(({ icon, aspect, title, body }, i) => (
              <div key={title}>
                <div className="p-[17px]">
                  <div className={`reveal relative ${aspect}`}>
                    <Image src={icon} alt="" fill sizes="(max-width: 767px) 70vw, 20vw" placeholder="blur" className="object-cover" />
                  </div>
                </div>
                <div className="p-[17px]">
                  <h3 className="reveal heading-[2.3] fluid-[2.3] text-center">{title}</h3>
                  <div className="reveal">{body}</div>
                </div>
                {/* The first column ends with an empty block on the old site, which spaces it on phones. */}
                {i === 0 && <div className="h-[34px]" />}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
