"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

const TEXT =
  "Riyadh Combat Club teaches martial arts for every level, from first-time beginners to serious athletes, through structured training, professional coaching, and a community built around discipline.";

export default function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Eyebrow fade-in
        gsap.from(".story .eyebrow", {
          autoAlpha: 0,
          y: 16,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });

        const split = SplitText.create(".story__text", { type: "words" });
        const last = split.words[split.words.length - 1];

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "center 90%",
            end: "center 15%",
            scrub: 0.6,
          },
        });
        tl.from(split.words, {
          color: "var(--grey-dim)",
          duration: 0.3,
          ease: "none",
          stagger: 0.05,
        }).to(last, { color: "var(--rcc-red)", duration: 0.3, ease: "none" }, ">-0.05");

        // background simply fades in once (no drifting fade-out)
        gsap.fromTo(
          ".story__bg",
          { autoAlpha: 0.08, yPercent: -4 },
          {
            autoAlpha: 0.3,
            yPercent: 0,
            duration: 1.6,
            ease: "power1.out",
            scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
          }
        );

        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="story" id="story" aria-label="What Riyadh Combat Club is">
      <div className="story__bg">
        <Image src="/images/story-bg.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
      </div>
      <div className="wrap story__inner">
        <p className="eyebrow">01 Who we are</p>
        <p className="story__text">{TEXT}</p>
      </div>
    </section>
  );
}
