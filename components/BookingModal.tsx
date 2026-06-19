"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FaXmark, FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { BRANCHES, CLASS_NAMES } from "@/lib/data";
import type { BookingPrefill } from "./modalTypes";

type BookingModalProps = {
  open: boolean;
  prefill?: BookingPrefill;
  onClose: () => void;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const TIME_SLOTS = ["07:00", "12:00", "18:00", "20:00"];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function resolveClassName(value?: string) {
  if (!value) return CLASS_NAMES[0];
  const direct = CLASS_NAMES.find((name) => name.toLowerCase() === value.toLowerCase());
  if (direct) return direct;
  const partial = CLASS_NAMES.find((name) => value.toLowerCase().includes(name.toLowerCase()));
  return partial ?? CLASS_NAMES[0];
}

const startOfDay = (d: Date) => {
  const c = new Date(d);
  c.setHours(0, 0, 0, 0);
  return c;
};

export default function BookingModal({ open, prefill, onClose }: BookingModalProps) {
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const today = useMemo(() => startOfDay(new Date()), []);
  const [submitted, setSubmitted] = useState(false);
  const [branchId, setBranchId] = useState(BRANCHES[0]?.id ?? "");
  const [className, setClassName] = useState(CLASS_NAMES[0] ?? "");
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState("18:00");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const selectedBranch = useMemo(
    () => BRANCHES.find((branch) => branch.id === branchId) ?? BRANCHES[0],
    [branchId]
  );

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    setBranchId(prefill?.branchId ?? BRANCHES[0]?.id ?? "");
    setClassName(resolveClassName(prefill?.className ?? prefill?.scheduleTitle));
    setTime(prefill?.time ?? "18:00");
    setDate(null);
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setName("");
    setPhone("");
  }, [open, prefill, today]);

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

  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const monthLabel = `${MONTHS[viewMonth]} ${viewYear}`;
  const atMinMonth = viewYear === today.getFullYear() && viewMonth === today.getMonth();

  const stepMonth = (dir: -1 | 1) => {
    const d = new Date(viewYear, viewMonth + dir, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  const prettyDate = date
    ? date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })
    : null;

  if (!open) return null;

  return (
    <div className="modal-layer" role="presentation" onPointerDown={onClose}>
      <div
        ref={panel}
        className="modal-panel booking-modal molded"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        onPointerDown={(event) => event.stopPropagation()}
      >
        <button ref={closeButton} type="button" className="modal-close" aria-label="Close booking" onClick={onClose}>
          <FaXmark aria-hidden="true" focusable="false" />
        </button>

        {submitted ? (
          <div className="booking-success" tabIndex={-1}>
            <p className="modal-kicker">Request received</p>
            <h2 id="booking-title">Your trial is reserved.</h2>
            <p>
              {name || "Your spot"} is penciled in for {className} at {selectedBranch?.name} on{" "}
              {prettyDate} at {time}. RCC will confirm the final booking through Tamarran.
            </p>
            <div className="modal-actions">
              <button type="button" className="btn btn--red" onClick={onClose}>
                Done
              </button>
              <button type="button" className="btn btn--ghost-light" onClick={() => setSubmitted(false)}>
                Book another class
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="modal-kicker">Free trial</p>
            <h2 id="booking-title">Book a class at RCC</h2>
            <p className="modal-copy">
              Pick a branch, class and date. This is a preview — the final booking runs through Tamarran.
            </p>

            <form
              className="booking-form"
              onSubmit={(event) => {
                event.preventDefault();
                if (!date) return;
                setSubmitted(true);
              }}
            >
              <div className="booking-form__split">
                <label>
                  <span>Branch</span>
                  <select value={branchId} onChange={(event) => setBranchId(event.target.value)}>
                    {BRANCHES.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Class</span>
                  <select value={className} onChange={(event) => setClassName(event.target.value)}>
                    {CLASS_NAMES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="cal" aria-label="Choose a date">
                <div className="cal__head">
                  <button
                    type="button"
                    className="cal__nav"
                    aria-label="Previous month"
                    onClick={() => stepMonth(-1)}
                    disabled={atMinMonth}
                  >
                    <FaChevronLeft aria-hidden="true" focusable="false" />
                  </button>
                  <span className="cal__month">{monthLabel}</span>
                  <button type="button" className="cal__nav" aria-label="Next month" onClick={() => stepMonth(1)}>
                    <FaChevronRight aria-hidden="true" focusable="false" />
                  </button>
                </div>
                <div className="cal__weekdays" aria-hidden="true">
                  {WEEKDAYS.map((w) => (
                    <span key={w}>{w}</span>
                  ))}
                </div>
                <div className="cal__grid" role="grid">
                  {Array.from({ length: firstWeekday }).map((_, i) => (
                    <span key={`b${i}`} className="cal__pad" aria-hidden="true" />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    const cellDate = startOfDay(new Date(viewYear, viewMonth, day));
                    const past = cellDate < today;
                    const selected = !!date && cellDate.getTime() === date.getTime();
                    return (
                      <button
                        key={day}
                        type="button"
                        className={`cal__day${selected ? " is-selected" : ""}`}
                        disabled={past}
                        aria-pressed={selected}
                        onClick={() => setDate(cellDate)}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="booking-times" role="group" aria-label="Choose a time">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`time-chip${time === slot ? " is-selected" : ""}`}
                    aria-pressed={time === slot}
                    onClick={() => setTime(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              <div className="booking-form__split">
                <label>
                  <span>Name</span>
                  <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required />
                </label>
                <label>
                  <span>Phone</span>
                  <input
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    autoComplete="tel"
                    inputMode="tel"
                    required
                  />
                </label>
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn btn--red" disabled={!date}>
                  {date ? `Confirm — ${prettyDate}, ${time}` : "Select a date"}
                </button>
                <button type="button" className="btn btn--ghost-light" onClick={onClose}>
                  Cancel
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
