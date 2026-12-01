import { test, expect } from "@playwright/test";

test("captura navegável alterna desktop/mobile e rola", async ({ page }) => {
  await page.goto("/projetos/betania-advocacia");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Betânia Batista Advocacia");
  await expect(page.getByTestId("browser-frame")).toContainText("betaniabatistaadvocacia.com.br");

  const scroller = page.getByTestId("capture-scroll");
  await expect(scroller).toBeVisible();
  await scroller.evaluate((el) => {
    // garante conteúdo rolável mesmo antes da imagem carregar
    el.scrollTo(0, 600);
  });
  await expect.poll(() => scroller.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);

  await page.getByRole("radio", { name: "Mobile" }).check();
  await expect(page.getByTestId("phone-frame")).toBeVisible();
  await page.getByRole("radio", { name: "Desktop" }).check();
  await expect(page.getByTestId("browser-frame")).toBeVisible();

  await expect(page.getByRole("link", { name: "Abrir site real" })).toHaveAttribute("href", "https://betaniabatistaadvocacia.com.br");
  await expect(page.getByRole("link", { name: "Ver código" })).toHaveAttribute("href", "https://github.com/joaolemos01/site-betania-advocacia");
  await expect(page.getByRole("link", { name: "Quero um projeto assim" })).toHaveAttribute("href", /wa\.me/);
  await expect(page.getByRole("heading", { name: "Desafio" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Arquitetura" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Impacto" })).toBeVisible();
});

test("slug inexistente dá 404", async ({ page }) => {
  const res = await page.goto("/projetos/nao-existe");
  expect(res?.status()).toBe(404);
});
