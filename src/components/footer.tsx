import { Fragment } from "react";
import Link from "next/link";
import { footerNav } from "@/content/links";
import { SocialIcons } from "@/components/social-icons";
import { Starburst } from "@/components/starburst";

// The gaps between footer links, character for character as the old site had them (bold, and
// shown with white-space: pre-wrap): its uneven spacing is part of how the footer looks.
const gaps = ["\u200d \u200d", "\u200d  \u200d", "  \u200d", "  \u200d"];

export function Footer() {
  return (
    <footer className="flex min-h-[19vh] items-center bg-navy py-[1.9vmax] text-bone">
      <div className="fluid-grid w-full [--rows-md:3] [--rows:5]">
        <Starburst color="teal" className="[grid-area:1/2/5/3] md:[grid-area:1/7/3/8]" />
        <p className="reveal self-start text-center whitespace-pre-wrap [grid-area:2/3/4/9] md:self-center md:[grid-area:1/8/3/18]">
          {footerNav.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 && (
                <>
                  <strong>{gaps[i - 1]}</strong>
                  {"•  "}
                </>
              )}
              <Link href={link.href} className="inline-block bg-[linear-gradient(var(--color-teal),var(--color-teal))] bg-[length:100%_1px] bg-bottom-left bg-no-repeat font-bold">
                {link.label}
              </Link>
            </Fragment>
          ))}
        </p>
        <div className="flex items-start justify-center [grid-area:4/3/6/9] md:items-center md:[grid-area:1/18/3/21]">
          <SocialIcons />
        </div>
        <Starburst color="teal" className="[grid-area:1/9/5/10] md:[grid-area:1/21/3/22]" />
      </div>
    </footer>
  );
}
