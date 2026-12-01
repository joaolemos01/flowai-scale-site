import { test, expect } from "@playwright/test";

test("abas trocam painel por clique e teclado", async ({ page }) => {
  await page.goto("/#solucoes");
  const section = page.locator("#solucoes");
  const tabs = section.getByRole("tab");
  await expect(tabs).toHaveCount(3);
  await expect(tabs.nth(0)).toHaveAccessibleName("Agentes de IA & Atendimento Autônomo");
  await expect(tabs.nth(1)).toHaveAccessibleName("Orquestração de Processos & Integrações");
  await expect(tabs.nth(2)).toHaveAccessibleName("Engenharia Backend, Dados & Cloud");
  await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");

  await tabs.nth(0).focus();
  await page.keyboard.press("ArrowDown");
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(tabs.nth(1)).toBeFocused();
  await expect(section.getByRole("tabpanel")).toContainText("n8n");

  await page.keyboard.press("End");
  await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");

  await tabs.nth(2).click();
  await expect(section.getByRole("tabpanel")).toContainText("PostgreSQL");
  await expect(section.getByRole("tabpanel").getByRole("link", { name: /Pedir diagnóstico/ })).toHaveAttribute("href", /wa\.me/);
});
