"use client";

import { useEffect } from "react";

// Drives the header on the server-rendered markup (renders nothing):
// - data-scrolled on header[data-nav] once the page leaves the top, which turns the clear band opaque;
// - the lime glide in the link capsule: it follows the hovered or focused link and otherwise rests on the link of
//   the section on screen (aria-current="location"), or hides when no linked section is on screen.
export default function NavController() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header[data-nav]");
    const capsule = header?.querySelector<HTMLElement>(".nav__links");
    const glide = capsule?.querySelector<HTMLElement>(".nav__glide");
    if (!header || !capsule || !glide) return;

    const links = [...capsule.querySelectorAll<HTMLAnchorElement>("a.nav__link[data-spy]")];
    let current: HTMLAnchorElement | null = null;
    let pointed: HTMLAnchorElement | null = null;

    const place = () => {
      const target = pointed ?? current;
      if (!target || getComputedStyle(capsule).display === "none") {
        glide.dataset.on = "false";
        return;
      }
      const h = header.getBoundingClientRect();
      const r = target.getBoundingClientRect();
      glide.style.setProperty("--gx", `${r.left - h.left}px`);
      glide.style.setProperty("--gy", `${r.top - h.top}px`);
      glide.style.setProperty("--gw", `${r.width}px`);
      glide.style.setProperty("--gh", `${r.height}px`);
      glide.dataset.on = "true";
    };

    const onScroll = () => {
      header.dataset.scrolled = window.scrollY > 4 ? "true" : "false";
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const enter = (e: Event) => {
      pointed = e.currentTarget as HTMLAnchorElement;
      place();
    };
    const leave = () => {
      pointed = null;
      place();
    };
    for (const a of links) {
      a.addEventListener("pointerenter", enter);
      a.addEventListener("focus", enter);
      a.addEventListener("blur", leave);
    }
    capsule.addEventListener("pointerleave", leave);

    // the section on screen: the one crossing a line 40% down the viewport
    const sections = links
      .map((a) => document.getElementById(a.dataset.spy!))
      .filter((s): s is HTMLElement => !!s);
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          const link = links.find((a) => a.dataset.spy === en.target.id) ?? null;
          if (en.isIntersecting) current = link;
          else if (current === link) current = null;
        }
        for (const a of links) {
          if (a === current) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        }
        place();
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    sections.forEach((s) => io.observe(s));

    const onResize = () => place();
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(place);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      capsule.removeEventListener("pointerleave", leave);
      for (const a of links) {
        a.removeEventListener("pointerenter", enter);
        a.removeEventListener("focus", enter);
        a.removeEventListener("blur", leave);
      }
      io.disconnect();
    };
  }, []);
  return null;
}
