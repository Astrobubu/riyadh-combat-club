"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { BOOKING_URL, JOIN_STEPS } from "@/lib/data";
import { useModals } from "./ModalProvider";

export default function Join() {
  const root = useRef<HTMLElement>(null);
  const { openBooking } = useModals();

  useGSAP(
    () => {
      const steps = gsap.utils.toArray<HTMLElement>(".step");
      const setLit = (count: number) => {
        steps.forEach((step, i) => step.classList.toggle("is-lit", i < count));
      };

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        setLit(0);

        gsap.fromTo(
          ".join__line-fill",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".join__steps",
              start: "top 70%",
              end: "bottom 70%",
              scrub: true,
              onUpdate: (self) => setLit(Math.min(steps.length, Math.floor(self.progress * steps.length + 0.0001))),
              onRefresh: (self) => setLit(Math.min(steps.length, Math.floor(self.progress * steps.length + 0.0001))),
            },
          }
        );

        // CTA appears only after the final step
        gsap.from(".join__cta", {
          y: 28,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".step:last-child", start: "top 60%" },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".join__line-fill", { scaleX: 1 });
        setLit(steps.length);
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="join" id="join" aria-label="How to join Riyadh Combat Club">
      <div className="wrap join__head">
        <p className="eyebrow">05 Start training</p>
        <h2 className="section-title">
          Four steps to
          <br />
          your first round.
        </h2>
      </div>

      <div className="wrap join__flow">
        <div className="join__line" aria-hidden="true">
          <span className="join__line-fill" />
        </div>
        <ol className="join__steps">
          {JOIN_STEPS.map((s) => (
            <li key={s.n} className="step molded" data-rm-show>
              <span className="step__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="wrap join__cta" data-rm-show>
        <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn btn--red btn--lg">
          Join through Tamarran
        </a>
        <button type="button" className="btn btn--ghost btn--lg" onClick={() => openBooking()}>
          Book a free trial
        </button>
      </div>
    </section>
  );
}
