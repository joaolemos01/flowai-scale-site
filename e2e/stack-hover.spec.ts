import { test, expect } from "@playwright/test";

test("habilidade amplia e mostra resumo ao passar o mouse", async ({ page, isMobile }) => {
  test.skip(isMobile, "hover só no desktop");
  await page.goto("/#stack");
  const tile = page.locator("#stack li", { has: page.locator('[data-stack-name="Docker"]') });
  const summary = tile.getByTestId("stack-summary");
  await expect(summary).toHaveCSS("opacity", "0");
  await tile.hover();
  await expect(summary).toHaveCSS("opacity", "1");
  await expect(summary).toContainText("servidor");
});

test("resumo também abre pelo teclado e pelo toque", async ({ page }) => {
  await page.goto("/#stack");
  const tile = page.locator("#stack li", { has: page.locator('[data-stack-name="n8n"]') });
  const summary = tile.getByTestId("stack-summary");
  await tile.focus();
  await expect(summary).toHaveCSS("opacity", "1");
  await expect(tile).toHaveAttribute("aria-describedby", /.+/);
});

test("toda habilidade tem resumo", async ({ page }) => {
  await page.goto("/#stack");
  const tiles = page.locator("#stack li:has([data-stack-name])");
  const n = await tiles.count();
  expect(n).toBe(12);
  for (let i = 0; i < n; i++) {
    const text = (await tiles.nth(i).getByTestId("stack-summary").textContent())?.trim() ?? "";
    expect(text.length).toBeGreaterThan(30);
  }
});
