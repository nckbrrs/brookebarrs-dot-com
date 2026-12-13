"use client";

import { useEffect } from "react";

// Shows each .reveal element the first time it scrolls into view (the transition lives in
// globals.css). One observer for the whole page, so the pieces themselves can stay server-rendered.
export function RevealOnScroll() {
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
  }, []);
  return null;
}
