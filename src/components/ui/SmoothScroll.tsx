"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import { useSyncExternalStore, type ReactNode } from "react";
import { FULL_MOTION } from "@/lib/motion";

const query = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mql = window.matchMedia(query);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

/**
 * Lenis smooth scrolling + global motion settings. Both are disabled for reduced-motion users.
 * Lenis only runs when MOTION is "full"; "basic" uses the browser's own scrolling.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );

  return (
    <MotionConfig reducedMotion="user">
      {reduced || !FULL_MOTION ? (
        children
      ) : (
        <ReactLenis root options={{ lerp: 0.1, anchors: { offset: -72 }, autoRaf: true }}>
          {children}
        </ReactLenis>
      )}
    </MotionConfig>
  );
}
