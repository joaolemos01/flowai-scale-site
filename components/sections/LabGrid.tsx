"use client";

import { useMemo, useState } from "react";
import type { LabRepo } from "@/lib/github";
import { site } from "@/content/site";
import { LabCard } from "./LabCard";

const ALL = "Todos";

export function LabGrid({ repos, caseByRepo, now }: { repos: LabRepo[]; caseByRepo: Record<string, string>; now: string }) {
  const [filter, setFilter] = useState<string>(ALL);
  const languages = useMemo(
    () => [...new Set(repos.map((r) => r.language).filter((l): l is string => !!l))].sort((a, b) => a.localeCompare(b, "pt-BR")),
    [repos],
  );
  const visible = filter === ALL ? repos : repos.filter((r) => r.language === filter);

  if (!repos.length) {
    return (
      <div data-testid="lab-grid" className="rounded-[var(--radius-card)] border border-dashed border-line p-8 text-muted">
        Os projetos estão sendo publicados no GitHub.{" "}
        <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-4 hover:underline">
          Ver perfil no GitHub
        </a>
      </div>
    );
  }

  return (
    <div data-testid="lab-grid">
      {languages.length > 1 ? (
        <div role="group" aria-label="Filtrar por linguagem" className="mb-6 flex flex-wrap gap-2">
          {[ALL, ...languages].map((l) => {
            const on = filter === l;
            return (
              <button
                key={l}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(l)}
                className={`rounded-full border px-3.5 py-1.5 text-[0.88rem] transition-colors ${
                  on ? "border-accent/60 bg-accent/12 text-accent" : "border-line text-muted hover:text-text"
                }`}
              >
                {l}
              </button>
            );
          })}
        </div>
      ) : null}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((r) => (
          <li key={r.name} className="min-w-0">
            <LabCard repo={r} caseSlug={caseByRepo[r.name]} now={now} />
          </li>
        ))}
      </ul>
    </div>
  );
}
