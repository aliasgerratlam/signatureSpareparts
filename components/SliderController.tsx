"use client";

import { useEffect } from "react";

const INTERVAL = 6500;

// Runs the hero slider on the server-rendered markup in HeroSlider. Autoplay (user request): a new slide every
// 6.5 s, also while the pointer rests on the hero; it waits only while the pause button is pressed, keyboard focus
// sits in the tabs, the tab is hidden or the hero is off screen. Each change wipes the new photograph in from the
// side it comes from (data-dir), behind a lime edge, while the last one (data-leaving) drifts back under it.
// Arrow keys and swipe work too. Under reduced motion it never autoplays and the change is a plain crossfade.
// The live region speaks only on a visitor's change.
export default function SliderController() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-slider]");
    if (!root) return;
    const layers = [...root.querySelectorAll<HTMLElement>("picture[data-slide]")];
    const leads = [...root.querySelectorAll<HTMLElement>(".hero__lead[data-slide]")];
    const dots = [...root.querySelectorAll<HTMLButtonElement>("[data-go]")];
    const pauseBtn = root.querySelector<HTMLButtonElement>("[data-pause]");
    const status = root.querySelector<HTMLElement>("[data-slide-status]");
    const edge = root.querySelector<HTMLElement>(".hero-edge");
    const count = layers.length;
    if (count < 2) return;

    root.style.setProperty("--hero-interval", `${INTERVAL}ms`);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let index = 0;
    let playing = !reduced.matches;
    let onScreen = true;
    let keyFocus = false;
    let timer = 0;

    const running = () => playing && onScreen && !keyFocus && document.visibilityState === "visible";

    const paint = (prev: number) => {
      root.dataset.active = String(index);
      layers.forEach((layer, i) => {
        const on = i === index;
        layer.toggleAttribute("data-active", on);
        layer.toggleAttribute("data-leaving", i === prev && prev !== index);
        const img = layer.querySelector("img");
        if (!img) return;
        img.alt = on ? img.dataset.alt ?? "" : "";
        if (on) img.removeAttribute("aria-hidden");
        else img.setAttribute("aria-hidden", "true");
      });
      leads.forEach((p, i) => {
        const on = i === index;
        p.toggleAttribute("data-active", on);
        if (on) p.removeAttribute("aria-hidden");
        else p.setAttribute("aria-hidden", "true");
      });
      dots.forEach((d, i) => {
        if (i === index) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
    };

    const schedule = () => {
      window.clearTimeout(timer);
      root.toggleAttribute("data-running", running());
      // restart the active fill's animation
      root.removeAttribute("data-tick");
      void root.offsetWidth;
      if (running()) {
        root.setAttribute("data-tick", "");
        timer = window.setTimeout(() => go(index + 1, false, "next"), INTERVAL);
      }
    };

    const go = (next: number, byVisitor: boolean, dir?: "next" | "prev") => {
      const target = (next + count) % count;
      if (target === index) { schedule(); return; }
      const prev = index;
      index = target;
      root.dataset.dir = dir ?? (target > prev ? "next" : "prev");
      root.setAttribute("data-moved", "");
      // restart the lime edge's sweep
      if (edge) { edge.classList.remove("is-sweeping"); void edge.offsetWidth; edge.classList.add("is-sweeping"); }
      paint(prev);
      if (byVisitor && status) status.textContent = `${leads[index]?.textContent ?? ""} (${index + 1} of ${count})`;
      schedule();
    };

    const setPlaying = (on: boolean) => {
      playing = on;
      pauseBtn?.setAttribute("aria-label", on ? "Pause the slideshow" : "Play the slideshow");
      pauseBtn?.querySelector("[data-icon-pause]")?.toggleAttribute("hidden", !on);
      pauseBtn?.querySelector("[data-icon-play]")?.toggleAttribute("hidden", on);
      schedule();
    };

    const onDot = (e: Event) => {
      const i = Number((e.currentTarget as HTMLElement).dataset.go);
      go(i, true);
    };
    dots.forEach((d) => d.addEventListener("click", onDot));
    const onPause = () => setPlaying(!playing);
    pauseBtn?.addEventListener("click", onPause);

    const onKey = (e: KeyboardEvent) => {
      if (!(e.target as HTMLElement).closest(".hero-tabs")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1, true, "next"); dots[index]?.focus(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1, true, "prev"); dots[index]?.focus(); }
    };
    root.addEventListener("keydown", onKey);

    // a keyboard visitor reading the tabs holds the slides still; a mouse click on a tab does not
    const fin = (e: FocusEvent) => {
      const t = e.target as HTMLElement;
      keyFocus = !!t.closest(".hero-tabs") && t.matches(":focus-visible");
      schedule();
    };
    const fout = (e: FocusEvent) => {
      if (root.contains(e.relatedTarget as Node)) return;
      keyFocus = false;
      schedule();
    };
    root.addEventListener("focusin", fin);
    root.addEventListener("focusout", fout);
    const onVis = () => schedule();
    document.addEventListener("visibilitychange", onVis);

    // swipe on the photograph (touch only)
    let startX = 0;
    let startY = 0;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "touch" || (e.target as HTMLElement).closest("button, a")) return;
      startX = e.clientX;
      startY = e.clientY;
    };
    const up = (e: PointerEvent) => {
      if (e.pointerType !== "touch" || !startX) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      startX = 0;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1), true, dx < 0 ? "next" : "prev");
    };
    root.addEventListener("pointerdown", down);
    root.addEventListener("pointerup", up);

    // the slides rest while the hero is off screen: no timer and no repaint for a picture nobody sees
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; schedule(); }, { threshold: 0.35 });
    io.observe(root);

    const onReduced = () => setPlaying(!reduced.matches);
    reduced.addEventListener("change", onReduced);

    setPlaying(playing);

    return () => {
      window.clearTimeout(timer);
      io.disconnect();
      dots.forEach((d) => d.removeEventListener("click", onDot));
      pauseBtn?.removeEventListener("click", onPause);
      root.removeEventListener("keydown", onKey);
      root.removeEventListener("focusin", fin);
      root.removeEventListener("focusout", fout);
      root.removeEventListener("pointerdown", down);
      root.removeEventListener("pointerup", up);
      document.removeEventListener("visibilitychange", onVis);
      reduced.removeEventListener("change", onReduced);
    };
  }, []);

  return null;
}
