import Link from "next/link";
import { getProject } from "@/content/design";

// "‹ Previous project   Next project ›" at the bottom of each design project, in the /design grid's
// order. The first project has no previous link and the last no next, as on the old site.
export function ProjectPager({ slug }: { slug: string }) {
  const { prev, next } = getProject(slug);
  return (
    <nav aria-label="More projects" className="flex px-[6vw] py-[3vw] md:px-[9vw]">
      {prev && (
        <Link href={`/design/${prev.slug}`} className="mr-auto flex max-w-1/2 items-center">
          <Caret points="7.3,14.7 2.5,8 7.3,1.2" className="pr-[25px]" />
          <span className="sr-only">Previous: </span>
          <h2 className="reveal fluid-[2.3] font-heading leading-[1em] font-semibold">{prev.title}</h2>
        </Link>
      )}
      {next && (
        <Link href={`/design/${next.slug}`} className="ml-auto flex max-w-1/2 items-center text-right">
          <span className="sr-only">Next: </span>
          <h2 className="reveal fluid-[2.3] font-heading leading-[1em] font-semibold">{next.title}</h2>
          <Caret points="1.6,1.2 6.5,7.9 1.6,14.7" className="pl-[25px]" />
        </Link>
      )}
    </nav>
  );
}

function Caret({ points, className }: { points: string; className: string }) {
  return (
    <svg viewBox="0 0 9 16" aria-hidden className={`box-content h-[32px] w-[18px] shrink-0 ${className}`}>
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth={1} strokeMiterlimit={10} />
    </svg>
  );
}
