"use client";

import { useRef } from "react";
import { gsap, ScrollSmoother, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * ScrollSmoother wrapper. Provides the required #smooth-wrapper / #smooth-content
 * structure. ScrollTrigger pins inside child sections work normally within it.
 * Smoothing is disabled for users who prefer reduced motion.
 * Also handles animated smooth-scroll for in-page anchor links (#branches etc.).
 */
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const wrapper = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      let smoother: ScrollSmoother | undefined;

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        smoother = ScrollSmoother.create({
          wrapper: "#smooth-wrapper",
          content: "#smooth-content",
          smooth: 1.15,
          effects: true,
          normalizeScroll: true,
        });
        return () => smoother?.kill();
      });

      // Animated scroll to any in-page anchor (works with or without smoother).
      const onClick = (e: MouseEvent) => {
        const link = (e.target as HTMLElement)?.closest?.(
          'a[href^="#"]'
        ) as HTMLAnchorElement | null;
        if (!link) return;
        const id = link.getAttribute("href");
        if (!id || id === "#" || id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        if (smoother) {
          smoother.scrollTo(target, true, "top 84px");
        } else {
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          const y =
            (target as HTMLElement).getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
        }
      };
      document.addEventListener("click", onClick);

      return () => {
        document.removeEventListener("click", onClick);
        mm.revert();
        ScrollTrigger.refresh();
      };
    },
    { scope: wrapper }
  );

  return (
    <div id="smooth-wrapper" ref={wrapper}>
      <div id="smooth-content">{children}</div>
    </div>
  );
}
