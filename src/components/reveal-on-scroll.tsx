"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Shows each .reveal element the first time it scrolls into view (the transition lives in
// globals.css). One observer for the whole page, so the pieces themselves can stay server-rendered.
// It lives in the layout, which stays mounted between pages, so it looks again on every navigation.
export function RevealOnScroll() {
  const pathname = usePathname();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-shown", "");
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll(".reveal:not([data-shown])").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
