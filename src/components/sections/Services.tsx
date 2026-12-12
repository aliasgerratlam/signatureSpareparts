"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";
import { services } from "@/lib/content";
import { images } from "@/lib/images";
import { FULL_MOTION } from "@/lib/motion";
import { Reveal } from "@/components/ui/Reveal";
import { Container, SectionLabel } from "@/components/ui/primitives";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Services() {
  const [active, setActive] = useState(0);
  const current = images[services[active].image];

  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-frost py-24 md:py-32 lg:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionLabel index="03">Our services</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="services-title" className="t-h2 mt-6">
                Beyond the counter — <span className="text-sky-deep">we keep you working.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-steel">
              From the moment a machine stops to the moment it starts again: delivery, servicing,
              glass and diagnostics from one trusted team.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12">
          {/* Interactive list */}
          <ol className="lg:col-span-7">
            {services.map((s, i) => {
              const isActive = active === i;
              const img = images[s.image];
              return (
                <li key={s.title}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`service-panel-${i}`}
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className="group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-2 py-6 text-left md:grid-cols-[4.5rem_1fr_auto] md:py-8"
                    >
                      <span className={`font-mono text-sm transition-colors ${isActive ? "text-sky-deep" : "text-steel"}`}>
                        0{i + 1}
                      </span>
                      <span
                        className={`font-display text-[1.7rem] leading-none font-semibold tracking-[-0.035em] transition-[color,transform] duration-300 ease-out-expo motion-full:duration-500 md:text-[2.6rem] lg:text-[3rem] ${
                          isActive ? "text-ink motion-full:translate-x-2" : "text-ink/55 group-hover:text-ink/80"
                        }`}
                      >
                        {s.title}
                      </span>
                      <span
                        aria-hidden
                        className={`flex size-11 items-center justify-center rounded-full border transition-all duration-300 ease-out-expo motion-full:duration-500 ${
                          isActive ? "rotate-45 border-ink bg-ink text-glacier" : "border-ink/20 text-ink"
                        }`}
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`service-panel-${i}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out-expo motion-full:duration-700 ${isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-6 pb-8 pl-[3.5rem] md:pl-[5rem]">
                        <p className="max-w-[34rem] text-steel">{s.description}</p>
                        {/* inline image on mobile/tablet */}
                        <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-ice lg:hidden">
                          <Image src={img.src} alt={img.alt} fill quality={70} sizes="(min-width: 768px) 80vw, 90vw" className="object-cover" />
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Sticky preview (desktop) */}
          <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-ice">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={current.src}
                    initial={FULL_MOTION ? { opacity: 0, scale: 1.06 } : { opacity: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={FULL_MOTION ? { duration: 0.8, ease: EASE } : { duration: 0.4, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <Image src={current.src} alt={current.alt} fill quality={70} sizes="30vw" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
                <span className="t-label absolute left-4 top-4 rounded-[2px] bg-glacier/90 px-2 py-1 text-ink">
                  S—0{active + 1} / 0{services.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
