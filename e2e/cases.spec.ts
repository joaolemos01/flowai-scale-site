import { test, expect } from "@playwright/test";

test("projeto entregue abre página própria", async ({ page }) => {
  await page.goto("/#cases");
  await page.getByRole("link", { name: "Ver projeto: Betânia Batista Advocacia" }).click();
  await expect(page).toHaveURL(/\/projetos\/betania-advocacia$/);
});

test("laboratório lista só repos com portfolio e filtra por linguagem", async ({ page }) => {
  await page.goto("/#cases");
  const lab = page.getByTestId("lab-grid");
  await expect(lab.getByRole("article")).toHaveCount(4);
  await expect(lab).not.toContainText("Repo Oculto");
  await lab.getByRole("button", { name: "Java" }).click();
  await expect(lab.getByRole("article")).toHaveCount(2);
  await expect(lab.getByRole("button", { name: "Java" })).toHaveAttribute("aria-pressed", "true");
  await lab.getByRole("button", { name: "Todos" }).click();
  await expect(lab.getByRole("article")).toHaveCount(4);
});

test("repo com campos nulos não mostra lixo", async ({ page }) => {
  await page.goto("/#cases");
  const card = page.getByTestId("lab-card-repo-nulo");
  await expect(card).not.toContainText("null");
  await expect(card.getByRole("link", { name: "Ver demo" })).toHaveCount(0);
  await expect(card.getByRole("link", { name: "Ver código" })).toHaveAttribute("href", "https://github.com/joaolemos01/repo-nulo");
});

test("fork marcado e link para case", async ({ page }) => {
  await page.goto("/#cases");
  await expect(page.getByTestId("lab-card-dio-spring-boot-learning-track")).toContainText("Trilha de estudos");
  const betania = page.getByTestId("lab-card-site-betania-advocacia");
  await expect(betania.getByRole("link", { name: "Ver case" })).toHaveAttribute("href", "/projetos/betania-advocacia");
  await expect(betania.getByRole("link", { name: "Ver demo" })).toHaveAttribute("href", "https://betaniabatistaadvocacia.com.br");
});
