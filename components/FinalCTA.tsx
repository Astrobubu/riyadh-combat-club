"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { CLASSES } from "@/lib/data";
import { triggerNearestBranchLookup } from "@/lib/branchLocation";
import { useModals } from "./ModalProvider";

const GHOST = [...CLASSES.map((c) => c.name.toUpperCase()), "RCC"].join("  ·  ") + "  ·  ";

export default function FinalCTA() {
  const root = useRef<HTMLElement>(null);
  const { openBooking } = useModals();

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".final__content > *", {
          y: 28,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".final__shell",
            start: "top 72%",
          },
        });
        gsap.from(".final__cutout", {
          y: 26,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".final__shell",
            start: "top 72%",
          },
        });

        // background scales subtly + ghost text drifts
        gsap.to(".final__bg", {
          scale: 1.12,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.to(".final__ghost", {
          xPercent: -30,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([".final__content > *", ".final__cutout", ".final__bg", ".final__ghost"], {
          clearProps: "transform,opacity,visibility",
        });
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="final" id="final" aria-label="Start training with RCC">
      <div className="wrap">
        <div className="shell final__shell">
          <div className="final__bg">
            <Image src="/images/cta-bg.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
          </div>
          <div className="final__scrim" />
          <div className="final__ghost" aria-hidden="true">
            {GHOST}
            {GHOST}
          </div>

          <div className="final__content">
            <p className="eyebrow eyebrow--light final__eyebrow" data-rm-show>
              06 — Step onto the mat
            </p>
            <h2 className="final__title" data-rm-show>
              Find your branch.
              <br />
              Choose your discipline.
              <br />
              Start training.
            </h2>
            <div className="final__actions" data-rm-show>
              <button type="button" className="btn btn--red btn--lg" onClick={() => openBooking()}>
                Book free trial
              </button>
              <a href="#branches" className="btn btn--ghost-light btn--lg" onClick={triggerNearestBranchLookup}>
                Find nearest branch
              </a>
              <a href="#classes" className="btn btn--ghost-light btn--lg">
                View all classes
              </a>
            </div>
          </div>

          <div className="final__cutout molded" data-rm-show>
            <span className="cut-stat__num">9</span>
            <span className="cut-stat__lbl">branches and counting. Endless, ongoing expansion</span>
            <span className="notch notch--tl" style={{ "--surface": "var(--carbon-2)" } as React.CSSProperties} />
          </div>
        </div>
      </div>
    </section>
  );
}
