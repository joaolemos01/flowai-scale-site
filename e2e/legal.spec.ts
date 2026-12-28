import { test, expect } from "@playwright/test";

const pages = [
  { path: "/privacidade", title: "Política de privacidade", link: "Privacidade" },
  { path: "/termos", title: "Termos de serviço", link: "Termos de serviço" },
];

for (const p of pages) {
  test(`${p.path} abre com título, data e contato`, async ({ page, request }) => {
    const res = await page.goto(p.path);
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(`${p.title} · FlowAI Scale`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `http://localhost:3100${p.path}`);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(p.title);
    await expect(main).toContainText("Atualizado em 28 de dezembro de 2026");
    await expect(main).toContainText(/(é a|pela) FlowAI Scale, de João Lemos/);
    await expect(main.getByRole("link", { name: "(83) 93300-3576" })).toHaveAttribute("href", /wa\.me\/5583933003576/);
    expect(await (await request.get("/sitemap.xml")).text()).toContain(p.path);
  });

  test(`rodapé leva a ${p.path}`, async ({ page }) => {
    await page.goto("/");
    await page.getByRole("contentinfo").getByRole("link", { name: p.link, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${p.path}$`));
  });
}

test("a política explica como pedir a exclusão dos dados, em endereço próprio", async ({ page }) => {
  await page.goto("/privacidade#exclusao-de-dados");
  const s = page.locator("#exclusao-de-dados");
  await expect(s.getByRole("heading", { level: 2 })).toHaveText("Como pedir a exclusão dos seus dados");
  await expect(s).toBeInViewport();
});

test("a política é verdadeira: o site não grava cookie nem chama outros domínios", async ({ page, context }) => {
  const outside: string[] = [];
  page.on("request", (r) => {
    if (/^https?:/.test(r.url()) && !r.url().startsWith("http://localhost:3100")) outside.push(r.url());
  });
  for (const path of ["/", "/privacidade", "/termos"]) await page.goto(path, { waitUntil: "networkidle" });
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  expect(outside).toEqual([]);
});
