import { describe, expect, it } from "vitest";
import { humanizeRepoName, relativeTimePtBR } from "./format";

describe("humanizeRepoName", () => {
  it("troca hifens por espaços e capitaliza cada palavra", () => {
    expect(humanizeRepoName("api-notificacoes-design-patterns")).toBe("Api Notificacoes Design Patterns");
  });
  it("aceita underscores", () => {
    expect(humanizeRepoName("meu_repo")).toBe("Meu Repo");
  });
});

describe("relativeTimePtBR", () => {
  const now = new Date("2026-12-01T10:00:00Z");
  it("mostra dias", () => {
    expect(relativeTimePtBR("2026-11-28T10:00:00Z", now)).toBe("atualizado há 3 dias");
  });
  it("mostra hoje para menos de 24h", () => {
    expect(relativeTimePtBR("2026-12-01T09:00:00Z", now)).toBe("atualizado hoje");
  });
  it("mostra ontem", () => {
    expect(relativeTimePtBR("2026-11-30T08:00:00Z", now)).toBe("atualizado ontem");
  });
  it("mostra meses", () => {
    expect(relativeTimePtBR("2026-09-01T10:00:00Z", now)).toBe("atualizado há 3 meses");
  });
  it("mostra um mês no singular", () => {
    expect(relativeTimePtBR("2026-10-25T10:00:00Z", now)).toBe("atualizado há 1 mês");
  });
  it("mostra anos", () => {
    expect(relativeTimePtBR("2024-11-01T10:00:00Z", now)).toBe("atualizado há 2 anos");
  });
});
