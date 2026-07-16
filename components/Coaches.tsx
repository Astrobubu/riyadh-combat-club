"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight, FaXmark } from "react-icons/fa6";
import { COACHES, type Coach } from "@/lib/data";

export default function Coaches() {
  const rail = useRef<HTMLDivElement>(null);
  const meter = useRef<HTMLSpanElement>(null);
  const [selected, setSelected] = useState<Coach | null>(null);
  const drag = useRef({
    tracking: false,
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    scrollLeft: 0,
    id: -1,
  });

  const updateMeter = () => {
    const el = rail.current;
    const m = meter.current;
    if (!el || !m) return;
    const max = el.scrollWidth - el.clientWidth;
    m.style.transform = `scaleX(${max > 0 ? Math.min(1, el.scrollLeft / max) : 1})`;
  };

  useEffect(() => {
    updateMeter();
  }, []);

  const scrollRail = (dir: -1 | 1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".coach-card");
    const step = (card?.getBoundingClientRect().width ?? el.clientWidth * 0.8) + 18;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  // Drag-to-scroll with a threshold so taps still open coach profiles.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!["mouse", "touch", "pen"].includes(e.pointerType)) return;
    const el = rail.current;
    if (!el) return;
    drag.current = {
      tracking: true,
      dragging: false,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      scrollLeft: el.scrollLeft,
      id: e.pointerId,
    };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = drag.current;
    const el = rail.current;
    if (!s.tracking || !el) return;
    const dx = e.clientX - s.startX;
    const dy = e.clientY - s.startY;
    if (!s.dragging) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dx) <= Math.abs(dy)) return;
      s.dragging = true;
      s.moved = true;
      el.setPointerCapture(e.pointerId);
      el.classList.add("is-dragging");
    }
    e.preventDefault();
    el.scrollLeft = s.scrollLeft - dx;
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = drag.current;
    const el = rail.current;
    if (!s.tracking || !el) return;
    if (s.dragging && el.hasPointerCapture(s.id)) el.releasePointerCapture(s.id);
    el.classList.remove("is-dragging");
    s.tracking = false;
    s.dragging = false;
    if (s.moved) {
      const block = (ev: MouseEvent) => {
        ev.stopPropagation();
        ev.preventDefault();
        document.removeEventListener("click", block, true);
      };
      document.addEventListener("click", block, true);
      s.moved = false;
    }
  };

  // ESC closes the detail popup.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [selected]);

  return (
    <section className="coaches" id="coaches" aria-label="RCC named coaches">
      <div className="wrap coaches__head">
        <div>
          <p className="eyebrow eyebrow--light">04 The corner</p>
          <h2 className="coaches__title section-title section-title--light" data-reveal>
            Named experts.
            <br />
            Specialist standards.
          </h2>
        </div>

        <div className="coaches__controls" aria-label="Coach rail controls">
          <button type="button" aria-label="Previous coaches" onClick={() => scrollRail(-1)}>
            <FaArrowLeft aria-hidden="true" focusable="false" />
          </button>
          <button type="button" aria-label="Next coaches" onClick={() => scrollRail(1)}>
            <FaArrowRight aria-hidden="true" focusable="false" />
          </button>
        </div>
      </div>

      <div className="coaches__rail-shell">
        <div
          ref={rail}
          className="coaches__rail"
          role="list"
          aria-label="RCC coaches"
          onScroll={updateMeter}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {COACHES.map((coach) => (
            <button
              key={coach.name}
              type="button"
              className="coach-card molded"
              role="listitem"
              onClick={() => setSelected(coach)}
              aria-label={`${coach.name} — ${coach.specialty}. View details`}
            >
              <div className="coach-card__portrait">
                <Image
                  src={coach.image}
                  alt={coach.name}
                  fill
                  sizes="(max-width: 640px) 70vw, 320px"
                  className="coach-card__image"
                  draggable={false}
                />
              </div>
              <div className="coach-card__meta">
                <p>{coach.specialty}</p>
                <h3>{coach.name}</h3>
                <span className="coach-card__more">View profile →</span>
              </div>
            </button>
          ))}
        </div>

        <div className="coaches__meter" aria-hidden="true">
          <span ref={meter} className="coaches__meter-fill" />
        </div>
      </div>

      {selected &&
        createPortal(
          <div className="coach-pop" role="dialog" aria-modal="true" aria-label={selected.name} onClick={() => setSelected(null)}>
            <div className="coach-pop__card molded" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="coach-pop__close" aria-label="Close" onClick={() => setSelected(null)}>
                <FaXmark aria-hidden="true" focusable="false" />
              </button>
              <div className="coach-pop__portrait">
                <Image src={selected.image} alt={selected.name} fill sizes="340px" style={{ objectFit: "cover", objectPosition: "center top" }} />
              </div>
              <div className="coach-pop__body">
                <p className="coach-pop__cat">{selected.specialty}</p>
                <h3 className="coach-pop__name">{selected.name}</h3>
                <div className="coach-pop__stats">
                  <span>{selected.rank}</span>
                  <span>{selected.years} yrs coaching</span>
                </div>
                <p className="coach-pop__bio">{selected.bio}</p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
