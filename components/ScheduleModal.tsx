"use client";

import { useEffect, useRef, useState } from "react";
import { FaXmark } from "react-icons/fa6";
import { BRANCHES, CLASS_NAMES, SCHEDULE, SCHEDULE_DAYS } from "@/lib/data";
import type { BookingPrefill } from "./modalTypes";

type ScheduleModalProps = {
  open: boolean;
  branchId?: string;
  onClose: () => void;
  onBook: (prefill: BookingPrefill) => void;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function resolveClassName(value: string) {
  const direct = CLASS_NAMES.find((name) => name.toLowerCase() === value.toLowerCase());
  if (direct) return direct;
  const partial = CLASS_NAMES.find((name) => value.toLowerCase().includes(name.toLowerCase()));
  return partial ?? CLASS_NAMES[0];
}

export default function ScheduleModal({ open, branchId, onClose, onBook }: ScheduleModalProps) {
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const [activeDay, setActiveDay] = useState(SCHEDULE_DAYS[0] ?? "Mon");
  const [selectedBranch, setSelectedBranch] = useState(BRANCHES[0]?.id ?? "");

  useEffect(() => {
    if (!open) return;

    setSelectedBranch(branchId ?? BRANCHES[0]?.id ?? "");
    setActiveDay(SCHEDULE_DAYS[0] ?? "Mon");
  }, [open, branchId]);

  useEffect(() => {
    if (!open) return;

    previousFocus.current = document.activeElement as HTMLElement | null;
    window.setTimeout(() => closeButton.current?.focus(), 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panel.current) return;

      const focusable = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (item) => !item.hasAttribute("disabled") && item.offsetParent !== null
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previousFocus.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  const slots = SCHEDULE[activeDay] ?? [];

  return (
    <div className="modal-layer" role="presentation" onPointerDown={onClose}>
      <div
        ref={panel}
        className="modal-panel schedule-modal molded"
        role="dialog"
        aria-modal="true"
        aria-labelledby="schedule-title"
        onPointerDown={(event) => event.stopPropagation()}
      >
        <button ref={closeButton} type="button" className="modal-close" aria-label="Close schedule" onClick={onClose}>
          <FaXmark aria-hidden="true" focusable="false" />
        </button>

        <div className="schedule-modal__head">
          <div>
            <p className="modal-kicker">Weekly schedule</p>
            <h2 id="schedule-title">Class schedule</h2>
            <p className="modal-copy">Preview a typical RCC training week, then reserve a trial slot.</p>
          </div>

          <label className="schedule-branch">
            <span>Branch</span>
            <select value={selectedBranch} onChange={(event) => setSelectedBranch(event.target.value)}>
              {BRANCHES.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="schedule-tabs" role="tablist" aria-label="Schedule days">
          {SCHEDULE_DAYS.map((day) => (
            <button
              key={day}
              type="button"
              role="tab"
              aria-selected={activeDay === day}
              className={activeDay === day ? "is-active" : ""}
              onClick={() => setActiveDay(day)}
            >
              {day}
            </button>
          ))}
        </div>

        <div className="schedule-list" role="list">
          {slots.map((slot) => (
            <article key={`${activeDay}-${slot.time}-${slot.title}`} className="schedule-row" role="listitem">
              <time>{slot.time}</time>
              <div>
                <h3>{slot.title}</h3>
                <p>
                  {slot.coach} · {slot.level}
                </p>
              </div>
              <button
                type="button"
                className="btn btn--red btn--sm"
                onClick={() =>
                  onBook({
                    branchId: selectedBranch,
                    className: resolveClassName(slot.title),
                    scheduleTitle: slot.title,
                    day: activeDay,
                    time: slot.time,
                    coach: slot.coach,
                    level: slot.level,
                  })
                }
              >
                Book
              </button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
