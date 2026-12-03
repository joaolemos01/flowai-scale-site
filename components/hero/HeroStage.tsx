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
      {/* plataforma low-poly sob os pés + brilho */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[38%] -z-10 size-[min(92vw,620px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(25_67_211/0.34),rgb(56_169_225/0.09)_55%,transparent)] lg:top-1/2" />

      {/* avatar + chips (no celular ficam em volta do avatar; no desktop, no centro do palco) */}
      <div className="relative mx-auto h-[380px] w-[260px] sm:h-[430px] sm:w-[290px] lg:absolute lg:bottom-0 lg:left-1/2 lg:h-[560px] lg:w-[340px] lg:-translate-x-1/2">
        <div aria-hidden className="absolute bottom-0 left-1/2 h-[42px] w-[78%] -translate-x-1/2 [clip-path:polygon(12%_0,88%_0,100%_50%,88%_100%,12%_100%,0_50%)] bg-[linear-gradient(90deg,#1943d3,#38a9e1,#a4f7ff)] opacity-25" />
        {/* contraluz atrás do avatar: separa a camisa escura do fundo */}
        <div aria-hidden className="absolute left-1/2 top-[12%] h-[62%] w-[88%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(56_169_225/0.30),rgb(25_67_211/0.16)_55%,transparent)] blur-xl" />
        <div aria-hidden className="absolute bottom-[10px] left-1/2 h-[22px] w-[64%] -translate-x-1/2 rounded-[50%] bg-black/60 blur-md" />
        <Floating depth={6} delay={0.4} className="relative z-10 flex h-full items-end justify-center pb-4">
          <Avatar3D
            {...avatar}
            priority
            sizes="(min-width: 1024px) 240px, 190px"
            className="h-[92%] w-auto"
          />
        </Floating>

        <Floating depth={-14} delay={1.2} tilt={-4} className="absolute -left-10 top-[30%] z-20 sm:-left-16">
          <Chip icon={<Workflow aria-hidden className="size-3.5" />}>{chips[0].label}</Chip>
        </Floating>
        <Floating depth={-18} delay={2.1} tilt={4} className="absolute -right-8 top-[52%] z-20 sm:-right-14">
          <Chip icon={<Laptop aria-hidden className="size-3.5" />}>{chips[1].label}</Chip>
        </Floating>
      </div>

      {/* diagrama de fluxo existente (mesmo componente), como card flutuante à esquerda no desktop */}
      <Floating depth={-22} delay={0} tilt={-2.5} className="relative z-20 mx-auto mt-8 w-full max-w-[430px] lg:absolute lg:left-0 lg:top-[70px] lg:mt-0 lg:w-[340px]">
        <FlowDiagram />
      </Floating>

      {/* terminal */}
      <Floating depth={-26} delay={0.8} tilt={3} className="relative z-20 mx-auto mt-5 hidden w-full max-w-[430px] md:block lg:absolute lg:right-0 lg:top-[40px] lg:mt-0 lg:w-[310px]">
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
      <Floating depth={-16} delay={1.6} tilt={-2} className="z-20 hidden lg:absolute lg:bottom-[56px] lg:right-[28px] lg:block lg:w-[320px]">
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
      <div aria-hidden className="absolute left-[30%] top-[-6px] hidden size-[104px] lg:block">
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
      <p className="absolute bottom-6 left-0 hidden max-w-[12rem] border-t border-line pt-3 text-[0.9rem] text-muted lg:block">{notes.left}</p>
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
