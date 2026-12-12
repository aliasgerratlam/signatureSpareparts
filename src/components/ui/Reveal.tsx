"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { FULL_MOTION, fadeInView } from "@/lib/motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "p" | "span";
};

/** Enter view once: fade + rise in "full", a plain fade (no delay) in "basic". */
export function Reveal({ children, className, delay = 0, y = 24, as = "div" }: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      {...(FULL_MOTION
        ? {
            initial: { opacity: 0, y },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, margin: "0px 0px -12% 0px" },
            transition: { duration: 0.8, ease: EASE, delay },
          }
        : fadeInView)}
    >
      {children}
    </Tag>
  );
}

const group: Variants = {
  hidden: {},
  show: FULL_MOTION ? { transition: { staggerChildren: 0.09 } } : {},
};

export const staggerItem: Variants = FULL_MOTION
  ? {
      hidden: { opacity: 0, y: 24 },
      show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
    }
  : {
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
    };

/** Parent that reveals `StaggerItem` children on entering view: one by one in "full", together in "basic". */
export function Stagger({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={group}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={staggerItem}>
      {children}
    </Tag>
  );
}

/** Masked line-by-line headline reveal. */
export function LineReveal({
  lines,
  className,
  delay = 0,
  lineClassName,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  lineClassName?: (i: number) => string;
}) {
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`block ${lineClassName?.(i) ?? ""}`}
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: EASE, delay: delay + i * 0.11 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
