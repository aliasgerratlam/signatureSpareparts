import type { MotionProps } from "motion/react";

type MotionLevel = "basic" | "full";

/**
 * Site-wide animation switch. Change this one word to swap the whole website.
 *
 * "basic" — simple fades and colour changes, native scrolling.
 * "full"  — the original set: Lenis smooth scrolling, hero wipe + photo drift,
 *           masked headlines, staggered rises, parallax, word fill, hover zooms.
 *
 * CSS-only effects that belong to "full" use the `motion-full:` Tailwind variant
 * (defined in globals.css, driven by `data-motion` on <html>).
 */
export const MOTION = "basic" as MotionLevel;

export const FULL_MOTION = MOTION === "full";

/** The one entrance used in "basic": a short fade, once, when scrolled into view. */
export const fadeInView: MotionProps = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "0px 0px -10% 0px" },
  transition: { duration: 0.5, ease: "easeOut" },
};
