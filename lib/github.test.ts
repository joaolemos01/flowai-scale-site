import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchLabRepos, loadLabFeed, normalizeRepos, settleLabFeed } from "./github";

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
      tags: ["java"], homepage: null, description: null, language: null, url: "https://github.com/joaolemos01/a", title: "A",
    });
  });
  it("descarta homepage que não é http(s)", () => {
    const out = normalizeRepos([{ name: "z", topics: ["portfolio"], pushed_at: "2026-11-01T00:00:00Z", homepage: "javascript:alert(1)", html_url: "https://github.com/u/z" }]);
    expect(out[0].homepage).toBeNull();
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

  it("lança quando a API responde erro, para o cache manter a última versão boa", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 403 }));
    await expect(fetchLabRepos()).rejects.toThrow("403");
  });
  it("lança quando a rede falha", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    await expect(fetchLabRepos()).rejects.toThrow("offline");
  });
  it("lança quando o corpo não é uma lista", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ message: "x" }) }));
    await expect(fetchLabRepos()).rejects.toThrow();
  });
  it("busca o usuário configurado e normaliza", async () => {
    const f = vi.fn().mockResolvedValue({ ok: true, json: async () => raw });
    vi.stubGlobal("fetch", f);
    const out = await fetchLabRepos();
    expect(f.mock.calls[0][0]).toBe("https://api.github.com/users/joaolemos01/repos?per_page=100");
    expect(out.map((r) => r.name)).toEqual(["b", "a"]);
  });
});

describe("settleLabFeed", () => {
  it("devolve o feed quando a carga funciona", async () => {
    const feed = { repos: [], fetchedAt: "2026-12-01T00:00:00Z" };
    await expect(settleLabFeed(async () => feed)).resolves.toBe(feed);
  });
  it("cai no feed vazio quando não há nada em cache e a carga falha", async () => {
    await expect(settleLabFeed(async () => { throw new Error("403"); })).resolves.toMatchObject({ repos: [] });
  });
});

describe("loadLabFeed", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("no build, falha do GitHub vira feed vazio em vez de derrubar o deploy", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 403 }));
    await expect(loadLabFeed(true)).resolves.toMatchObject({ feed: { repos: [] }, degraded: true });
  });
  it("com o site no ar, falha lança para o cache manter a última versão boa", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 403 }));
    await expect(loadLabFeed(false)).rejects.toThrow("403");
  });
  it("sucesso devolve o feed completo", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => raw }));
    const r = await loadLabFeed(true);
    expect(r.degraded).toBe(false);
    expect(r.feed.repos).toHaveLength(2);
  });
});
