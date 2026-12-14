"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

type Photo = { src: string; alt: string; width: number; height: number };

const AUTOPLAY = 2000; // ms per photo, as the old slideshow was set

// The old site's "strip" slideshow: photos side by side at full height, scrolling one at a time on
// their own, with arrows. Swiping works too, since it's a plain scroller.
export function Gallery({ photos }: { photos: Photo[] }) {
  const strip = useRef<HTMLDivElement>(null);

  function step(by: number) {
    const el = strip.current;
    if (!el) return;
    const slides = Array.from(el.children) as HTMLElement[];
    // The photo whose left edge is nearest the current scroll position, then the next one over.
    const current = slides.reduce((best, s, i) => (Math.abs(s.offsetLeft - el.scrollLeft) < Math.abs(slides[best].offsetLeft - el.scrollLeft) ? i : best), 0);
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
    const next = by > 0 && atEnd ? 0 : (current + by + slides.length) % slides.length;
    el.scrollTo({ left: slides[next].offsetLeft, behavior: "smooth" });
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => step(1), AUTOPLAY);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="photo relative my-[34px] aspect-[100/55.44]">
      <div ref={strip} className="flex size-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]">
        {photos.map((photo) => (
          <Image key={photo.src} {...photo} alt={photo.alt} sizes="30vw" className="h-full w-auto max-w-none shrink-0 snap-start" />
        ))}
      </div>
      {([-1, 1] as const).map((by) => (
        <button
          key={by}
          type="button"
          aria-label={by < 0 ? "Previous Slide" : "Next Slide"}
          onClick={() => step(by)}
          className={`absolute top-1/2 flex h-[60px] w-[44px] -translate-y-1/2 items-center justify-center bg-black/12 text-white transition-colors duration-200 hover:bg-black/25 ${by < 0 ? "left-0" : "right-0"}`}
        >
          <svg viewBox="0 0 9 16" className="h-[24px] w-[14px]" aria-hidden>
            <polyline fill="none" stroke="currentColor" strokeWidth="1.5" points={by < 0 ? "7.3,14.7 2.5,8 7.3,1.2" : "1.6,1.2 6.5,7.9 1.6,14.7"} />
          </svg>
        </button>
      ))}
    </div>
  );
}
