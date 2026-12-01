import { test, expect } from "@playwright/test";

test("hero com headline e CTAs", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Tire o gargalo da sua operação. Deixe a escala fluir.");
  await expect(page.getByText("Engenharia de Software & Automação Inteligente").first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Falar com especialista no WhatsApp" })).toHaveAttribute("href", /wa\.me/);
  await expect(page.getByRole("link", { name: "Explorar soluções & cases" })).toHaveAttribute("href", "/#solucoes");
});

test("diagrama anima por padrão", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("flow-diagram")).toHaveAttribute("data-animated", "true");
});

test("diagrama estático com movimento reduzido", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", baseURL: "http://localhost:3100" });
  const page = await ctx.newPage();
  await page.goto("/");
  const d = page.getByTestId("flow-diagram");
  await expect(d).toHaveAttribute("data-animated", "false");
  await expect(d.getByText("Reunião marcada às 14h")).toBeVisible();
  await ctx.close();
});
