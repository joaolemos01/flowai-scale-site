import { site } from "@/content/site";
import { humanizeRepoName } from "./format";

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
      url: r.html_url,
      homepage: blankToNull(r.homepage),
      isFork: Boolean(r.fork),
      pushedAt: r.pushed_at,
    }))
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));
}

export async function fetchLabRepos(): Promise<LabRepo[]> {
  const base = process.env.GITHUB_API_BASE || "https://api.github.com";
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const res = await fetch(`${base}/users/${site.githubUser}/repos?per_page=100`, { headers });
    if (!res.ok) return [];
    const body: unknown = await res.json();
    return Array.isArray(body) ? normalizeRepos(body) : [];
  } catch {
    return [];
  }
}
