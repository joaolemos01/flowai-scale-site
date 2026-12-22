import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { JsonLd } from "./JsonLd";

describe("JsonLd", () => {
  it("usa o escape seguro no conteúdo do script", () => {
    const html = renderToStaticMarkup(<JsonLd />);
    const body = html.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "");
    expect(body).not.toMatch(/[<>&]/);
    const person = JSON.parse(body)["@graph"].find((n: { "@type": string }) => n["@type"] === "Person");
    expect(person.jobTitle).toBe("Fundador & Engenheiro");
  });
});
