import { test, expect } from "@playwright/test";

for (const path of ["/", "/projetos/betania-advocacia", "/privacidade", "/termos"]) {
  test(`cabeçalhos de segurança em ${path}`, async ({ request }) => {
    const res = await request.get(path);
    const h = res.headers();
    expect(h["x-powered-by"]).toBeUndefined();
    expect(h["strict-transport-security"]).toContain("max-age=63072000");
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["x-frame-options"]).toBe("DENY");
    expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(h["permissions-policy"]).toContain("camera=()");
    const csp = h["content-security-policy"];
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).not.toContain("unsafe-eval");
  });
}

test("página funciona com a CSP (sem violações no console)", async ({ page }) => {
  const violations: string[] = [];
  page.on("console", (m) => {
    if (/Content Security Policy|Refused to/i.test(m.text())) violations.push(m.text());
  });
  await page.goto("/");
  await expect(page.getByTestId("flow-diagram")).toBeVisible();
  await page.goto("/projetos/betania-advocacia");
  await expect(page.getByTestId("capture-scroll")).toBeVisible();
  expect(violations).toEqual([]);
});
