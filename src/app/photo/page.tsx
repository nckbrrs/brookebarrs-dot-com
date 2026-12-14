import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import weddingsPhoto from "../../../public/images/photo/weddings.jpg";
import couplesPhoto from "../../../public/images/photo/couples-families.jpg";
import eventsPhoto from "../../../public/images/photo/event-photography.jpg";

export const metadata: Metadata = { title: "Galleries — Brooke Barrs" };

// One full-bleed photo per kind of shoot, its text sat at the bottom. Grid areas are mobile then
// desktop, as on the home page.
const kinds = [
  {
    title: "Weddings & Elopements",
    prices: ["Elopements starting at $1,800", "Weddings starting at $2,250"],
    href: "/weddings",
    photo: weddingsPhoto,
    position: undefined,
    rows: "[--rows-md:8] [--rows:11]",
    text: "[grid-area:1/2/7/10] md:[grid-area:1/3/7/20]",
    explore: "[grid-area:8/2/10/7] md:[grid-area:7/3/9/8]",
    chat: "[grid-area:10/2/12/6] md:[grid-area:7/8/9/12]",
  },
  {
    title: "Couples & Families",
    prices: ["Engagement sessions starting at $350", "Family sessions starting at $250"],
    href: "/couples-families",
    photo: couplesPhoto,
    position: undefined,
    rows: "[--rows-md:8] [--rows:10]",
    text: "[grid-area:1/2/7/10] md:[grid-area:1/8/7/25] text-right",
    explore: "[grid-area:9/5/11/10] md:[grid-area:7/20/9/25]",
    chat: "[grid-area:7/6/9/10] md:[grid-area:7/16/9/20]",
  },
  {
    title: "Event Photography",
    prices: [],
    href: "/event-photography",
    photo: eventsPhoto,
    position: "35.6144% 61.6077%",
    rows: "[--rows-md:5] [--rows:6]",
    text: "[grid-area:1/2/3/10] md:[grid-area:1/5/4/20]",
    explore: "[grid-area:3/2/5/7] md:[grid-area:4/5/6/10]",
    chat: "[grid-area:5/2/7/6] md:[grid-area:4/10/6/14]",
  },
];

// Unlike the header's, these wrap when their grid area is too narrow for them, as the old ones did.
const button = "fluid-[1.2] petal-button inline-block text-center whitespace-normal";

export default function Photo() {
  return (
    <>
      {kinds.map((kind, i) => (
        <section
          key={kind.href}
          className={cn(
            "relative isolate flex flex-col justify-end pt-[13.2vmax] pb-[9vw] text-bone",
            // The first one counted the old floating header in its height, and its photo ran up behind it.
            i === 0 ? "min-h-[calc(66vh-var(--header-height))]" : "min-h-[66vh]",
          )}
        >
          <div className={cn("absolute inset-x-0 bottom-0 -z-10", i === 0 ? "-top-(--header-height)" : "top-0")}>
            <Image
              src={kind.photo}
              alt=""
              fill
              preload={i === 0}
              sizes="100vw"
              placeholder="blur"
              className="object-cover"
              style={{ objectPosition: kind.position }}
            />
          </div>
          <div className={cn("fluid-grid", kind.rows)}>
            <div className={kind.text}>
              <h2 className="heading-[3.3] fluid-[3.3]">{kind.title}</h2>
              {kind.prices.map((price, j) => (
                <p key={price} className={cn("reveal fluid-[1.3] leading-[1.5em] font-bold", j === 0 ? "mt-8" : "mt-4")}>
                  {price}
                </p>
              ))}
            </div>
            <div className={cn("reveal flex items-center justify-center", kind.explore)}>
              <Link href={kind.href} className={cn(button, "bg-navy")}>
                Explore Galleries
              </Link>
            </div>
            <div className={cn("reveal flex items-center justify-center", kind.chat)}>
              <Link href="/contact" className={cn(button, "bg-navy")}>
                Let&apos;s Chat
              </Link>
            </div>
          </div>
        </section>
      ))}

      <section className="flex min-h-[33vh] items-center bg-periwinkle py-[3.3vmax] text-bone">
        <div className="fluid-grid w-full [--rows-md:5] [--rows:6]">
          <h1 className="heading-[4.3] fluid-[4.3] text-center [grid-area:1/2/5/10] md:[grid-area:1/5/4/23]">
            Let’s Work Together
          </h1>
          <div className="reveal flex items-center justify-center [grid-area:5/3/7/9] md:[grid-area:4/11/6/17]">
            <Link href="/contact" className={cn(button, "bg-bone text-navy")}>
              Book a Session Today
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
