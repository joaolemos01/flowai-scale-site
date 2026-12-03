"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { Bot, CalendarCheck, Database, MessageCircle, type LucideIcon } from "lucide-react";
import { flowSteps, type FlowStepId } from "@/content/hero";

const ICONS: Record<FlowStepId, LucideIcon> = {
  lead: MessageCircle,
  agent: Bot,
  db: Database,
  conversion: CalendarCheck,
};

const STEP_MS = 1500;
const HOLD_MS = 2600;
const LAST = flowSteps.length - 1;

export function FlowDiagram() {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const animated = !reduce;
  const [step, setStep] = useState(0);
  const current = animated ? step : LAST;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "-10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!animated || !inView) return;
    const t = setTimeout(() => setStep((s) => (s >= LAST ? 0 : s + 1)), step >= LAST ? HOLD_MS : STEP_MS);
    return () => clearTimeout(t);
  }, [animated, inView, step]);

  return (
    <div
      ref={ref}
      data-testid="flow-diagram"
      data-animated={animated ? "true" : "false"}
      className="relative rounded-[var(--radius-panel)] border border-line bg-surface/55 p-5 backdrop-blur-md sm:p-6"
    >
      <p className="sr-only">
        Exemplo de fluxo automatizado: uma mensagem de lead chega pelo WhatsApp, um agente de IA identifica a intenção,
        o lead é registrado no Postgres ou CRM e a conversa termina com uma reunião marcada.
      </p>
      <div aria-hidden>
        <div className="mb-5 flex items-center justify-between font-mono text-[0.75rem] text-muted">
          <span>atendimento-whatsapp.flow</span>
          <span className="inline-flex items-center gap-2">
            <span className="relative flex size-2">
              {animated ? <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/60" /> : null}
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            ativo 24/7
          </span>
        </div>

        <ol className="relative">
          {flowSteps.map((s, i) => {
            const Icon = ICONS[s.id];
            const reached = i <= current;
            const isActive = i === current;
            const isLast = i === LAST;
            return (
              <li key={s.id} className="relative">
                <div
                  className={`relative z-10 flex items-start gap-3.5 rounded-[var(--radius-card)] border px-4 py-3.5 transition-colors duration-500 ${
                    isActive
                      ? "border-accent/55 bg-surface-2/90 shadow-[0_0_0_4px_rgb(185_252_1/0.07)]"
                      : "border-line bg-surface-2/50"
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] border transition-colors duration-500 ${
                      reached ? "border-accent/40 bg-accent/12 text-accent" : "border-line text-muted"
                    }`}
                  >
                    <Icon className="size-[18px]" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[0.95rem] font-semibold">{s.label}</span>
                      {isLast ? (
                        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
                          <defs>
                            <linearGradient id="flow-arrow" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
                              <stop stopColor="#1943D3" />
                              <stop offset=".55" stopColor="#38A9E1" />
                              <stop offset="1" stopColor="#A4F7FF" />
                            </linearGradient>
                          </defs>
                          <path d="M5 13l4 3L19 5M12 5h7v7" stroke="url(#flow-arrow)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity={reached ? 1 : 0.3} />
                        </svg>
                      ) : null}
                    </div>
                    <p className="mt-1 break-words font-mono text-[0.78rem] text-muted sm:truncate">
                      {reached ? (
                        <span key={`on-${s.id}`} className="payload-in text-text/85 sm:truncate">
                          {s.payload}
                        </span>
                      ) : (
                        <span key={`off-${s.id}`}>aguardando…</span>
                      )}
                    </p>
                  </div>
                </div>

                {!isLast ? (
                  <div className="relative ml-[2.15rem] h-8 w-px bg-line">
                    {animated && i === current ? (
                      <span
                        key={`pulse-${i}-${step}`}
                        className="flow-pulse absolute -left-[3px] top-0 size-[7px] rounded-full"
                        style={{ animationDuration: `${STEP_MS}ms` }}
                      />
                    ) : null}
                    <span
                      className="absolute inset-0 origin-top transition-transform duration-700"
                      style={{ background: "var(--gradient-brand)", transform: `scaleY(${i < current ? 1 : 0})` }}
                    />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
