"use client";

import Image from "next/image";
import { motion } from "motion/react";

/** A second photo, tucked under the portrait: Bill coding mid-flight. */
export function PlaneBubble() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="absolute -bottom-2 -left-3 z-10 w-44 overflow-hidden rounded-xl border border-[var(--border)] bg-surface shadow-[var(--shadow)] sm:-left-12 sm:w-56"
    >
      <Image
        src="/plane-coding.jpg"
        alt="Bill coding on a laptop mid-flight on an airplane, window visible"
        width={820}
        height={537}
        className="h-auto w-full"
      />
      <figcaption className="px-2.5 py-2 text-[0.7rem] text-muted sm:px-3 sm:text-xs">
        Me + Claude Code, 40,000 ft
      </figcaption>
    </motion.figure>
  );
}
