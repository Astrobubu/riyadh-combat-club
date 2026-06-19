"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { CLASSES } from "@/lib/data";
import { DisciplineIcon } from "./ClassIcons";
import { useModals } from "./ModalProvider";

export default function Classes() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { openBooking } = useModals();

  // Active image is driven purely by React state + CSS crossfade — robust,
  // no GSAP timing/revert, never flashes back to the first image.
  const c = CLASSES[active];

  return (
    <section ref={root} className="disc2" id="classes" aria-label="Classes and disciplines">
      <div className="wrap disc2__head">
        <p className="eyebrow eyebrow--light">02 Disciplines</p>
        <h2 className="section-title section-title--light" data-reveal>
          Six disciplines.
          <br />
          Pick where you start.
        </h2>
      </div>

      <div className="wrap disc2__grid">
        <ul className="disc-list" role="tablist" aria-label="Disciplines">
          {CLASSES.map((cls, i) => (
            <li key={cls.id}>
              <button
                type="button"
                role="tab"
                aria-selected={active === i}
                className={`disc-row${active === i ? " is-active" : ""}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="disc-ico">
                  <DisciplineIcon id={cls.id} />
                </span>
                <span className="disc-row__text">
                  <span className="disc-row__name">{cls.name}</span>
                  <span className="disc-row__tag">{cls.tag}</span>
                </span>
                <span className="disc-row__arrow" aria-hidden="true">→</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="disc-stage shell">
          {CLASSES.map((cls, i) => (
            <div key={cls.id} className={`disc-img${i === active ? " is-active" : ""}`}>
              <Image
                src={cls.image}
                alt={cls.name}
                fill
                sizes="58vw"
                draggable={false}
                style={{ objectFit: "cover" }}
              />
            </div>
          ))}
          <div className="disc-stage__scrim" />

          <div className="disc-detail">
            <div className="disc-detail__inner" key={active}>
              <p className="disc-detail__no">
                {String(active + 1).padStart(2, "0")} / {String(CLASSES.length).padStart(2, "0")}
              </p>
              <h3 className="disc-detail__name">{c.name}</h3>
              <p className="disc-detail__desc">{c.description}</p>
              <dl className="disc-detail__meta">
                <div>
                  <dt>For</dt>
                  <dd>{c.who}</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>{c.focus}</dd>
                </div>
              </dl>
              <button
                type="button"
                className="btn btn--red btn--sm"
                onClick={() => openBooking({ className: c.name })}
              >
                Book a free class
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
