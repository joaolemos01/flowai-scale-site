"use client";

import { useEffect, useRef, useState } from "react";
import { navItems } from "@/content/nav";

export function FlowRail() {
  const fill = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);

  // progresso de leitura: um listener passivo + rAF, escrevendo direto no transform (sem re-render)
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (fill.current) fill.current.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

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
        <div
          ref={fill}
          aria-hidden
          className="absolute inset-x-0 top-0 h-full origin-top transition-transform duration-150 ease-out motion-reduce:transition-none"
          style={{ background: "var(--gradient-brand)", transform: "scaleY(0)" }}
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
                    className={`hidden whitespace-nowrap text-[0.8rem] transition-opacity min-[1440px]:inline ${
                      on ? "text-text opacity-100" : "text-muted opacity-0 group-hover:opacity-100"
                    }`}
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
