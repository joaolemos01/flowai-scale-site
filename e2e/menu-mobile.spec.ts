import { test, expect } from "@playwright/test";

for (const size of [
  { width: 390, height: 844 },
  { width: 704, height: 845 },
  { width: 740, height: 360 }, // celular deitado
]) {
  test(`menu cobre a tela com a página rolada (${size.width}x${size.height})`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto("/");
    await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" }));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(1000);
    await page.getByRole("button", { name: "Abrir menu" }).click();

    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    // o painel vai do cabeçalho até o fim da tela, de ponta a ponta
    await expect
      .poll(async () => {
        const b = await menu.boundingBox();
        return b && { left: Math.round(b.x), right: Math.round(b.x + b.width), bottom: Math.round(b.y + b.height) };
      })
      .toEqual({ left: 0, right: size.width, bottom: size.height });

    // nada da página (nem o botão flutuante) fica por cima do menu
    const covered = await page.evaluate(() => {
      const m = document.getElementById("menu-mobile")!;
      const pts = [
        [20, innerHeight - 20],
        [innerWidth / 2, innerHeight - 20],
        [innerWidth - 45, innerHeight - 45],
      ];
      return pts.every(([x, y]) => m.contains(document.elementFromPoint(x, y)));
    });
    expect(covered).toBe(true);

    // em tela baixa o conteúdo rola dentro do menu até o último botão
    const cta = menu.getByRole("link", { name: "Agendar diagnóstico" });
    await cta.scrollIntoViewIfNeeded();
    await expect(cta).toBeInViewport({ ratio: 1 });
  });
}

test("alargar a janela com o menu aberto fecha o menu e libera a página", async ({ page }) => {
  await page.setViewportSize({ width: 704, height: 845 });
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await expect(page.locator("#conteudo")).toHaveAttribute("inert", "");
  await page.setViewportSize({ width: 1200, height: 845 });
  await expect(page.locator("#conteudo")).not.toHaveAttribute("inert", "");
  await expect(page.locator("#menu-mobile")).toHaveCount(0);
});
