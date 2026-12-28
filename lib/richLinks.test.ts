import { describe, expect, it } from "vitest";
import { parseLinks } from "@/lib/richLinks";

describe("parseLinks", () => {
  it("separa texto e links https", () => {
    expect(parseLinks("Veja a [política](https://exemplo.com/a) deles.")).toEqual([
      { text: "Veja a " },
      { text: "política", href: "https://exemplo.com/a" },
      { text: " deles." },
    ]);
  });
  it("não cria link para endereço que não é https", () => {
    expect(parseLinks("[x](javascript:alert(1))")).toEqual([{ text: "[x](javascript:alert(1))" }]);
  });
});
