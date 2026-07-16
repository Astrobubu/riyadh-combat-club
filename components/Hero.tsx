"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { HERO_SLIDES, BRANCHES, CLASSES } from "@/lib/data";
import { triggerNearestBranchLookup } from "@/lib/branchLocation";
import { useModals } from "./ModalProvider";

const TICKER = BRANCHES.map((b) => b.name.toUpperCase());
const PRELOADER_EVENT = "rcc:preloader:done";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [preloaderReady, setPreloaderReady] = useState(false);
  const { openBooking } = useModals();

  useEffect(() => {
    if (document.documentElement.dataset.rccPreloaderDone === "true") {
      setPreloaderReady(true);
      return;
    }

    const onReady = () => setPreloaderReady(true);
    window.addEventListener(PRELOADER_EVENT, onReady, { once: true });

    return () => window.removeEventListener(PRELOADER_EVENT, onReady);
  }, []);

  useGSAP(
    () => {
      if (!preloaderReady) return;

      const slides = gsap.utils.toArray<HTMLElement>(".hero__slide");
      const base = slides[0];
      const overlays = slides.slice(1);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Clean slide-over only — no zoom/scale (that caused the white edge line).
        if (base) {
          gsap.set(base, { autoAlpha: 1, clipPath: "inset(0 0 0 0%)", zIndex: 1, scale: 1 });
        }
        gsap.set(overlays, { autoAlpha: 1, clipPath: "inset(0 0 0 100%)", zIndex: 2, scale: 1 });

        if (overlays.length > 0) {
          const cycle = gsap.timeline({ repeat: -1 });

          overlays.forEach((slide, i) => {
            cycle
              .to({}, { duration: 4 })
              .set(slide, { zIndex: 3, clipPath: "inset(0 0 0 100%)" })
              .to(slide, { clipPath: "inset(0 0 0 0%)", duration: 1.35, ease: "power3.inOut" });

            if (i > 0) {
              cycle.set(overlays[i - 1], { clipPath: "inset(0 0 0 100%)", zIndex: 2 });
            }
          });

          cycle
            .to({}, { duration: 4 })
            .to(overlays[overlays.length - 1], {
              clipPath: "inset(0 100% 0 0)",
              duration: 1.35,
              ease: "power3.inOut",
            })
            .set(overlays, { clipPath: "inset(0 0 0 100%)", zIndex: 2 });
        }

        const shell = root.current!.querySelector(".hero__shell");

        gsap.set(".hero__eyebrow", { autoAlpha: 0 });
        gsap.set([".hero__lede", ".hero__actions"], { autoAlpha: 0, y: 22 });
        gsap.set(".hero__cutout", { autoAlpha: 0 });

        const split = SplitText.create(".hero__title", {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
        });
        gsap.set(split.lines, { yPercent: 115 });

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(shell, { scale: 0.96, autoAlpha: 0, duration: 1.1, ease: "power2.out" })
          .to(".hero__eyebrow", { autoAlpha: 1, duration: 0.6 }, 0.5)
          .to(split.lines, { yPercent: 0, duration: 1, stagger: 0.12 }, 0.55)
          .to(".hero__lede", { autoAlpha: 1, y: 0, duration: 0.7 }, "-=0.5")
          .to(".hero__actions", { autoAlpha: 1, y: 0, duration: 0.7 }, "-=0.5")
          .fromTo(
            ".hero__cutout",
            { autoAlpha: 0, y: 26, clipPath: "inset(0 0 100% 0)" },
            { autoAlpha: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.9, stagger: 0.12, ease: "expo.out" },
            "-=0.5"
          );

        // count-up the stats (proxy object → reliable final value)
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const obj = { v: 0 };
          tl.to(
            obj,
            {
              v: end,
              duration: 1.1,
              ease: "power1.out",
              onUpdate: () => {
                el.textContent = String(Math.round(obj.v));
              },
            },
            "-=0.7"
          );
        });

        return () => split.revert();
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (base) {
          gsap.set(base, { autoAlpha: 1, clipPath: "none", zIndex: 1, scale: 1 });
        }
        gsap.set(overlays, { autoAlpha: 0, clipPath: "none", scale: 1 });
      });

      return () => mm.revert();
    },
    { dependencies: [preloaderReady], scope: root }
  );

  return (
    <section
      ref={root}
      className={`hero${preloaderReady ? "" : " hero--preload"}`}
      id="hero"
      aria-label="Riyadh Combat Club"
    >
      <div className="shell hero__shell">
        <div className="hero__media">
          {HERO_SLIDES.map((src, i) => (
            <div key={src} className={`hero__slide${i === 0 ? " is-base" : ""}`}>
              <Image
                src={src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          ))}
          <div className="hero__scrim" />
        </div>

        {/* quiet branch ticker behind content */}
        <div className="hero__ticker" aria-hidden="true">
          <div className="hero__ticker-track">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </div>
        </div>

        <div className="hero__content">
          <p className="eyebrow eyebrow--light hero__eyebrow" data-rm-show>
            Saudi Arabia · Riyadh & Al-Kharj
          </p>
          <h1 className="hero__title" data-rm-show>
            More than a club.
            <br />A combat sports academy.
          </h1>
          <p className="hero__lede lede hero__lede" data-rm-show>
            Discipline, confidence, self-defense, strength, and community. For beginners,
            kids, adults, athletes, professionals, schools, and security teams.
          </p>
          <div className="hero__actions" data-rm-show>
            <button type="button" className="btn btn--red" onClick={() => openBooking()}>
              Book a free trial
            </button>
            <a href="#classes" className="btn btn--ghost-light">
              View classes
            </a>
          </div>
        </div>

        {/* molded bento cutout cluster — carved into the lower-left */}
        <div className="hero__cluster">
          <div className="hero__cutout hero__cutout--stats molded" data-rm-show>
            <div className="cut-stat">
              <span className="cut-stat__num" data-count="9">9</span>
              <span className="cut-stat__lbl">Branches across<br />Riyadh & Al-Kharj</span>
            </div>
            <div className="cut-stat">
              <span className="cut-stat__num" data-count="6">6</span>
              <span className="cut-stat__lbl">Combat<br />disciplines</span>
            </div>
            <span className="notch notch--tr" style={{ "--surface": "var(--carbon-2)" } as React.CSSProperties} />
            <span className="notch notch--br" style={{ "--surface": "var(--carbon-2)" } as React.CSSProperties} />
          </div>

          <div className="hero__cutout hero__cutout--cats molded" data-rm-show>
            <p className="cut-kicker">Train in</p>
            <ul className="cut-cats">
              {CLASSES.map((c) => (
                <li key={c.id}>{c.name}</li>
              ))}
            </ul>
            <a href="#branches" className="cut-link" onClick={triggerNearestBranchLookup}>
              Find nearest branch →
            </a>
            <span className="notch notch--tl" style={{ "--surface": "var(--carbon-2)" } as React.CSSProperties} />
          </div>
        </div>
      </div>

      <div className="hero__scrollcue" aria-hidden="true">
        <span /> Scroll
      </div>
    </section>
  );
}
