import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3100" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
  webServer: [
    { command: "node e2e/fixtures/github-server.mjs", port: 4010, reuseExistingServer: false },
    {
      command: "npm run build && npx next start -p 3100",
      port: 3100,
      timeout: 300_000,
      reuseExistingServer: false,
      env: { GITHUB_API_BASE: "http://localhost:4010", NEXT_PUBLIC_SITE_URL: "http://localhost:3100" },
    },
  ],
});
