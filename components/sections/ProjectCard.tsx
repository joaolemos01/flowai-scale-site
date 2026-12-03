import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { Chip } from "@/components/ui/Chip";

export function ProjectCard({ project }: { project: Project }) {
  const host = project.liveUrl ? new URL(project.liveUrl).host : null;
  return (
    <article data-reveal="" className="group relative grid overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="flex flex-col p-6 sm:p-8 md:p-10">
        <p className="text-[0.9rem] text-muted">{project.context}</p>
        <h4 className="mt-2 font-display text-[1.6875rem] leading-tight">{project.title}</h4>
        <p className="mt-4 text-muted text-pretty">{project.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.slice(0, 5).map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
        <Link
          href={`/projetos/${project.slug}`}
          aria-label={`Ver projeto: ${project.title}`}
          className="mt-8 inline-flex h-11 w-fit items-center rounded-[var(--radius-btn)] bg-accent px-5 font-semibold text-accent-ink transition-colors after:absolute after:inset-0 after:content-[''] hover:bg-accent-hover"
        >
          Ver projeto
        </Link>
      </div>

      <div aria-hidden className="relative min-h-[16rem] border-t border-line bg-bg/60 md:border-l md:border-t-0">
        <div className="absolute inset-x-6 top-6 bottom-0 overflow-hidden rounded-t-[12px] border border-b-0 border-line bg-surface-2 shadow-[0_-20px_60px_-30px_rgb(56_169_225/0.45)] transition-transform duration-500 group-hover:-translate-y-1.5 md:inset-x-10 md:top-10">
          <div className="flex h-8 items-center gap-1.5 border-b border-line px-3">
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
            {host ? <span className="ml-3 truncate text-[0.72rem] text-muted">{host}</span> : null}
          </div>
          {project.captures ? (
            <Image
              src={project.captures.desktop.src}
              alt=""
              width={1440}
              height={900}
              sizes="(min-width: 768px) 560px, 100vw"
              className="h-auto w-full object-cover object-top"
            />
          ) : null}
        </div>
      </div>
    </article>
  );
}
