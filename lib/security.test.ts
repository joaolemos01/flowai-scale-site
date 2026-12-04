import { describe, expect, it } from "vitest";
import { jsonLdHtml, safeHttpUrl } from "./security";

describe("safeHttpUrl", () => {
  it("aceita http e https", () => {
    expect(safeHttpUrl("https://flowaiscale.tech")).toBe("https://flowaiscale.tech");
    expect(safeHttpUrl("http://exemplo.com/a")).toBe("http://exemplo.com/a");
  });
  it("recusa outros protocolos e lixo", () => {
    expect(safeHttpUrl("javascript:alert(1)")).toBeNull();
    expect(safeHttpUrl("JaVaScRiPt:alert(1)")).toBeNull();
    expect(safeHttpUrl("data:text/html,oi")).toBeNull();
    expect(safeHttpUrl("ftp://x")).toBeNull();
    expect(safeHttpUrl("não é url")).toBeNull();
    expect(safeHttpUrl(null)).toBeNull();
  });
});

describe("jsonLdHtml", () => {
  it("não deixa fechar a tag <script> com dados", () => {
    const html = jsonLdHtml({ name: "</script><script>alert(1)</script>" });
    expect(html).not.toContain("<");
    expect(html).not.toContain(">");
    expect(JSON.parse(html)).toEqual({ name: "</script><script>alert(1)</script>" });
  });
  it("escapa & e separadores de linha", () => {
    const html = jsonLdHtml({ a: "x & y" + String.fromCharCode(0x2028) + "z" });
    expect(html).not.toContain("&");
    expect(html).not.toContain("" + String.fromCharCode(0x2028) + "");
    expect(JSON.parse(html)).toEqual({ a: "x & y" + String.fromCharCode(0x2028) + "z" });
  });
});
