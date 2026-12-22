import { test, expect } from "@playwright/test";

test("a capa não carrega o 3D; o botão entra e dá para voltar", async ({ page }) => {
  const pesados: string[] = [];
  const erros: string[] = [];
  const locais: string[] = [];
  page.on("request", (r) => {
    if (/\/escritorio\/(assets|modelos|pessoas)\//.test(r.url())) pesados.push(r.url());
    if (r.url().includes(":5191")) locais.push(r.url());
  });
  page.on("console", (m) => {
    if (m.type() === "error" || /Content Security Policy|Peça não carregou/i.test(m.text())) erros.push(m.text());
  });

  await page.goto("/#escritorio");
  const entrar = page.getByRole("link", { name: "Entrar no escritório" });
  await entrar.scrollIntoViewIfNeeded();
  await expect(entrar).toBeVisible();
  expect(pesados).toEqual([]);

  await entrar.click();
  await expect(page).toHaveURL(/\/escritorio$/);
  await expect(page.locator("canvas")).toBeVisible();
  await expect(page.getByRole("status")).toBeHidden({ timeout: 20_000 });
  expect(pesados.some((u) => u.endsWith(".glb"))).toBe(true);
  await expect(page.getByText("Demonstração")).toBeVisible();
  expect(pesados.some((u) => u.includes("/pessoas/"))).toBe(true);
  // a demonstração nunca procura o programa que lê as sessões de verdade
  expect(locais).toEqual([]);
  expect(erros).toEqual([]);

  await page.getByRole("link", { name: "Voltar ao site" }).click();
  await expect(page).toHaveURL(/\/#escritorio$/);
});
