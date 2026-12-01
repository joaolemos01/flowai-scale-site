import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { heroContent } from "@/content/hero";
import { whatsappLink } from "@/lib/whatsapp";
import { FlowDiagram } from "./FlowDiagram";

export function Hero() {
  return (
    <section id="inicio" data-hero aria-labelledby="hero-titulo" className="relative isolate overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      {/* malha de pontos do canvas de fluxo */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,#000_30%,transparent_75%)]"
      />
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-6">
          <Badge>{heroContent.badge}</Badge>
          <h1 id="hero-titulo" className="mt-7 font-display text-[clamp(2.5rem,6vw,4.25rem)] text-balance">
            {heroContent.title}
          </h1>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-muted text-pretty">{heroContent.subtitle}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={whatsappLink()}>
              <BrandIcon brand="whatsapp" className="size-[18px]" />
              {heroContent.primaryCta}
            </Button>
            <Button href={heroContent.secondaryHref} variant="ghost">
              {heroContent.secondaryCta}
            </Button>
          </div>
        </div>
        <div className="relative min-w-0 lg:col-span-6 lg:pl-6">
          <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(25_67_211/0.28),rgb(56_169_225/0.10)_55%,transparent)] blur-2xl" />
          <FlowDiagram />
        </div>
      </div>
    </section>
  );
}
