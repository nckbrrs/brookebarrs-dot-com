import Link from "next/link";

const style =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-bottom-left bg-no-repeat text-black transition-[color,background-size] duration-[600ms,300ms] ease-flex hover:bg-[length:100%_2px] hover:text-navy";

// A link inside body copy on the design project pages, styled as the old site's: black over a 1px
// underline that thickens and turns navy on hover. Links off the site open in a new tab, as all of
// them did there; links to this site's own pages stay in the tab.
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  if (href.startsWith("/"))
    return (
      <Link href={href} className={style}>
        {children}
      </Link>
    );
  return (
    <a href={href} target="_blank" className={style}>
      {children}
    </a>
  );
}
