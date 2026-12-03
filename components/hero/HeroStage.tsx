import type { CSSProperties, ReactNode } from "react";
import { Check, Laptop, Workflow } from "lucide-react";
import { heroStage } from "@/content/hero";
import { DevWindow, LiveDot } from "@/components/ui/DevWindow";
import { Mark } from "@/components/brand/Mark";
import { Avatar3D } from "./Avatar3D";
import { FlowDiagram } from "./FlowDiagram";
import { ParallaxStage } from "./ParallaxStage";

/** Item flutuante: camada de parallax (--d) > flutuação contínua (delay) > inclinação fixa. */
function Floating({
  depth,
  delay = 0,
  tilt = 0,
  className = "",
  children,
}: {
  depth: number;
  delay?: number;
  tilt?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`parallax ${className}`} style={{ "--d": depth } as CSSProperties}>
      <div className="float-y" style={{ animationDelay: `${delay}s` }}>
        <div style={{ transform: `rotate(${tilt}deg)` }}>{children}</div>
      </div>
    </div>
  );
}

function Chip({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/85 px-3 py-1.5 font-mono text-[0.75rem] text-text/85 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.7)] backdrop-blur-md">
      <span className="text-accent">{icon}</span>
      {children}
    </span>
  );
}

export function HeroStage() {
  const { avatar, terminal, code, chips, badge, notes } = heroStage;

  return (
    <ParallaxStage className="hero-stage relative mx-auto mt-14 w-full max-w-[1160px] lg:mt-10 lg:h-[620px]">
      {/* brilho atrás da cena */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[34%] -z-10 h-[min(70vw,520px)] w-[min(110vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(25_67_211/0.32),rgb(56_169_225/0.08)_55%,transparent)] lg:top-[44%]" />

      {/* cena 3D (setup + avatar acenando) + chips; no desktop fica no centro do palco */}
      <div className="relative -mx-3 w-[calc(100%+1.5rem)] max-w-[640px] sm:mx-auto sm:w-full lg:absolute lg:left-[47%] lg:top-[40px] lg:w-[800px] lg:max-w-none lg:-translate-x-1/2">
        <Floating depth={6} delay={0.4} className="relative z-10">
          <Avatar3D
            {...avatar}
            priority
            sizes="(min-width: 1024px) 760px, 100vw"
            className="h-auto w-full"
          />
        </Floating>

        <Floating depth={-14} delay={1.2} tilt={-4} className="absolute left-[30%] top-[46%] z-20 hidden sm:block lg:left-[34%] lg:top-[50%]">
          <Chip icon={<Workflow aria-hidden className="size-3.5" />}>{chips[0].label}</Chip>
        </Floating>
        <Floating depth={-18} delay={2.1} tilt={4} className="absolute left-[24%] top-[76%] z-20 hidden sm:block lg:left-[30%] lg:top-[78%]">
          <Chip icon={<Laptop aria-hidden className="size-3.5" />}>{chips[1].label}</Chip>
        </Floating>
      </div>

      {/* diagrama de fluxo existente (mesmo componente), como card flutuante à esquerda no desktop */}
      <Floating depth={-22} delay={0} tilt={-2.5} className="relative z-20 mx-auto mt-8 w-full max-w-[430px] lg:absolute lg:left-0 lg:top-[150px] lg:mt-0 lg:w-[320px]">
        <FlowDiagram />
      </Floating>

      {/* terminal */}
      <Floating depth={-26} delay={0.8} tilt={3} className="relative z-20 mx-auto mt-5 hidden w-full max-w-[430px] md:block lg:absolute lg:-right-2 lg:top-[150px] lg:mt-0 lg:w-[290px]">
        <DevWindow
          title={terminal.title}
          status={
            <span className="inline-flex items-center gap-1.5">
              <LiveDot /> online
            </span>
          }
          bodyClassName="space-y-1.5 p-4 font-mono text-[0.78rem] leading-relaxed"
        >
          {terminal.lines.map((l) => (
            <p key={l.text} className="flex items-center gap-2">
              {l.kind === "cmd" ? (
                <>
                  <span className="text-accent">$</span>
                  <span className="text-text">{l.text}</span>
                </>
              ) : l.kind === "ok" ? (
                <>
                  <Check aria-hidden className="size-3.5 text-accent" strokeWidth={2.5} />
                  <span className="text-muted">{l.text}</span>
                </>
              ) : (
                <>
                  <LiveDot />
                  <span className="text-text/90">{l.text}</span>
                </>
              )}
            </p>
          ))}
          <p aria-hidden className="text-muted">
            <span className="text-accent">$</span> <span className="caret" />
          </p>
        </DevWindow>
      </Floating>

      {/* janela de código */}
      <Floating depth={-16} delay={1.6} tilt={-2} className="z-20 hidden lg:absolute lg:bottom-[8px] lg:left-[33%] lg:block lg:w-[320px]">
        <DevWindow title={code.title} bodyClassName="p-4 font-mono text-[0.76rem] leading-[1.7]">
          <pre className="overflow-hidden">
            {code.lines.map((line, i) => (
              <span key={line} className="block whitespace-pre">
                <span aria-hidden className="mr-3 inline-block w-3 text-right text-muted/50">
                  {i + 1}
                </span>
                <CodeLine text={line} />
              </span>
            ))}
          </pre>
        </DevWindow>
      </Floating>

      {/* selo circular girando */}
      <div aria-hidden className="absolute right-[3%] top-[-34px] hidden size-[104px] lg:block">
        <svg viewBox="0 0 120 120" className="spin-slow size-full">
          <defs>
            <path id="selo-circulo" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
          </defs>
          <text className="fill-muted font-mono text-[9.2px] tracking-[0.12em]">
            <textPath href="#selo-circulo">{badge.repeat(2)}</textPath>
          </text>
        </svg>
        <div className="absolute inset-0 m-auto size-9">
          <Mark className="size-full" weight={34} />
        </div>
      </div>

      {/* micro-textos nas bordas */}
      <p className="absolute left-0 top-[52px] hidden max-w-[12rem] border-t border-line pt-3 text-[0.9rem] text-muted lg:block">{notes.left}</p>
      <p className="absolute bottom-6 right-0 hidden max-w-[13rem] translate-y-[110%] border-t border-line pt-3 text-right text-[0.9rem] text-muted lg:block">
        {notes.right}
      </p>
    </ParallaxStage>
  );
}

/** Realce mínimo de sintaxe para o snippet ilustrativo. */
function CodeLine({ text }: { text: string }) {
  const parts = text.split(/(def |return |\(|\)|\.|:)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p === "def " || p === "return " ? (
          <span key={i} className="text-accent">
            {p}
          </span>
        ) : /^[a-z_]+$/.test(p) && parts[i + 1] === "(" ? (
          <span key={i} className="text-brand">
            {p}
          </span>
        ) : (
          <span key={i} className="text-text/80">
            {p}
          </span>
        ),
      )}
    </>
  );
}
