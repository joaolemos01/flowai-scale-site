import { test, expect } from "@playwright/test";

test("stack separa produção e formação", async ({ page }) => {
  await page.goto("/#stack");
  const s = page.locator("#stack");
  await expect(s.getByRole("heading", { name: "Em produção" })).toBeVisible();
  await expect(s.getByRole("heading", { name: "Em formação" })).toBeVisible();
  for (const t of ["n8n", "Python", "Java", "PostgreSQL / Supabase", "SQL", "JavaScript", "HTML", "Docker", "APIs REST", "LLMs", "AWS Cloud", "C++"])
    await expect(s.locator(`[data-stack-name="${t}"]`)).toHaveText(t);
  await expect(s).toContainText("certificação em andamento");
  await expect(s).toContainText("autodidata");
});

test("sobre tem título PAS, foto, texto e redes", async ({ page }) => {
  await page.goto("/#sobre");
  const s = page.locator("#sobre");
  await expect(s.getByRole("heading", { level: 2 })).toHaveText(
    "Engenharia de Software & Automação Inteligente: Transformando Gargalos Operacionais em Escala Previsível",
  );
  await expect(s.getByRole("img", { name: "João Lemos" })).toBeVisible();
  await expect(s).toContainText("Empresas não perdem dinheiro por falta de demanda");
  await expect(s.locator("strong", { hasText: "Vamos destravar o próximo nível da sua operação ou projeto?" })).toBeVisible();
  await expect(s.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/joao-lemos-111475360/");
  await expect(s.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/joaolemos01");
  await expect(s).toContainText("CI&T — Java AI Copilot");
  await expect(s).toContainText("UNINASSAU");
});
