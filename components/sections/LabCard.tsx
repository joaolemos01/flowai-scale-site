import Link from "next/link";
import type { LabRepo } from "@/lib/github";
import { relativeTimePtBR } from "@/lib/format";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";

const linkCls = "inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-muted transition-colors hover:text-accent";

export function LabCard({ repo, caseSlug, now }: { repo: LabRepo; caseSlug?: string; now: string }) {
  return (
    <article
      data-reveal=""
      data-testid={`lab-card-${repo.name}`}
      className="flex h-full min-w-0 flex-col rounded-[var(--radius-card)] border border-line bg-surface/60 p-5 transition-colors hover:border-white/15"
    >
      <div className="flex items-center justify-between gap-3 font-mono text-[0.75rem] text-muted">
        {repo.language ? (
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="size-2 rounded-full bg-muted/70" />
            {repo.language}
          </span>
        ) : (
          <span />
        )}
        <span>{relativeTimePtBR(repo.pushedAt, new Date(now))}</span>
      </div>

      <p aria-hidden className="mt-4 truncate font-mono text-[0.75rem] text-muted/80">
        <span className="text-accent">$</span> git clone {site.githubUser}/{repo.name}
      </p>
      <h4 className="mt-1.5 text-lg font-semibold leading-snug">{repo.title}</h4>
      {repo.isFork ? (
        <span className="mt-2 w-fit rounded-full border border-line px-2.5 py-0.5 text-[0.78rem] text-muted">Trilha de estudos</span>
      ) : null}
      {repo.description ? <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{repo.description}</p> : null}

      {repo.tags.length ? (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologias">
          {repo.tags.map((t) => (
            <li key={t} className="rounded-full bg-surface-2 px-2.5 py-0.5 font-mono text-[0.72rem] text-muted">
              {t}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5">
        <a href={repo.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
          <BrandIcon brand="github" className="size-4" />
          Ver código
        </a>
        {repo.homepage ? (
          <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className={linkCls}>
            <ArrowUpRight aria-hidden className="size-4" />
            Ver demo
          </a>
        ) : null}
        {caseSlug ? (
          <Link href={`/projetos/${caseSlug}`} className={`${linkCls} text-accent`}>
            Ver case
          </Link>
        ) : null}
      </div>
    </article>
  );
}
