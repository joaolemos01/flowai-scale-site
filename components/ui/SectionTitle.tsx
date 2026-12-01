"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function SectionTitle({ id, title, intro }: { id?: string; title: string; intro?: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.header
      className="max-w-[46rem]"
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 id={id} className="font-display text-[clamp(2rem,4.2vw,3.375rem)] text-balance">{title}</h2>
      {intro ? <p className="mt-4 max-w-[38rem] text-lg leading-relaxed text-muted text-pretty">{intro}</p> : null}
    </motion.header>
  );
}
