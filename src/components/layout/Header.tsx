"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/content";
import { FULL_MOTION } from "@/lib/motion";
import { EnquiryButton } from "@/components/enquiry/EnquiryModal";
import { Container } from "@/components/ui/primitives";
import { Logo } from "./Logo";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Over the hero photo the bar is transparent, so it switches to light text.
  const onPhoto = !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 ${onPhoto ? "on-dark" : ""} transition-[background-color,border-color,backdrop-filter] duration-300 motion-full:duration-500 ${
        scrolled && !open
          ? "border-b border-transparent bg-glacier/80 shadow-[0_8px_30px_-18px_rgba(17,31,162,0.25)] backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <a href="#top" aria-label={`${site.name} — home`} className="relative z-10">
          <Logo tone={onPhoto ? "light" : "dark"} className="transition-colors duration-300 motion-full:duration-500" />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`group relative inline-flex min-h-11 items-center px-3.5 text-[0.92rem] transition-colors ${
                    onPhoto ? "text-glacier/85 hover:text-glacier" : "text-ink/80 hover:text-ink"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-3.5 bottom-2.5 h-px origin-left scale-x-0 ${onPhoto ? "bg-cyan" : "bg-sky-deep"} transition-transform duration-200 ease-out-expo group-hover:scale-x-100 motion-full:duration-500`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className={`hidden min-h-11 items-center gap-2 px-3 font-mono text-[0.8rem] transition-colors xl:inline-flex ${
              onPhoto ? "text-glacier/85 hover:text-cyan" : "text-ink/80 hover:text-sky-deep"
            }`}
          >
            <Phone aria-hidden className="size-3.5" />
            {site.phone}
          </a>
          <div className="hidden sm:block">
            <EnquiryButton variant={onPhoto ? "light" : "primary"}>Request a Quote</EnquiryButton>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`relative z-10 inline-flex size-12 items-center justify-center rounded-[3px] border transition-colors lg:hidden ${
              onPhoto ? "border-white/30 text-glacier hover:border-glacier" : "border-ink/15 text-ink hover:border-ink"
            }`}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 flex flex-col bg-glacier pt-[72px] lg:hidden"
          >
            <Container className="flex flex-1 flex-col justify-between pb-10 pt-8">
              <nav aria-label="Mobile">
                <ul>
                  {nav.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={FULL_MOTION ? { opacity: 0, y: 16 } : false}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.05 + i * 0.05 }}
                    >
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline justify-between py-4 font-display text-[2rem] leading-none font-semibold tracking-[-0.03em]"
                      >
                        {item.label}
                        <span className="t-label text-steel">0{i + 1}</span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="mt-10 flex flex-col gap-3">
                <EnquiryButton onClick={() => setOpen(false)}>Request a Quote</EnquiryButton>
                <a href={site.phoneHref} className="t-label py-3 text-center text-steel">
                  {site.phone}
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
