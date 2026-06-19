"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useModals } from "./ModalProvider";

const LINKS = [
  ["Classes", "#classes"],
  ["Branches", "#branches"],
  ["Programs", "#programs"],
  ["Coaches", "#coaches"],
  ["Join", "#join"],
] as const;

export default function Nav() {
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const { openBooking } = useModals();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(nav.current, {
          y: -90,
          autoAlpha: 0,
          duration: 0.9,
          delay: 0.2,
          ease: "power3.out",
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(nav.current, { autoAlpha: 1, y: 0 });
      });

      // Solidify the bar after scrolling past the hero top.
      const setStuck = (scroll: number) =>
        nav.current?.toggleAttribute("data-stuck", scroll > 80);
      setStuck(window.scrollY);
      ScrollTrigger.create({
        start: 80,
        onRefresh: (self) => setStuck(self.scroll()),
        onUpdate: (self) => setStuck(self.scroll()),
      });

      return () => mm.revert();
    },
    { scope: nav }
  );

  return (
    <header ref={nav} className="nav" data-rm-show>
      <a href="#top" className="nav__brand" aria-label="Riyadh Combat Club home">
        <Image src="/logoRCC.svg" alt="" width={52} height={45} className="nav__logo" priority />
        <span className="nav__word">
          <span className="nav__word-red">RIYADH</span>
          <span className="nav__word-dim"> COMBAT CLUB</span>
        </span>
      </a>

      <nav className="nav__links" aria-label="Primary">
        {LINKS.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>

      <button type="button" className="btn btn--red nav__cta" onClick={() => openBooking()}>
        Book a free trial
      </button>

      <button
        className="nav__burger"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span /><span /><span />
      </button>

      <div
        className={`nav__sheet${open ? " is-open" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      >
        {LINKS.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
        <button
          type="button"
          className="btn btn--red"
          onClick={() => {
            openBooking();
            setOpen(false);
          }}
        >
          Book a free trial
        </button>
      </div>
    </header>
  );
}
