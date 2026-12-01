import { test, expect } from "@playwright/test";

test("navbar leva às seções e CTA abre WhatsApp", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("button", { name: "Abrir menu" }).click();
  const nav = page.getByRole("navigation", { name: "Principal" });
  for (const [label, id] of [["Soluções", "solucoes"], ["Cases", "cases"], ["Stack", "stack"], ["Sobre", "sobre"]])
    await expect(nav.getByRole("link", { name: label, exact: true }).first()).toHaveAttribute("href", `/#${id}`);
  await expect(page.getByRole("link", { name: "Agendar diagnóstico" }).first()).toHaveAttribute("href", /wa\.me\/5583986783915/);
});

test("menu mobile fecha com Esc", async ({ page, isMobile }) => {
  test.skip(!isMobile, "só mobile");
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Menu" })).toBeHidden();
});

test("FAB aparece só depois do hero", async ({ page }) => {
  await page.goto("/");
  const fab = page.getByRole("link", { name: "Conversar no WhatsApp" });
  await expect(fab).toBeHidden();
  await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
  await expect(fab).toBeVisible();
  await expect(fab).toHaveAttribute("href", /wa\.me\/5583986783915\?text=Ol%C3%A1/);
});

test("footer tem contatos", async ({ page }) => {
  await page.goto("/");
  const f = page.getByRole("contentinfo");
  await expect(f).toContainText("@flowaiscale");
  await expect(f).toContainText("(83) 98678-3915");
  await expect(f.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/joao-lemos-111475360/");
  await expect(f.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/joaolemos01");
});
