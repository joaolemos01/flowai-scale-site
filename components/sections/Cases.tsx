import { getLabRepos } from "@/lib/github-cached";
import { settleLabFeed } from "@/lib/github";
import { caseSlugByRepo, projects } from "@/content/projects";
import { LabGrid } from "./LabGrid";
import { ProjectCard } from "./ProjectCard";

export async function Cases() {
  const { repos, fetchedAt } = await settleLabFeed(getLabRepos);
  return (
    <div className="space-y-20">
      <div>
        <div className="mb-8 max-w-[40rem]">
          <h3 className="text-xl font-semibold">Projetos entregues</h3>
          <p className="mt-2 text-muted">Trabalhos em produção. Abra o projeto para navegar por ele aqui mesmo.</p>
        </div>
        <ul className="space-y-6">
          {projects.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="mb-8 max-w-[40rem]">
          <h3 className="text-xl font-semibold">Do laboratório</h3>
          <p className="mt-2 text-muted">Repositórios publicados no GitHub, atualizados aqui automaticamente.</p>
        </div>
        <LabGrid repos={repos} caseByRepo={caseSlugByRepo()} now={fetchedAt} />
      </div>
    </div>
  );
}
