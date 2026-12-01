import { describe, expect, it } from "vitest";
import { whatsappLink } from "./whatsapp";
import { site } from "@/content/site";

describe("whatsappLink", () => {
  it("usa a mensagem padrão quando nenhuma é passada", () => {
    expect(whatsappLink()).toBe(
      "https://wa.me/5583986783915?text=" + encodeURIComponent(site.whatsapp.defaultMessage),
    );
  });

  it("codifica acentos e caracteres especiais da mensagem", () => {
    expect(whatsappLink("Quero um projeto assim: Betânia & cia")).toContain(
      "text=Quero%20um%20projeto%20assim%3A%20Bet%C3%A2nia%20%26%20cia",
    );
  });
});
