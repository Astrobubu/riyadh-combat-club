"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { BRANCHES } from "@/lib/data";
import { useModals } from "./ModalProvider";

export default function Branches() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { openBooking, openSchedule } = useModals();

  const b = BRANCHES[active];

  return (
    <section ref={root} className="branches" id="branches" aria-label="Branches across Riyadh and Al-Kharj">
      <div className="wrap branches__head">
        <p className="eyebrow">03 Our network</p>
        <h2 className="section-title" data-reveal>
          Nine branches.
          <br />
          One standard of training.
        </h2>
        <p className="branches__hint">Select a branch to explore it.</p>
      </div>

      <div className="wrap branches__layout">
        <ol className="branches__list" role="tablist" aria-label="Branches">
          {BRANCHES.map((br, i) => (
            <li key={br.id}>
              <button
                type="button"
                role="tab"
                aria-selected={active === i}
                className={`br-item${active === i ? " is-active" : ""}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="br-item__i">{String(i + 1).padStart(2, "0")}</span>
                <span className="br-item__name">{br.name}</span>
                <span className="br-item__area">{br.area}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="shell branch-panel">
          <div className="branch-panel__media">
            {BRANCHES.map((br, i) => (
              <div key={br.id} className={`bp-img${i === active ? " is-active" : ""}`}>
                <Image
                  src={br.image}
                  alt={br.name}
                  fill
                  sizes="55vw"
                  draggable={false}
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
            <div className="branch-panel__scrim" />
            <span className="branch-panel__marker" aria-hidden="true">
              <span className="branch-panel__marker-dot" />
              <span className="branch-panel__marker-no">{String(active + 1).padStart(2, "0")}</span>
              <span>/ {BRANCHES.length} across Riyadh & Al-Kharj</span>
            </span>
          </div>

          <div className="branch-panel__info bp-info molded--paper">
            <div className="bp-info__inner" key={active}>
              <p className="branch-panel__chip">Active branch</p>
              <h3 className="branch-panel__name">{b.name}</h3>
              <p className="branch-panel__area">{b.area}</p>
              <p className="branch-panel__addr">{b.address}</p>
              <div className="branch-panel__actions">
                <button
                  type="button"
                  className="btn btn--red btn--sm"
                  onClick={() => openBooking({ branchId: b.id })}
                >
                  Book trial
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => openSchedule(b.id)}
                >
                  View schedule
                </button>
                <a href={b.maps} target="_blank" rel="noopener" className="btn btn--ghost btn--sm">
                  Open directions
                </a>
              </div>
            </div>
            <span className="notch notch--bl" style={{ "--surface": "var(--paper)" } as React.CSSProperties} />
          </div>
        </div>
      </div>
    </section>
  );
}
