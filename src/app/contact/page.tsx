import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "./contact-form";
import nyc from "../../../public/images/contact/nyc.jpg";

export const metadata: Metadata = { title: "Contact — Brooke Barrs" };

// One fluid grid (see globals.css), blocks placed as the Squarespace layout had them.
export default function Contact() {
  return (
    <section>
      <div className="fluid-grid [--rows-md:22] [--rows:23]">
        <div className="reveal relative z-0 overflow-hidden rounded-[8px] [grid-area:1/2/6/10] md:[grid-area:3/2/21/15]">
          <Image src={nyc} alt="A New York City street seen from above, lined with brick buildings" fill sizes="(max-width: 767px) 88vw, 45vw" preload placeholder="blur" className="object-cover" />
        </div>
        <h2 className="reveal heading-[3.3] fluid-[3.3] z-3 [grid-area:6/2/8/10] md:[grid-area:4/16/9/23]">Let’s Work Together</h2>
        <div className="reveal z-2 [grid-area:8/2/23/10] md:[grid-area:9/16/21/26]">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
