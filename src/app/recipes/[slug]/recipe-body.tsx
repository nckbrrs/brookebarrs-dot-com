import type { ReactNode } from "react";
import Image from "next/image";
import { Marked } from "marked";
import parse, { domToReact, Element, type DOMNode, type HTMLReactParserOptions } from "html-react-parser";
import { Gallery } from "./gallery";

// Turns a recipe's Markdown (see src/content/recipes/README.md) into the post body. Marked writes
// HTML; html-react-parser turns it into React so photos become next/image, a paragraph of several
// photos becomes a gallery, and <mark>s get their hand-drawn shapes.

const marked = new Marked({
  renderer: {
    // A photo's size rides in its title: ![](/images/recipes/x/y.jpg "1500x1200").
    image({ href, title, text }) {
      const [width, height] = (title ?? "").split("x");
      return `<img src="${href}" alt="${text}" width="${width}" height="${height}">`;
    },
    // Links out open in a new tab, as they did.
    link({ href, tokens }) {
      const external = /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${href}"${external}>${this.parser.parseInline(tokens)}</a>`;
    },
  },
});

type Img = { src: string; alt: string; width: number; height: number };

function img(el: Element): Img {
  const { src, alt = "", width, height } = el.attribs;
  if (!+width || !+height) throw new Error(`Recipe photo ${src} needs its size, like ![](${src} "1500x1000")`);
  return { src, alt, width: +width, height: +height };
}

const isImg = (n: DOMNode): n is Element => n instanceof Element && n.name === "img";
const isBlank = (n: DOMNode) => n.type === "text" && !("data" in n && n.data.trim());

// The post's first photo is above the fold, so it loads first.
function opensPost(el: Element) {
  for (let prev = el.prev as DOMNode | null; prev; prev = prev.prev as DOMNode | null)
    if (prev instanceof Element && (prev.name === "figure" || (prev.children as DOMNode[]).some(isImg))) return false;
  return !el.parent;
}

const options: HTMLReactParserOptions = {
  replace(node) {
    if (!(node instanceof Element)) return;
    const kids = node.children as DOMNode[];
    if (node.name === "figure" && node.attribs.class === "overlap") return <Overlap node={node} preload={opensPost(node)} />;
    if (node.name === "p" && kids.some(isImg) && kids.every((n) => isImg(n) || isBlank(n))) {
      const photos = kids.filter(isImg).map(img);
      if (photos.length > 1) return <Gallery photos={photos} />;
      return (
        <Image {...photos[0]} alt={photos[0].alt} preload={opensPost(node)} sizes="(max-width: 767px) 88vw, 41vw" className="photo my-[34px] block h-auto w-full rounded-[5px]" />
      );
    }
    if (node.name === "mark") return <Highlight shape={node.attribs.class}>{domToReact(kids, options)}</Highlight>;
  },
};

export function RecipeBody({ markdown }: { markdown: string }) {
  return (
    <div
      className={[
        "pb-[17px] [&>:first-child]:mt-0 [&>:last-child]:mb-0",
        "[&_p]:my-4 [&_strong]:font-bold",
        "[&_h3]:heading-[2.3] [&_h3]:fluid-[2.3] [&_h3]:my-8 [&_h4]:heading-[1.5] [&_h4]:fluid-[1.5] [&_h4]:my-8",
        "[&_ol]:my-[1em] [&_ol]:list-decimal [&_ol]:pl-10 [&_ul]:my-[1em] [&_ul]:list-disc [&_ul]:pl-10 [&_li_ol]:my-[0.5em] [&_li_ul]:my-[0.5em] [&_ul_ul]:list-[circle]",
        "[&_li]:my-[0.5em] [&_li_p]:my-[0.5em]",
        // The old site boxed each photo separately from the text, so a list right after one keeps
        // its first item's top margin instead of it merging into the photo's.
        "[&_.photo+ol]:flow-root [&_.photo+ul]:flow-root",
        "[&_.periwinkle]:text-periwinkle [&_.coral]:text-coral [&_.indent]:ml-10",
        "[&_a:not(.button)]:bg-[linear-gradient(black,black)] [&_a:not(.button)]:bg-[length:100%_1px] [&_a:not(.button)]:bg-bottom-left [&_a:not(.button)]:bg-no-repeat [&_a:not(.button)]:text-black",
        // A button: a link with class="button", alone in its paragraph.
        "[&_p:has(>.button)]:my-[34px] [&_p:has(>.button)]:text-center",
        "[&_.button]:fluid-[1.25] [&_.button]:petal-button [&_.button]:inline-block [&_.button]:bg-periwinkle [&_.button]:text-bone [&_.button]:[--petal-border:var(--color-bone)]",
      ].join(" ")}
    >
      {parse(marked.parse(markdown, { async: false }), options)}
    </div>
  );
}

