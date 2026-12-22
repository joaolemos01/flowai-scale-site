import { site } from "@/content/site";
import { humanizeRepoName } from "./format";
import { safeHttpUrl } from "./security";

export type LabRepo = {
  name: string;
  title: string;
  description: string | null;
  language: string | null;
  tags: string[];
  url: string;
  homepage: string | null;
  isFork: boolean;
  pushedAt: string;
};

export const PORTFOLIO_TOPIC = "portfolio";

type RawRepo = {
  name: string;
  topics?: unknown;
  pushed_at: string;
  description?: string | null;
  language?: string | null;
  homepage?: string | null;
  fork?: boolean;
  html_url: string;
};

function isRawRepo(v: unknown): v is RawRepo {
  if (!v || typeof v !== "object") return false;
  const r = v as Record<string, unknown>;
  return typeof r.name === "string" && typeof r.pushed_at === "string" && typeof r.html_url === "string";
}

const blankToNull = (v: string | null | undefined) => (v && v.trim() ? v.trim() : null);

export function normalizeRepos(raw: unknown[]): LabRepo[] {
  return raw
    .filter(isRawRepo)
    .map((r) => ({ r, topics: Array.isArray(r.topics) ? r.topics.filter((t): t is string => typeof t === "string") : [] }))
    .filter(({ topics }) => topics.includes(PORTFOLIO_TOPIC))
    .map(({ r, topics }) => ({
      name: r.name,
      title: humanizeRepoName(r.name),
      description: blankToNull(r.description),
      language: blankToNull(r.language),
      tags: topics.filter((t) => t !== PORTFOLIO_TOPIC),
      url: safeHttpUrl(r.html_url) ?? `https://github.com/${site.githubUser}/${r.name}`,
      homepage: safeHttpUrl(blankToNull(r.homepage)),
      isFork: Boolean(r.fork),
      pushedAt: r.pushed_at,
    }))
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));
}

/** Busca e normaliza. Lança em qualquer falha para que o cache mantenha a última versão boa. */
export async function fetchLabRepos(): Promise<LabRepo[]> {
  const base = process.env.GITHUB_API_BASE || "https://api.github.com";
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`${base}/users/${site.githubUser}/repos?per_page=100`, { headers });
  if (!res.ok) throw new Error(`GitHub respondeu ${res.status}`);
  const body: unknown = await res.json();
  if (!Array.isArray(body)) throw new Error("Resposta inesperada da API do GitHub");
  return normalizeRepos(body);
}

export type LabFeed = { repos: LabRepo[]; fetchedAt: string };

/** Fora do cache: se não houver versão boa em cache e a carga falhar, mostra o estado vazio em vez de quebrar a página. */
export async function settleLabFeed(load: () => Promise<LabFeed>): Promise<LabFeed> {
  try {
    return await load();
  } catch (err) {
    console.warn("[lab] feed do GitHub indisponível:", err instanceof Error ? err.message : err);
    return { repos: [], fetchedAt: "" };
  }
}

/**
 * Carga usada dentro do cache. No build, uma falha do GitHub (fora do ar ou limite de consultas) vira feed vazio,
 * porque um erro ali derrubaria o deploy inteiro. Com o site no ar, lança: a revalidação falha e a última versão boa fica.
 */
export async function loadLabFeed(building: boolean): Promise<{ feed: LabFeed; degraded: boolean }> {
  try {
    return { feed: { repos: await fetchLabRepos(), fetchedAt: new Date().toISOString() }, degraded: false };
  } catch (err) {
    if (!building) throw err;
    console.warn("[lab] build sem o feed do GitHub:", err instanceof Error ? err.message : err);
    return { feed: { repos: [], fetchedAt: new Date().toISOString() }, degraded: true };
  }
}
