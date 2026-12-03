import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { heroContent } from "@/content/hero";
import { whatsappLink } from "@/lib/whatsapp";
import { HeroStage } from "./HeroStage";

export function Hero() {
  return (
    <section id="inicio" data-hero aria-labelledby="hero-titulo" className="relative isolate overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <div className="hero-intro mx-auto flex max-w-[52rem] flex-col items-center text-center">
          <Badge>{heroContent.badge}</Badge>
          <h1 id="hero-titulo" className="mt-7 font-display text-[clamp(2.5rem,6vw,4.25rem)] text-balance">
            {heroContent.title}
          </h1>
          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-muted text-pretty">{heroContent.subtitle}</p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
            <Button href={whatsappLink()}>
              <BrandIcon brand="whatsapp" className="size-[18px]" />
              {heroContent.primaryCta}
            </Button>
            <Button href={heroContent.secondaryHref} variant="ghost">
              {heroContent.secondaryCta}
            </Button>
          </div>
        </div>
        <HeroStage />
      </div>
    </section>
  );
}
