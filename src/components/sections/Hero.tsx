"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
  type Variants,
} from "motion/react";
import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { heroSlides, site } from "@/lib/content";
import { images } from "@/lib/images";
import { FULL_MOTION } from "@/lib/motion";
import { Button, Container } from "@/components/ui/primitives";

/** Time each slide stays on screen while autoplaying. */
const SLIDE_MS = 7000;
const EASE = [0.22, 1, 0.36, 1] as const;
const WIPE = [0.76, 0, 0.24, 1] as const;
const WIPE_S = 1.3;
const FADE_S = 0.6;

const isExternal = (href: string) => href.startsWith("http");

/* Each layer has its "full" variants, then a `basic…` counterpart that only fades. */

/* ── Photo layer: the incoming slide wipes across the outgoing one ── */

const fullWipe: Variants = {
  enter: (dir: number) => ({
    clipPath:
      dir === 0
        ? "inset(0% 0% 0% 0%)"
        : dir > 0
          ? "inset(0% 0% 0% 100%)"
          : "inset(0% 100% 0% 0%)",
    zIndex: 2,
  }),
  center: {
    clipPath: "inset(0% 0% 0% 0%)",
    zIndex: 2,
    transition: { duration: WIPE_S, ease: WIPE },
  },
  exit: { zIndex: 1, transition: { duration: WIPE_S } },
};

/** The incoming slide fades in over the outgoing one, which stays put underneath. */
const basicWipe: Variants = {
  enter: { opacity: 0, zIndex: 2 },
  center: { opacity: 1, zIndex: 2, transition: { duration: FADE_S, ease: "easeInOut" } },
  // Held at full opacity until the new photo covers it, so no dark frame shows between slides.
  exit: {
    zIndex: 1,
    opacity: 0,
    transition: { zIndex: { duration: 0 }, opacity: { duration: 0.01, delay: FADE_S } },
  },
};

const fullDrift: Variants = {
  enter: { scale: 1.16, x: "0%" },
  center: {
    scale: 1,
    x: "0%",
    transition: { scale: { duration: SLIDE_MS / 1000 + WIPE_S, ease: [0.25, 0.1, 0.25, 1] } },
  },
  // The outgoing photo slides the other way, so the wipe reads as depth.
  exit: (dir: number) => ({
    x: dir >= 0 ? "-14%" : "14%",
    transition: { duration: WIPE_S, ease: WIPE },
  }),
};

/* ── Copy layer ── */

const fullCopy: Variants = {
  enter: {},
  center: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.35, ease: EASE } },
};

const basicCopy: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: "easeOut" } },
};

