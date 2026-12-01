import { test, expect } from "@playwright/test";

test("sem erro de hidratação com movimento reduzido", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", baseURL: "http://localhost:3100" });
  const page = await ctx.newPage();
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByTestId("flow-diagram")).toHaveAttribute("data-animated", "false");
  expect(errors.filter((e) => /hydrat/i.test(e))).toEqual([]);
  await ctx.close();
});

test("menu mobile prende o foco dentro do diálogo", async ({ page, isMobile }) => {
  test.skip(!isMobile, "só mobile");
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await expect(dialog.getByRole("link", { name: "Soluções" })).toBeFocused();
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    const inside = await page.evaluate(() => {
      const d = document.getElementById("menu-mobile");
      const t = document.querySelector('button[aria-controls="menu-mobile"]');
      return !!d?.contains(document.activeElement) || document.activeElement === t;
    });
    expect(inside).toBe(true);
  }
});
