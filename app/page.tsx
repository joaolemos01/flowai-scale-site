import { Hero } from "@/components/hero/Hero";
import { Section } from "@/components/ui/Section";
import { Solutions } from "@/components/sections/Solutions";
import { solutionsIntro } from "@/content/solutions";
import { Cases } from "@/components/sections/Cases";

export default function Home() {
  return (
    <main id="conteudo">
      <Hero />
      <Section id="solucoes" title="Soluções para operar no próximo nível" intro={solutionsIntro}>
        <Solutions />
      </Section>
      <Section id="cases" title="Cases e projetos" intro="O que já está no ar e o que está saindo do laboratório.">
        <Cases />
      </Section>
      <Section id="stack" title="Stack" />
      <Section id="sobre" title="Sobre" />
    </main>
  );
}
