import { test, expect } from "@playwright/test";

test("metadata e dados estruturados", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("FlowAI Scale — Automação Inteligente, Agentes de IA e Engenharia de Software");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Agentes de IA/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /opengraph-image/);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "pt_BR");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "http://localhost:3100");

  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent()) ?? "{}");
  const types = ld["@graph"].map((n: { "@type": string }) => n["@type"]);
  expect(types).toEqual(expect.arrayContaining(["Organization", "Person"]));

  const og = await request.get("/opengraph-image");
  expect(og.ok()).toBe(true);
  expect(og.headers()["content-type"]).toContain("image/png");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain("/projetos/betania-advocacia");
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap: http://localhost:3100/sitemap.xml");
});

test("página do projeto tem título próprio", async ({ page }) => {
  await page.goto("/projetos/betania-advocacia");
  await expect(page).toHaveTitle("Betânia Batista Advocacia · FlowAI Scale");
});
