import { Section } from "@/components/ui/Section";

export default function Home() {
  return (
    <main id="conteudo">
      <section id="inicio" data-hero className="min-h-[100svh] pt-16" />
      <Section id="solucoes" title="Soluções" />
      <Section id="cases" title="Cases" />
      <Section id="stack" title="Stack" />
      <Section id="sobre" title="Sobre" />
    </main>
  );
}
