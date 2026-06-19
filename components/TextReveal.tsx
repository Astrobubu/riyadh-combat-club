"use client";

import { useRef } from "react";
import { gsap, SplitText, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Global GSAP line-reveal for any heading marked with [data-reveal].
 * Splits into masked lines and slides each up on scroll-in (once).
 */
export default function TextReveal() {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const splits: SplitText[] = [];

        const build = () => {
          gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
            const split = SplitText.create(el, {
              type: "lines",
              mask: "lines",
              linesClass: "reveal-line",
            });
            splits.push(split);
            gsap.set(split.lines, { yPercent: 115 });
            gsap.to(split.lines, {
              yPercent: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 86%", once: true },
            });
          });
          ScrollTrigger.refresh();
        };

        const fonts = document.fonts?.ready ?? Promise.resolve();
        fonts.then(build).catch(build);

        return () => splits.forEach((s) => s.revert());
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return <span ref={ref} hidden aria-hidden="true" />;
}