// Squarespace's "highlight" shapes, drawn behind the text. Each path is the one the old site drew
// around a 24px word, stretched to fit whatever it marks.
const shapes: Record<string, { viewBox: string; d: string }> = {
  underline: {
    viewBox: "0 0 177 33",
    d: "M0,32.67 c22.125,-0.9075 44.25,-2.805 88.5,-3.63 c44.25,-0.825 67.26,0 88.5,0.33 c4.248,0.066 -3.363,0.9405 -3.54,0.99",
  },
  wave: {
    viewBox: "0 0 72 33",
    d: "M0,32.01 c1.5,-0.9 3,-3.6 6,-3.6 c3,0 3,3.6 6,3.6 c3,0 3,-3.6 6,-3.6 c3,0 3,3.6 6,3.6 c3,0 3,-3.6 6,-3.6 c3,0 3,3.6 6,3.6 c3,0 3,-3.6 6,-3.6 c3,0 3,3.6 6,3.6 c3,0 3,-3.6 6,-3.6 c3,0 3,3.6 6,3.6 c3,0 3,-3.6 6,-3.6 c3,0 4.5,2.7 6,3.6",
  },
  circle: {
    viewBox: "0 0 72 33",
    d: "M22.2,35.85 C40.968,37.742 82,35.42 82,17.36 C82,2.095 54.952,0 35.632,0 S-9.08,2.095 -9.08,16.844 S12.172,39.677 58.08,37.742",
  },
};

function Highlight({ shape, children }: { shape: string; children: ReactNode }) {
  const s = shapes[shape];
  return (
    <span className="relative isolate">
      {s && (
        <svg viewBox={s.viewBox} preserveAspectRatio="none" aria-hidden className="absolute top-0 -left-[2px] -z-1 h-full w-[calc(100%+4px)] overflow-visible">
          <path d={s.d} fill="none" stroke="var(--color-teal)" strokeWidth="0.1em" strokeLinecap="square" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
      {children}
    </span>
  );
}

// The welcome post's photo: a rounded-square crop on the right, with its title beside it (below it on
// phones, tucked up over the photo's bottom edge).
function Overlap({ node, preload }: { node: Element; preload: boolean }) {
  const find = (el: Element, name: string): Element | undefined => {
    for (const n of el.children as DOMNode[]) {
      if (!(n instanceof Element)) continue;
      if (n.name === name) return n;
      const found = find(n, name);
      if (found) return found;
    }
  };
  const photo = find(node, "img");
  const caption = find(node, "figcaption");
  return (
    <figure className="relative my-[34px] md:flex md:items-center">
      {photo && (
        <div className="relative aspect-square w-full [clip-path:url(#tv)] md:ml-auto md:w-[55%]">
          <Image src={img(photo).src} alt={img(photo).alt} fill preload={preload} sizes="(max-width: 767px) 88vw, 23vw" className="object-cover" />
          <div className="absolute inset-0 bg-periwinkle opacity-10" />
        </div>
      )}
      <svg width="0" height="0" className="absolute">
        <clipPath id="tv" clipPathUnits="objectBoundingBox">
          <path d="M0.5,0 C0.768,0,0.894,0.056,0.919,0.081 C0.944,0.106,1,0.242,1,0.505 C1,0.768,0.947,0.891,0.919,0.919 C0.891,0.947,0.768,1,0.5,1 C0.202,1,0.11,0.948,0.081,0.919 C0.052,0.89,0,0.768,0,0.5 C0,0.232,0.053,0.109,0.081,0.081 C0.109,0.053,0.232,0,0.5,0" />
        </clipPath>
      </svg>
      {caption && (
        <figcaption className="relative px-[4%] md:absolute md:inset-y-0 md:left-0 md:flex md:w-1/2 md:flex-col md:justify-center md:px-[4.5%] [&_h2]:heading-[3.3] [&_h2]:fluid-[3.3] [&_h2]:-mt-[0.55em] [&_h2]:mb-0 [&_h2]:w-fit [&_h2]:bg-bone [&_h2]:leading-[1.5] md:[&_h2]:mt-0 [&_h4]:mt-[0.45em] [&_h4]:mb-0">
          {domToReact(caption.children as DOMNode[], options)}
        </figcaption>
      )}
    </figure>
  );
}
