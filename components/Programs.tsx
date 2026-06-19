"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { PROGRAMS } from "@/lib/data";

export default function Programs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // pill expands as the intro scrolls through center
        gsap.fromTo(
          ".programs__pill",
          { scale: 0.55, borderRadius: 999 },
          {
            scale: 1,
            borderRadius: 26,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".programs__intro",
              start: "top 80%",
              end: "top 30%",
              scrub: true,
            },
          }
        );

        gsap.from(".programs__intro .section-title", {
          autoAlpha: 0,
          y: 40,
          duration: 0.8,
          scrollTrigger: { trigger: ".programs__intro", start: "top 70%" },
        });

        // chapters reveal one by one with a soft masked wipe
        gsap.from(".prog", {
          autoAlpha: 0,
          yPercent: 9,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.95,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: ".programs__grid", start: "top 80%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="programs" id="programs" aria-label="Programs">
      <div className="wrap programs__intro">
        <span className="programs__pill">Beyond memberships</span>
        <h2 className="section-title section-title--light" data-rm-show>
          Training built
          <br />
          for every mission.
        </h2>
        <p className="programs__sub lede">
          From one-on-one coaching to schools, organizations, and security teams — RCC builds
          programs around the people in the room.
        </p>
      </div>

      <div className="wrap programs__grid">
        {PROGRAMS.map((p) => (
          <article key={p.id} className="prog molded" data-rm-show>
            <div className="prog__img">
              <Image src={p.image} alt="" fill sizes="(max-width:900px) 100vw, 33vw" style={{ objectFit: "cover" }} />
            </div>
            <div className="prog__body">
              <h3>{p.name}</h3>
              <p>{p.blurb}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
