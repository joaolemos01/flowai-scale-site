"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { navItems } from "@/content/nav";

export function FlowRail() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = navItems.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Progresso da página" className="fixed left-8 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <div className="relative h-[46vh] w-px bg-line">
        <motion.div
          aria-hidden
          className="absolute inset-x-0 top-0 h-full origin-top"
          style={{ background: "var(--gradient-brand)", scaleY: reduce ? scrollYProgress : smooth }}
        />
        <ol className="absolute inset-0 flex flex-col justify-between">
          {navItems.map((item) => {
            const on = active === item.id;
            return (
              <li key={item.id} className="relative -left-[5px]">
                <a
                  href={`/#${item.id}`}
                  aria-label={item.label}
                  aria-current={on ? "true" : undefined}
                  className="group flex w-max items-center gap-3"
                >
                  <span
                    className={`block size-[11px] shrink-0 rounded-full border transition-colors ${
                      on ? "border-accent bg-accent" : "border-white/25 bg-bg group-hover:border-accent"
                    }`}
                  />
                  <span
                    className={`hidden whitespace-nowrap text-[0.8rem] transition-opacity min-[1440px]:inline ${on ? "text-text opacity-100" : "text-muted opacity-0 group-hover:opacity-100"}`}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
