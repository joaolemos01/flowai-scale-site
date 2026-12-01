import { Hero } from "@/components/hero/Hero";
import { Section } from "@/components/ui/Section";

export default function Home() {
  return (
    <main id="conteudo">
      <Hero />
      <Section id="solucoes" title="Soluções" />
      <Section id="cases" title="Cases" />
      <Section id="stack" title="Stack" />
      <Section id="sobre" title="Sobre" />
    </main>
  );
}
