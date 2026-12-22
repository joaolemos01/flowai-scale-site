import { Hero } from "@/components/hero/Hero";
import { Section } from "@/components/ui/Section";
import { Solutions } from "@/components/sections/Solutions";
import { solutionsIntro } from "@/content/solutions";
import { Cases } from "@/components/sections/Cases";
import { Office } from "@/components/sections/Office";
import { office } from "@/content/office";
import { Stack } from "@/components/sections/Stack";
import { stackIntro } from "@/content/stack";
import { FounderAside, FounderStory } from "@/components/sections/Founder";
import { founder } from "@/content/founder";
import { FlowRail } from "@/components/layout/FlowRail";

export default function Home() {
  return (
    <main id="conteudo">
      <FlowRail />
      <Hero />
      <Section id="solucoes" title="Soluções para operar no próximo nível" intro={solutionsIntro}>
        <Solutions />
      </Section>
      <Section id="cases" title="Cases e projetos" intro="O que já está no ar e o que está saindo do laboratório.">
        <Cases />
      </Section>
      <Section id="escritorio" title={office.title} intro={office.intro}>
        <Office />
      </Section>
      <Section id="stack" title="Arsenal técnico" intro={stackIntro}>
        <Stack />
      </Section>
      <Section id="sobre" title={founder.title} longTitle>
        <div className="grid gap-14 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-20">
          <FounderAside />
          <FounderStory />
        </div>
      </Section>
    </main>
  );
}
