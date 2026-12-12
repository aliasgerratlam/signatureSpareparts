"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { lineage } from "@/lib/content";
import { images } from "@/lib/images";
import { FULL_MOTION, fadeInView } from "@/lib/motion";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Container, SectionLabel } from "@/components/ui/primitives";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  // Parallax, used in "full" only. "basic" fades the pair in and leaves it still.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const backY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const frontY = useTransform(scrollYProgress, [0, 1], ["18%", "-18%"]);

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-32 lg:pb-40 lg:pt-32">
      <Container className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Images */}
        {/* Hidden on phones (below md); lazy-loaded images inside are then never fetched. */}
        <div ref={ref} className="relative order-2 hidden md:block lg:order-1 lg:col-span-6">
          <motion.div className="relative grid grid-cols-12" {...(FULL_MOTION ? {} : fadeInView)}>
            <motion.div
              style={FULL_MOTION ? { y: backY } : undefined}
              className="relative col-span-9 aspect-[3/4] overflow-hidden rounded-[3px] bg-frost"
            >
              <Image
                src={images.warehouse.src}
                alt={images.warehouse.alt}
                fill
                quality={70}
                sizes="(min-width: 1024px) 36vw, 75vw"
                className="object-cover"
              />
            </motion.div>
            <motion.div
              style={FULL_MOTION ? { y: frontY } : undefined}
              className="relative col-span-6 col-start-7 -mt-[42%] aspect-[4/5] overflow-hidden rounded-[3px] border-[6px] border-glacier bg-frost"
            >
              <Image
                src={images.workshop.src}
                alt={images.workshop.alt}
                fill
                quality={70}
                sizes="(min-width: 1024px) 24vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Copy */}
        <div className="order-1 flex flex-col lg:order-2 lg:col-span-5 lg:col-start-8 lg:pt-10">
          <Reveal>
            <SectionLabel index="01">About us</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="about-title" className="t-h2 mt-6">
              A parts counter run by people who know machines.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="t-lead mt-8 text-steel">
              Signature Spares Trading supplies replacement parts for the backhoe loaders,
              excavators and compact machines that build Oman. We grew one brand at a time — and
              learned each machine along the way.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-6 space-y-5 text-steel">
              <p>
                From our parts floor in Muscat we keep genuine and quality-matched spares on the
                shelf — filters, engine components, hydraulics, undercarriage and electrical parts
                — so a stopped machine gets back to work without waiting weeks for an import.
              </p>
              <p>
                Contractors, fleet owners and independent workshops come to us because we check
                every enquiry against the machine’s model and serial, and we’ll tell you what else
                is worth replacing while it’s apart.
              </p>
            </div>
          </Reveal>

          {/* How the range grew */}
          <Reveal delay={0.2}>
            <div className="mt-12">
              <p className="t-label text-steel">How our range grew</p>
              <ul className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {lineage.map((step) => (
                  <li key={step} className="flex items-baseline gap-3 py-3">
                    <span aria-hidden className="size-1.5 shrink-0 translate-y-[-0.15em] rounded-full bg-sky-deep" />
                    <span className="text-[1.02rem] text-ink">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <Button href="#why" className="mt-10">
              Why workshops choose us
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
