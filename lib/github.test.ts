import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchLabRepos, normalizeRepos } from "./github";

const raw = [
  { name: "a", topics: ["portfolio", "java"], pushed_at: "2026-11-20T00:00:00Z", description: null, language: null, homepage: "", fork: false, html_url: "u/a" },
  { name: "b", topics: ["portfolio"], pushed_at: "2026-11-30T00:00:00Z", description: "d", language: "HTML", homepage: "https://x.com", fork: true, html_url: "u/b" },
  { name: "c", topics: [], pushed_at: "2026-12-01T00:00:00Z", description: "x", language: "Go", homepage: null, fork: false, html_url: "u/c" },
];

describe("normalizeRepos", () => {
  it("mantém só repos com topic portfolio, do mais recente ao mais antigo", () => {
    expect(normalizeRepos(raw).map((r) => r.name)).toEqual(["b", "a"]);
  });
  it("remove portfolio das tags e normaliza campos vazios para null", () => {
    expect(normalizeRepos(raw)[1]).toMatchObject({
      tags: ["java"], homepage: null, description: null, language: null, url: "u/a", title: "A",
    });
  });
  it("marca forks", () => {
    expect(normalizeRepos(raw)[0].isFork).toBe(true);
  });
  it("ignora itens malformados", () => {
    expect(normalizeRepos([null, 42, { name: "x" }])).toEqual([]);
  });
});

describe("fetchLabRepos", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("devolve [] quando a API responde erro (ex.: limite estourado)", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 403 }));
    await expect(fetchLabRepos()).resolves.toEqual([]);
  });
  it("devolve [] quando a rede falha", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    await expect(fetchLabRepos()).resolves.toEqual([]);
  });
  it("devolve [] quando o corpo não é uma lista", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ message: "x" }) }));
    await expect(fetchLabRepos()).resolves.toEqual([]);
  });
  it("busca o usuário configurado e normaliza", async () => {
    const f = vi.fn().mockResolvedValue({ ok: true, json: async () => raw });
    vi.stubGlobal("fetch", f);
    const out = await fetchLabRepos();
    expect(f.mock.calls[0][0]).toBe("https://api.github.com/users/joaolemos01/repos?per_page=100");
    expect(out.map((r) => r.name)).toEqual(["b", "a"]);
  });
});
