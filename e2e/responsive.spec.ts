import { test, expect } from "@playwright/test";

for (const path of ["/", "/projetos/betania-advocacia", "/privacidade", "/termos"]) {
  for (const width of [390, 360]) {
    test(`sem overflow horizontal em ${path} a ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(path);
      await page.mouse.wheel(0, 20000);
      const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
      expect(sw).toBeLessThanOrEqual(cw);
    });
  }
}
