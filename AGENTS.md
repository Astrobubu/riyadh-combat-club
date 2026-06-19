# Riyadh Combat Club — Agent Guide

Premium scroll-driven marketing site for **Riyadh Combat Club (RCC)**, Saudi Arabia's
combat-sports academy. Public brand/SEO layer only — bookings live in **Tamarran** (link
out, never reimplement).

## Stack
- Next.js 15 (App Router, TypeScript), React 19.
- Tailwind v4 (`@import "tailwindcss"`) + custom CSS: `app/globals.css` (tokens, primitives,
  reduced-motion) then `app/sections.css` (per-section). **Import order matters** — sections.css
  is imported AFTER globals.css in `app/layout.tsx`; never `@import` it inside globals.css.
- GSAP 3.13 via `@gsap/react`. All plugins registered ONCE in `lib/gsap.ts`
  (`ScrollTrigger, ScrollSmoother, SplitText, useGSAP`). Import gsap from `@/lib/gsap`.
- `react-icons` is available (Game Icons `gi`, Simple Icons `si`, etc.) for real SVG icons.
- Content data: `lib/data.ts`. Images: `public/images/`.

## GSAP rules — follow the skills in `.codex/skills/` (official GSAP AI skills)
- Every animated component is `"use client"` and uses `useGSAP(() => {...}, { scope: ref })`
  so cleanup is automatic. GSAP must never run during SSR.
- Wrap motion in `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`, and provide
  an instant/static fallback for `(prefers-reduced-motion: reduce)`.
- ScrollTrigger goes on the **timeline or a top-level tween**, never on a child tween of a timeline.
- **Avoid the `gsap.from()` + ScrollTrigger "stuck hidden" trap.** Content that must be visible
  should not depend on a scroll reveal that might not fire under ScrollSmoother. Prefer driving
  visible/active state with React + CSS, and use GSAP only as an additive enhancement (e.g. a
  masked `clipPath` wipe layered on top). If you use `from`, make sure the element is never left
  invisible when the trigger doesn't play.
- ScrollSmoother lives in `components/SmoothScroll.tsx`; the `<Nav>` is OUTSIDE `#smooth-content`
  (in `app/layout.tsx`) so `position: fixed` works.
- Interaction handlers (hover/click) should just set React state; run the GSAP in a
  `useGSAP(..., { dependencies: [state], scope })`. Use `contextSafe` only if creating tweens
  directly inside an event handler.

## Design language
- Tokens (in `:root`): `--ink #0a0a0b`, `--carbon #131316`, `--carbon-2 #1b1b1f`,
  `--paper #f4f1ea`, `--grey #8c8c93`, `--rcc-red #e2231a`. The ONLY accent is RCC red — there is
  no green/neon anywhere.
- Molded rounded-shell UI: `.shell`, `.molded`, concave `.notch--*` (CSS mask). No glassmorphism.
- Type: Google Sans (loaded via `<link>` in layout) → Plus Jakarta Sans fallback. Oversized,
  tight-tracked display.
- Verify visual work with a real render (the repo has `puppeteer-core`; Chrome at
  `C:\Program Files\Google\Chrome\Application\chrome.exe`). Dev server: `npm run dev` on :3000.
  Do NOT run `npm run build` while `npm run dev` is running (shared `.next` corrupts).

## Components (each a section)
`Nav, Hero, Story, Classes (disciplines), Branches, Programs, Coaches, Join, FinalCTA, Footer`.
