"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const PRELOADER_DONE = "rccPreloaderDone";
const PRELOADER_EVENT = "rcc:preloader:done";

function waitForWindowLoad() {
  if (document.readyState === "complete") {
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    window.addEventListener("load", () => resolve(), { once: true });
  });
}

function waitForFonts() {
  return document.fonts?.ready.then(() => undefined).catch(() => undefined) ?? Promise.resolve();
}

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      let killed = false;
      const markReady = () => {
        if (document.documentElement.dataset[PRELOADER_DONE] === "true") return;
        document.documentElement.dataset[PRELOADER_DONE] = "true";
        window.dispatchEvent(new Event(PRELOADER_EVENT));
      };

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const id = window.setTimeout(() => {
          gsap.set(el, { autoAlpha: 0, display: "none" });
          markReady();
        }, 30);

        return () => window.clearTimeout(id);
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const bar = el.querySelector(".preloader__bar-fill");
        const mark = el.querySelector(".preloader__mark");

        gsap.set(el, { autoAlpha: 1, yPercent: 0 });
        gsap.set(mark, { autoAlpha: 1, y: 0, scale: 1 });
        gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });

        const progress = gsap.to(bar, {
          scaleX: 0.86,
          duration: 1.6,
          ease: "power2.out",
        });

        Promise.all([waitForWindowLoad(), waitForFonts()]).then(() => {
          window.setTimeout(() => {
            if (killed) return;

            progress.kill();
            gsap
              .timeline({
                defaults: { ease: "power3.inOut" },
                onComplete: () => {
                  gsap.set(el, { display: "none" });
                  markReady();
                },
              })
              .to(bar, { scaleX: 1, duration: 0.28, ease: "power2.out" })
              .to(mark, { y: -18, autoAlpha: 0, duration: 0.36 }, "-=0.04")
              .to(el, { yPercent: -100, duration: 0.72 }, "-=0.08");
          }, 220);
        });

        return () => {
          killed = true;
          progress.kill();
        };
      });

      return () => {
        killed = true;
        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <div ref={root} className="preloader" aria-label="Loading Riyadh Combat Club" role="status">
      <div className="preloader__inner">
        <span className="preloader__mark" aria-hidden="true" />
        <div className="preloader__bar" aria-hidden="true">
          <span className="preloader__bar-fill" />
        </div>
      </div>
    </div>
  );
}
