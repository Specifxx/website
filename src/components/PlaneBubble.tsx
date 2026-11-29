"use client";

import Image from "next/image";
import { motion } from "motion/react";

/** A second polaroid, tucked under the portrait: Bill coding mid-flight. */
export function PlaneBubble() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24, rotate: -12 }}
      animate={{ opacity: 1, y: 0, rotate: -7 }}
      transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ rotate: -2, scale: 1.04 }}
      className="absolute -bottom-2 -left-4 z-10 w-44 cursor-default select-none bg-[#fffdf7] p-2 pb-9 shadow-[0_1px_2px_rgba(0,0,0,0.12),0_14px_30px_-12px_rgba(40,30,15,0.5)] sm:-left-12 sm:w-56"
    >
      <span
        aria-hidden
        className="absolute -top-2.5 left-4 h-5 w-16 rotate-[-8deg] bg-[#f3d98b]/80 mix-blend-multiply"
      />
      <Image
        src="/plane-coding.jpg"
        alt="Bill coding on a laptop mid-flight on an airplane, window visible"
        width={820}
        height={537}
        className="h-auto w-full"
      />
      <figcaption className="hand absolute inset-x-0 bottom-1.5 text-center text-lg leading-none text-[#2b251d]">
        me + Claude Code, 40,000 ft
      </figcaption>
    </motion.figure>
  );
}
