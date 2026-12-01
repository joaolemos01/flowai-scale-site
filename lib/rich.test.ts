import { describe, expect, it } from "vitest";
import { parseBold } from "@/lib/rich";

describe("parseBold", () => {
  it("separa trechos em negrito marcados com **", () => {
    expect(parseBold("Como fundador da **FlowAI Scale** e **engenheiro**.")).toEqual([
      { text: "Como fundador da ", bold: false },
      { text: "FlowAI Scale", bold: true },
      { text: " e ", bold: false },
      { text: "engenheiro", bold: true },
      { text: ".", bold: false },
    ]);
  });
  it("texto sem marcação vira um trecho só", () => {
    expect(parseBold("simples")).toEqual([{ text: "simples", bold: false }]);
  });
});
