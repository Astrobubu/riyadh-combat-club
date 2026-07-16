"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BRANCHES } from "@/lib/data";
import { FIND_NEAREST_BRANCH_EVENT } from "@/lib/branchLocation";
import { useModals } from "./ModalProvider";

type LocationResult =
  | { status: "idle"; message: string }
  | { status: "locating"; message: string }
  | { status: "found"; message: string; branchId: string; distanceKm: number }
  | { status: "error"; message: string };

function distanceKm(fromLat: number, fromLng: number, toLat: number, toLng: number) {
  const earthRadiusKm = 6371;
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const latDelta = toRadians(toLat - fromLat);
  const lngDelta = toRadians(toLng - fromLng);
  const a =
    Math.sin(latDelta / 2) ** 2 +
    Math.cos(toRadians(fromLat)) * Math.cos(toRadians(toLat)) * Math.sin(lngDelta / 2) ** 2;

  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistance(value: number) {
  return value < 1 ? `${Math.round(value * 1000)} m` : `${value.toFixed(1)} km`;
}

export default function Branches() {
  const root = useRef<HTMLElement>(null);
  const locationRequestInFlight = useRef(false);
  const [active, setActive] = useState(0);
  const [location, setLocation] = useState<LocationResult>({
    status: "idle",
    message: "Use your location to select the closest branch. It stays in your browser.",
  });
  const { openBooking, openSchedule } = useModals();

  const findNearestBranch = useCallback(() => {
    if (locationRequestInFlight.current) return;

    if (!("geolocation" in navigator)) {
      setLocation({ status: "error", message: "Location is unavailable in this browser. Select a branch below." });
      return;
    }

    locationRequestInFlight.current = true;
    setLocation({ status: "locating", message: "Checking your location…" });
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        locationRequestInFlight.current = false;
        const nearest = BRANCHES.map((branch, index) => ({
          branch,
          index,
          distanceKm: distanceKm(coords.latitude, coords.longitude, branch.latitude, branch.longitude),
        })).reduce((best, candidate) => (candidate.distanceKm < best.distanceKm ? candidate : best));

        setActive(nearest.index);
        setLocation({
          status: "found",
          branchId: nearest.branch.id,
          distanceKm: nearest.distanceKm,
          message: `${nearest.branch.name} is approximately ${formatDistance(nearest.distanceKm)} away.`,
        });
      },
      (error) => {
        locationRequestInFlight.current = false;
        let message = "We could not determine your location. Select a branch below or try again.";

        if (error.code === error.PERMISSION_DENIED) {
          message = "Location access was blocked. Allow it in your browser or select a branch below.";
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          message =
            "Your device could not get a location. Turn on Location Services or Wi-Fi, then try again—or select a branch below.";
        } else if (error.code === error.TIMEOUT) {
          message = "Location lookup timed out. Try again or select a branch below.";
        }

        setLocation({ status: "error", message });
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }, []);

  useEffect(() => {
    window.addEventListener(FIND_NEAREST_BRANCH_EVENT, findNearestBranch);
    return () => window.removeEventListener(FIND_NEAREST_BRANCH_EVENT, findNearestBranch);
  }, [findNearestBranch]);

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
        <div className={`branches__locator is-${location.status}`}>
          <button
            type="button"
            className="btn btn--red btn--sm"
            onClick={findNearestBranch}
            disabled={location.status === "locating"}
          >
            {location.status === "locating"
              ? "Finding nearest…"
              : location.status === "found"
                ? "Recheck location"
                : "Use my location"}
          </button>
          <div className="branches__locator-copy">
            <span className="branches__locator-label">
              {location.status === "found"
                ? "Nearest branch found"
                : location.status === "locating"
                  ? "Locating you"
                  : location.status === "error"
                    ? "Location needs attention"
                    : "Nearest branch finder"}
            </span>
            <p className="branches__location-status" role="status" aria-live="polite">
              {location.message}
            </p>
          </div>
        </div>
      </div>

      <div className="wrap branches__layout">
        <ol className="branches__list" role="tablist" aria-label="Branches">
          {BRANCHES.map((br, i) => (
            <li key={br.id}>
              <button
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-label={`${br.name}, ${br.area}${location.status === "found" && location.branchId === br.id ? ", nearest branch" : ""}`}
                className={`br-item${active === i ? " is-active" : ""}${location.status === "found" && location.branchId === br.id ? " is-nearest" : ""}`}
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
              <p className="branch-panel__chip">
                {location.status === "found"
                  ? location.branchId === b.id
                    ? `Nearest · ≈ ${formatDistance(location.distanceKm)} away`
                    : `Viewing another branch · nearest is ${BRANCHES.find((branch) => branch.id === location.branchId)?.name}`
                  : "Active branch"}
              </p>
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
