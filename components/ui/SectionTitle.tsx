import type { ReactNode } from "react";

/** Título de seção. O reveal é CSS puro (scroll-driven), sem JavaScript: classe .reveal em globals.css. */
export function SectionTitle({ id, title, intro, long = false }: { id?: string; title: string; intro?: ReactNode; long?: boolean }) {
  return (
    <header className={`reveal ${long ? "max-w-[58rem]" : "max-w-[46rem]"}`}>
      <h2
        id={id}
        className={`font-display text-balance ${
          long ? "text-[clamp(1.75rem,3.2vw,2.6875rem)] leading-[1.12]" : "text-[clamp(2rem,4.2vw,3.375rem)]"
        }`}
      >
        {title}
      </h2>
      {intro ? <p className="mt-4 max-w-[38rem] text-lg leading-relaxed text-muted text-pretty">{intro}</p> : null}
    </header>
  );
}
