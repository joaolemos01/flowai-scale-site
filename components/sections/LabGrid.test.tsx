import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LabGrid } from "./LabGrid";

describe("LabGrid", () => {
  it("mostra estado vazio com link para o GitHub quando não há repos", () => {
    const html = renderToStaticMarkup(<LabGrid repos={[]} caseByRepo={{}} now="2026-12-01T00:00:00Z" />);
    expect(html).toContain("Os projetos estão sendo publicados no GitHub");
    expect(html).toContain('href="https://github.com/joaolemos01"');
  });
});
