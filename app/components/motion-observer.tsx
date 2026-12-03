"use client";

import { useEffect } from "react";

/**
 * Reveals [data-reveal] and [data-draw] elements as they enter the viewport.
 * Only elements still below the fold are hidden first, see globals.css.
 */
export default function MotionObserver({ pathname }: { pathname: string }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.inview = "true";
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    document
      .querySelectorAll<HTMLElement>("[data-reveal], [data-draw]")
      .forEach((element) => {
        if (element.getBoundingClientRect().top > window.innerHeight * 0.9) {
          element.dataset.inview = "false";
          observer.observe(element);
        }
      });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
