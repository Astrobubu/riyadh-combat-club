// Central GSAP registration. Imported by client components so plugins are
// registered exactly once. GSAP only runs in the browser (these modules are
// pulled into 'use client' components), so SSR never executes animation code.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText, useGSAP);
}

export { gsap, ScrollTrigger, ScrollSmoother, SplitText, useGSAP };
