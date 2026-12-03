import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ProjectViewer } from "@/components/project/ProjectViewer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projetos/${project.slug}` },
    openGraph: { title: `${project.title} · FlowAI Scale`, description: project.summary },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const steps = [
    { title: "Desafio", text: project.challenge },
    { title: "Arquitetura", text: project.architecture },
    { title: "Impacto", text: project.impact },
  ];

  return (
    <main id="conteudo" className="pt-28 pb-24 md:pt-32">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <Link href="/#cases" className="inline-flex items-center gap-2 text-[0.95rem] text-muted transition-colors hover:text-accent">
          <ArrowLeft aria-hidden className="size-4" />
          Voltar para os cases
        </Link>

        <header className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-[44rem]">
            <p className="text-muted">{project.context}</p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,5vw,3.375rem)] text-balance">{project.title}</h1>
            <p className="mt-5 text-lg text-muted text-pretty">{project.summary}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {project.liveUrl ? (
              <Button href={project.liveUrl}>
                <ArrowUpRight aria-hidden className="size-[18px]" />
                Abrir site real
              </Button>
            ) : null}
            {project.repoName ? (
              <Button href={`https://github.com/${site.githubUser}/${project.repoName}`} variant="ghost">
                <BrandIcon brand="github" className="size-[18px]" />
                Ver código
              </Button>
            ) : null}
          </div>
        </header>

        <div className="mt-12">
          <ProjectViewer project={project} />
        </div>

        <section aria-label="Como o projeto foi feito" className="mt-20">
          <ol className="grid gap-px overflow-hidden rounded-[var(--radius-panel)] border border-line bg-line md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} data-reveal="" className="bg-surface p-7 md:p-8">
                <span className="text-[0.9rem] text-accent">
                  {i + 1} de {steps.length}
                </span>
                <h2 className="mt-2 font-display text-xl">{s.title}</h2>
                <p className="mt-3 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </section>

        <section className="mt-20 flex flex-col items-start justify-between gap-6 rounded-[var(--radius-panel)] border border-line bg-surface p-8 md:flex-row md:items-center md:p-10">
          <div className="max-w-[36rem]">
            <h2 className="font-display text-2xl">Quer algo assim para a sua empresa?</h2>
            <p className="mt-2 text-muted">Conte o que você precisa e receba um diagnóstico técnico direto pelo WhatsApp.</p>
          </div>
          <Button href={whatsappLink(`Olá, João! Vi o projeto ${project.title} no site e quero um projeto assim.`)}>
            <BrandIcon brand="whatsapp" className="size-[18px]" />
            Quero um projeto assim
          </Button>
        </section>
      </div>
    </main>
  );
}