const fullRise: Variants = {
  enter: { opacity: 0, y: 18 },
  center: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const fullLine: Variants = {
  enter: { y: "108%" },
  center: { y: "0%", transition: { duration: 1, ease: EASE } },
};

/** In "basic" these layers don't move on their own; their parent fades them. */
const still: Variants = {};

const wipe = FULL_MOTION ? fullWipe : basicWipe;
const drift = FULL_MOTION ? fullDrift : still;
const copy = FULL_MOTION ? fullCopy : basicCopy;
const rise = FULL_MOTION ? fullRise : still;
const line = FULL_MOTION ? fullLine : still;

export function Hero() {
  const [[index, dir], setSlide] = useState<[number, number]>([0, 0]);
  const [playPref, setPlayPref] = useState<boolean | null>(null);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.3 });
  const reduced = useReducedMotion();
  const progress = useMotionValue(0);

  // Autoplay is on by default, off for people who prefer reduced motion.
  const playing = playPref ?? !reduced;
  const held = !playing || hovering || focused || !inView;

  const count = heroSlides.length;
  const slide = heroSlides[index];

  const goTo = useCallback(
    (next: number, direction?: number) => {
      const target = (next + count) % count;
      if (target === index) return;
      progress.set(0);
      setSlide([target, direction ?? (next > index ? 1 : -1)]);
    },
    [count, index, progress],
  );
  const step = (delta: 1 | -1) => goTo(index + delta, delta);

  useAnimationFrame((_, delta) => {
    if (held) return;
    const next = progress.get() + delta / SLIDE_MS;
    if (next >= 1) goTo(index + 1, 1);
    else progress.set(next);
  });

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    const { x, y } = info.offset;
    if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y)) step(x < 0 ? 1 : -1);
  };

  const image = images[slide.image];

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate">
      <h1 id="hero-title" className="sr-only">
        {site.name} — heavy equipment spare parts in {site.city}, Oman
      </h1>

      <div
        ref={rootRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Highlights"
        onKeyDown={onKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
        }}
        className="on-dark relative flex h-svh min-h-[640px] max-h-[1080px] flex-col overflow-hidden bg-neutral-900 text-glacier"
      >
        {/* Photos */}
        <motion.div onPanEnd={onPanEnd} style={{ touchAction: "pan-y" }} className="absolute inset-0">
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={slide.key}
              custom={dir}
              variants={wipe}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 overflow-hidden"
            >
              <motion.div
                custom={dir}
                variants={drift}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 will-change-transform"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  {...(index === 0
                    ? { preload: true, fetchPriority: "high" as const }
                    : { loading: "eager" as const })}
                  quality={80}
                  sizes="100vw"
                  style={{ objectPosition: slide.focus ?? "center" }}
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Legibility scrims */}
          <div aria-hidden className="pointer-events-none absolute inset-0 z-[4] bg-black/10" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-[4] bg-linear-to-r from-black/55 via-black/20 to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-1/2 bg-linear-to-t from-black/50 to-transparent"
          />
        </motion.div>

        {/* Preload the other slides so the wipe never reveals an empty frame */}
        <div aria-hidden className="pointer-events-none invisible absolute size-px overflow-hidden">
          {heroSlides.map((s, i) =>
            i === index ? null : (
              <div key={s.key} className="relative size-px">
                <Image
                  src={images[s.image].src}
                  alt=""
                  fill
                  loading="eager"
                  fetchPriority="low"
                  quality={80}
                  sizes="100vw"
                />
              </div>
            ),
          )}
        </div>

        {/* Copy */}
        <Container className="pointer-events-none relative z-10 flex flex-1 flex-col justify-center pb-16 pt-[88px]">
          <div aria-live={held ? "polite" : "off"} aria-atomic="true" className="md:px-12 lg:px-10 2xl:px-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.key}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}: ${slide.tab}`}
                variants={copy}
                initial="enter"
                animate="center"
                exit="exit"
                className="max-w-[58rem] [text-shadow:0_2px_24px_rgb(0_0_0/0.35)]"
              >

                <h2 className="t-hero text-glacier">
                  {slide.title.map((text, i) => (
                    <span key={i} className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
                      <motion.span
                        variants={line}
                        className={`block ${i === slide.title.length - 1 ? "text-cyan" : ""}`}
                      >
                        {text}
                      </motion.span>
                    </span>
                  ))}
                </h2>

                <motion.p variants={rise} className="t-lead mt-7 max-w-[36rem] text-ice/90">
                  {slide.subtitle}
                </motion.p>

                <motion.div
                  variants={rise}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
                  onPointerLeave={() => setHovering(false)}
                  className="pointer-events-auto mt-9 flex flex-wrap gap-3"
                >
                  <Button
                    href={slide.primary.href}
                    variant="light"
                    {...(isExternal(slide.primary.href) && { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    {slide.primary.label}
                  </Button>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Container>

        {/* Side arrows, vertically centred */}
        {([-1, 1] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => step(d)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
            onPointerLeave={() => setHovering(false)}
            aria-label={d < 0 ? "Previous slide" : "Next slide"}
            className={`group/arrow absolute top-1/2 z-20 hidden size-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/20 text-glacier backdrop-blur-md transition-colors duration-300 hover:border-glacier hover:bg-glacier hover:text-ink md:inline-flex ${
              d < 0 ? "left-4 lg:left-6" : "right-4 lg:right-6"
            }`}
          >
            {d < 0 ? (
              <ArrowLeft aria-hidden className="size-5 transition-transform duration-300 motion-full:group-hover/arrow:-translate-x-0.5" />
            ) : (
              <ArrowRight aria-hidden className="size-5 transition-transform duration-300 motion-full:group-hover/arrow:translate-x-0.5" />
            )}
          </button>
        ))}

        {/* Corner controls: pause (all sizes) + arrows on small screens. right-24 clears the floating WhatsApp button. */}
        <div
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          className="absolute bottom-6 right-24 z-20 flex items-center gap-2 md:bottom-8"
        >
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous slide"
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/30 bg-black/20 text-glacier backdrop-blur-md transition-colors hover:border-glacier hover:bg-glacier hover:text-ink md:hidden"
          >
            <ArrowLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next slide"
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/30 bg-black/20 text-glacier backdrop-blur-md transition-colors hover:border-glacier hover:bg-glacier hover:text-ink md:hidden"
          >
            <ArrowRight aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setPlayPref(!playing)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            className="inline-flex size-11 items-center justify-center rounded-full text-glacier/75 transition-colors hover:text-glacier"
          >
            {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}
