"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Bot, Check, Server, Workflow, type LucideIcon } from "lucide-react";
import { solutions, type Solution } from "@/content/solutions";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { whatsappLink } from "@/lib/whatsapp";
import { LiveDot } from "@/components/ui/DevWindow";

const ICONS: Record<Solution["id"], LucideIcon> = { agentes: Bot, processos: Workflow, backend: Server };

export function Solutions() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    const n = (i + solutions.length) % solutions.length;
    setActive(n);
    tabsRef.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const map: Record<string, () => void> = {
      ArrowDown: () => select(active + 1),
      ArrowRight: () => select(active + 1),
      ArrowUp: () => select(active - 1),
      ArrowLeft: () => select(active - 1),
      Home: () => select(0),
      End: () => select(solutions.length - 1),
    };
    const fn = map[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-8">
      <div
        role="tablist"
        data-reveal=""
        aria-label="Soluções"
        className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
      >
        {solutions.map((s, i) => {
          const Icon = ICONS[s.id];
          const selected = i === active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabsRef.current[i] = el;
              }}
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={selected}
              aria-controls={`painel-${s.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKey}
              className={`group relative flex min-w-[16rem] snap-start items-start gap-3.5 rounded-[var(--radius-card)] border p-4 text-left transition-colors lg:min-w-0 ${
                selected ? "border-accent/45 bg-surface" : "border-line bg-surface/40 hover:bg-surface/80"
              }`}
            >
              <span
                aria-hidden
                className={`mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] border transition-colors ${
                  selected ? "border-accent/40 bg-accent/12 text-accent" : "border-line text-muted group-hover:text-text"
                }`}
              >
                <Icon className="size-[18px]" strokeWidth={1.8} />
              </span>
              <span className="min-w-0">
                <span className={`block font-semibold leading-snug ${selected ? "text-text" : "text-text/80"}`}>{s.tab}</span>
                <span aria-hidden className="mt-1 hidden text-[0.9rem] leading-snug text-muted lg:block">
                  {s.summary}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div data-reveal="" className="relative min-h-[34rem] overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface">
        <div aria-hidden className="flex h-10 items-center gap-3 border-b border-line px-5 font-mono text-[0.75rem] text-muted">
          <span className="flex gap-1.5">
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
          </span>
          <span className="min-w-0 flex-1 truncate">~/flowai/solucoes/{solutions[active].id}.md</span>
          <span className="inline-flex shrink-0 items-center gap-1.5">
            <LiveDot /> disponível
          </span>
        </div>
        <div className="p-6 sm:p-8 md:p-10">
        {solutions.map((current, i) => (
          <div
            key={current.id}
            role="tabpanel"
            id={`painel-${current.id}`}
            aria-labelledby={`tab-${current.id}`}
            tabIndex={0}
            hidden={i !== active}
            className="panel-in rounded-md"
          >
            <h3 className="font-display text-[1.6875rem] leading-tight">{current.tab}</h3>
            <p className="mt-4 max-w-[40rem] text-muted text-pretty">{current.problem}</p>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="text-[0.95rem] font-semibold">O que entregamos</h4>
                <ul className="mt-3 space-y-2.5">
                  {current.deliverables.map((d) => (
                    <li key={d} className="flex gap-2.5 text-[0.98rem] text-text/85">
                      <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.2} />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[0.95rem] font-semibold">O que sua operação passa a ter</h4>
                <ul className="mt-3 space-y-2.5">
                  {current.capabilities.map((c) => (
                    <li key={c} className="border-l border-accent/40 pl-3.5 text-[0.98rem] text-text/85">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {current.tech.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>

            <div className="mt-9 border-t border-line pt-7">
              <Button href={whatsappLink(current.whatsappMessage)}>
                <BrandIcon brand="whatsapp" className="size-[18px]" />
                Pedir diagnóstico desta área
              </Button>
            </div>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}
