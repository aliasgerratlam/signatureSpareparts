"use client";

import { useEffect } from "react";

// The taste-skill kit rewrites parts of the DOM (the hero h1's word masks, nav sheet, form errors,
// diagrams, the scroll moment). Loading it after React has hydrated keeps those edits from colliding
// with hydration; every kit script initialises at once when the document is already parsed.
const SCRIPTS = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
  "/assets/diagrams/mount.js",
];

export default function KitScripts() {
  useEffect(() => {
    for (const src of SCRIPTS) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.append(s);
    }
  }, []);
  return null;
}
