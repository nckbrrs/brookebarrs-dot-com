"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact, nav } from "@/content/links";
import { cn } from "@/lib/utils";

// Sticks to the top, and slides away once the page is scrolled past the first 10px, whichever way
// you're scrolling; it comes back only near the top, as on the old site. Sticky rather than fixed
// so it keeps its own space at the top of the page, and the first section starts below it.
export function Header() {
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function onScroll() {
      setHidden(window.scrollY > 10);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Publishes the exact height as --header-height (see globals.css), which changes with the width.
  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--header-height", `${header.offsetHeight}px`);
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      ref={ref}
      className={cn(
        "sticky top-0 z-50 bg-bone px-[9vw] py-[1.2vw] leading-[1em] transition-[translate] duration-140 ease-[ease-in-out]",
        "header-mobile:p-[6vw]",
        hidden && !open && "-translate-y-full",
      )}
    >
      {/* Off screen until focused. On the old site it also sat on its own line, pushing the header
          down by one line of it; kept inline here so the header keeps that height. */}
      <a
        href="#page"
        className="fluid-[1.3] petal-button relative -left-[999em] bg-coral font-heading text-bone [--petal-border:var(--color-bone)] focus:left-0"
      >
        Skip to Content
      </a>

      {/* Desktop */}
      <div className="flex items-center header-mobile:hidden">
        <Link href="/" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element -- a 14KB logo needs no optimizing */}
          <img src="/images/logo-dark.png" alt="Brooke Barrs" width={1000} height={172} className="h-[50px] w-auto max-w-full" />
        </Link>
        {/* When the nav runs out of room it wraps onto a second line, right-aligned, as before. */}
        <nav className="ml-auto min-w-0 pl-[2.6vw]">
          <ul className="flex flex-wrap justify-end">
            {nav.map((link, i) => (
              <li key={link.href} className={cn("flex", i > 0 && "ml-[1.9vw]")}>
                <Link
                  href={link.href}
                  className={cn(
                    "fluid-[0.9] relative py-[0.1em] leading-[2em] tracking-[0.16em] uppercase after:absolute after:bottom-[0.1em] after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-600 after:ease-flex hover:after:origin-left hover:after:scale-x-100",
                    // The page you're on, or one inside it, keeps its underline.
                    (pathname === link.href || pathname.startsWith(`${link.href}/`)) && "after:scale-x-100",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href={contact.href} className="fluid-[1.3] petal-button ml-[2.6vw] inline-block bg-coral text-bone [--petal-border:var(--color-bone)]">
          {contact.label}
        </Link>
      </div>

      {/* Mobile */}
      <div className="hidden items-center header-mobile:flex">
        <div className="mr-auto">
          <Link href="/" className="inline-block" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element -- a 7KB logo needs no optimizing */}
            <img src="/images/logo-mobile.png" alt="Brooke Barrs" width={581} height={100} className="h-[30px] w-auto" />
          </Link>
        </div>
        <button
          type="button"
          aria-label={open ? "Close Menu" : "Open Menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="relative z-10 ml-[3px] block px-1.5 py-px"
        >
          <span className="relative block size-[35px]">
            <span
              className={cn(
                "absolute inset-x-0 top-0 bottom-0 m-auto h-0.5 bg-navy transition-transform duration-250 ease-[cubic-bezier(0.2,0.6,0.3,1)]",
                open ? "ml-0 w-[80%] translate-x-[3.5px] -rotate-135" : "-translate-y-[5.5px]",
              )}
            />
            <span
              className={cn(
                "absolute inset-x-0 top-0 bottom-0 m-auto h-0.5 bg-navy transition-transform duration-250 ease-[cubic-bezier(0.2,0.6,0.3,1)]",
                open ? "ml-0 w-[80%] translate-x-[3.5px] rotate-135" : "translate-y-[5.5px]",
              )}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 -z-10 flex flex-col items-center bg-bone pt-[calc(12vw+62px)] transition-[opacity,visibility] duration-[400ms,600ms] ease-[cubic-bezier(0.4,0,0.2,1)]",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav className="flex flex-1 items-center">
          {/* Letter spacing is set against this list's size, so it stays put as the links' size changes. */}
          <ul className="flex flex-col items-center text-[1.2em] tracking-[0.16em] uppercase">
            {nav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="mx-[5vw] my-[4.3vw] block text-[8.5vw] leading-none min-[576px]:text-[6.6vw] min-[768px]:text-[6vw]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href={contact.href}
          onClick={() => setOpen(false)}
          className="petal-button mt-[4vw] mb-[6vw] inline-block min-w-[210px] bg-coral text-center text-[19.2px] text-bone capitalize [--petal-border:var(--color-bone)]"
        >
          {contact.label}
        </Link>
      </div>
    </header>
  );
}
