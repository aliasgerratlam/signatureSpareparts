"use client";

import { Fragment } from "react";
import { motion } from "motion/react";
import { qualities } from "@/lib/content";
import { FULL_MOTION, fadeInView } from "@/lib/motion";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Container, SectionLabel } from "@/components/ui/primitives";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Outlined word that fills on entering view: left to right in "full", a fade in "basic". */
function FillWord({ word, index }: { word: string; index: number }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="t-outline">{word}</span>
      <motion.span
        aria-hidden
        className="absolute inset-0 text-ink"
        {...(FULL_MOTION
          ? {
              initial: { clipPath: "inset(0 100% 0 0)" },
              whileInView: { clipPath: "inset(0 0% 0 0)" },
              viewport: { once: true, margin: "0px 0px -25% 0px" },
              transition: { duration: 1.1, ease: EASE, delay: index * 0.12 },
            }
          : fadeInView)}
      >
        {word}
      </motion.span>
    </span>
  );
}

export function Qualities() {
  return (
    <section id="qualities" aria-labelledby="qualities-title" className="relative overflow-hidden py-24 md:py-32 lg:py-40">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionLabel index="05">Our qualities</SectionLabel>
            <h2 id="qualities-title" className="sr-only">
              Our qualities
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="max-w-[24rem] text-steel md:text-right">
              Five commitments that shape every call we take and every part we ship.
            </p>
          </Reveal>
        </div>

        {/* Manifesto */}
        {/* Phones: one word per line. sm+: flowing line, each ◆ glued to the word before it
            so a line never starts with a separator. */}
        <p
          className="mt-12 font-display text-[clamp(2.5rem,12vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] sm:text-[clamp(3rem,8.6vw,8.8rem)] sm:leading-[0.95] sm:tracking-[-0.05em] md:mt-16"
          aria-label={qualities.map((q) => q.word).join(", ")}
        >
          {qualities.map((q, i) => (
            <Fragment key={q.word}>
              <span aria-hidden className="block whitespace-nowrap sm:inline">
                <FillWord word={q.word} index={i} />
                {i < qualities.length - 1 && (
                  <span className="ml-[0.18em] hidden translate-y-[-0.12em] align-middle text-[0.35em] text-sky sm:inline-block">
                    ◆
                  </span>
                )}
              </span>
              {i < qualities.length - 1 && " "}
            </Fragment>
          ))}
        </p>

        <Stagger as="ol" className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:mt-24 lg:grid-cols-5">
          {qualities.map((q, i) => (
            <StaggerItem
              as="li"
              key={q.word}
              className="group rounded-[3px] py-7 transition-colors duration-300 hover:bg-frost motion-full:duration-500 sm:px-5"
            >
              <span className="font-mono text-xs text-sky-deep">Q—0{i + 1}</span>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em]">{q.word}</h3>
              <p className="mt-2 text-[0.95rem] text-steel">{q.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
