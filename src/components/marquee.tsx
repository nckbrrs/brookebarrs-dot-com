"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";

// A line of text that scrolls forever along a wave. It reproduces Squarespace's "scrolling" block,
// down to its constants, so it moves and sits exactly where the old one did: the text rides an SVG
// path of smooth S-curves, and sliding the textPath's startOffset makes it scroll.

const BASELINE = 0.662; // where the text's baseline sits, as a share of its line height
const NUDGE = 0.1; // the whole svg sits this share of a line lower
const ASCENDER = 0.05; // and the path this much lower again
const SPEED = 60; // px a second: Squarespace moved one px a frame, at 60fps

type Props = {
  items: string[];
  /** How far apart the wave's crests are, 1–10. 0 intensity is a straight line. */
  waveFrequency?: number;
  /** How tall the wave is, in px. */
  waveIntensity?: number;
  direction?: "left" | "right";
  /** Multiplies SPEED. */
  speed?: number;
  /** Space after each item, in em. */
  spacing?: number;
  className?: string;
};

export function Marquee({
  items,
  waveFrequency = 1,
  waveIntensity = 0,
  direction = "left",
  speed = 1,
  spacing = 0.4,
  className,
}: Props) {
  const pathId = useId();
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const textPath = useRef<SVGTextPathElement>(null);
  const measure = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = { root: root.current, svg: svg.current, path: path.current, textPath: textPath.current, measure: measure.current };
    if (!els.root || !els.svg || !els.path || !els.textPath || !els.measure) return;
    const { svg: svgEl, path: pathEl, textPath: textEl, measure: measureEl } = els;
    const rootEl = els.root;

    // Distance between a crest and the next trough. Squarespace maps frequency onto 250–1000px.
    const half = 250 + (1000 - 250) * Math.min(0.1 * waveFrequency, 1);
    let loop = 1; // width of one run of the items, spacing included
    let offset = 0;

    function layout() {
      const width = Math.max(rootEl.clientWidth, 50);
      const itemEls = Array.from(measureEl.children) as HTMLElement[];
      const lineHeight = itemEls[0]?.clientHeight ?? 0;
      loop = Math.max(measureEl.clientWidth, 50);

      // The wave: start one half-wave off the left edge and run one past the right.
      const y = lineHeight * BASELINE;
      const steps = Math.ceil((width + 2 * half) / half) + 1;
      let d = `M${-half},${y}`;
      for (let i = 0; i < steps; i++) {
        const x = -half + i * half;
        const yy = y + (i % 2 === 0 ? 0 : waveIntensity);
        d += i === 0 ? ` L${x},${yy}` : ` S${x - half * 0.333},${yy} ${x},${yy}`;
      }
      pathEl.setAttribute("d", d);
      pathEl.parentElement?.setAttribute("transform", `translate(0, ${lineHeight * ASCENDER})`);
      svgEl.style.height = `${lineHeight + waveIntensity}px`;
      svgEl.style.transform = `translateY(${lineHeight * NUDGE}px)`;

      // Lay enough runs of the items end to end to cover the path, plus one to scroll into.
      const widths = itemEls.map((el) => el.clientWidth + parseFloat(getComputedStyle(el).marginRight));
      const runs = Math.ceil((pathEl.getTotalLength() + loop) / loop);
      const spans: string[] = [];
      let x = 0;
      for (let r = 0; r < runs; r++)
        items.forEach((text, i) => {
          spans.push(`<tspan x="${x}">${escape(text)}</tspan>`);
          x += widths[i];
        });
      textEl.innerHTML = spans.join("");
    }

    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(rootEl);
    observer.observe(measureEl);
    document.fonts.ready.then(layout);

    // Left means the text travels left: the offset into the path grows.
    const sign = direction === "left" ? 1 : -1;
    let frame = 0;
    let last: number | undefined;
    function tick(now: number) {
      if (last !== undefined) offset += sign * speed * SPEED * ((now - last) / 1000);
      last = now;
      const shift = ((offset % loop) + loop) % loop;
      textEl.setAttribute("startOffset", String(-shift));
      frame = requestAnimationFrame(tick);
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    function start() {
      cancelAnimationFrame(frame);
      last = undefined;
      if (!reduced.matches) frame = requestAnimationFrame(tick);
    }
    start();
    reduced.addEventListener("change", start);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", start);
    };
  }, [items, waveFrequency, waveIntensity, direction, speed]);

  return (
    <div ref={root} className={cn("relative flex w-full items-center overflow-hidden", className)}>
      <span className="sr-only">{items.join(" ")}</span>
      {/* Measured, never seen: how wide each item is in the real font. */}
      <div ref={measure} aria-hidden className="invisible absolute flex w-max leading-[1.4]">
        {items.map((text, i) => (
          <span key={i} className="shrink-0 whitespace-nowrap" style={{ marginRight: `${spacing}em` }}>
            {text}
          </span>
        ))}
      </div>
      <svg ref={svg} aria-hidden fill="currentColor" className="block h-0 w-full overflow-visible leading-[1.4]">
        <g>
          <path ref={path} id={pathId} fill="none" />
        </g>
        <text>
          <textPath ref={textPath} href={`#${pathId}`} />
        </text>
      </svg>
    </div>
  );
}

function escape(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}
