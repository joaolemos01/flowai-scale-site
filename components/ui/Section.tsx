import type { ReactNode } from "react";
import { SectionTitle } from "./SectionTitle";

type SectionProps = { id: string; title: string; intro?: ReactNode; longTitle?: boolean; className?: string; children?: ReactNode };

export function Section({ id, title, intro, longTitle, className = "", children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`relative py-24 md:py-32 ${className}`}>
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <SectionTitle id={`${id}-titulo`} title={title} intro={intro} long={longTitle} />
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
