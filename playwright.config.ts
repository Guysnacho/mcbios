import { loadEnvConfig } from "@next/env";
import { defineConfig, devices } from "@playwright/test";

// The dev server reads .env.local; so do the tests.
loadEnvConfig(process.cwd());
// The suite is mocked (e2e/support/mock.ts), so any short name will do.
process.env.NEXT_PUBLIC_ORG = "example";

const PORT = 3150;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  // Chrome is the default; Firefox and WebKit run the same checks: yarn test:e2e:cross
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: [
    { command: "node e2e/support/supabase.mjs", url: "http://127.0.0.1:3151", reuseExistingServer: !process.env.CI },
    {
    command: `yarn dev --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    // Placeholders so the pages render without a .env.local (CI); the real values win when set.
    env: {
      NEXT_PUBLIC_ORG: "example",
      NEXT_PUBLIC_REGISTRATION_FORM_ID: "11111111-2222-3333-4444-555555555555",
      // never the real suite or project, whatever .env.local says
      NEXT_PUBLIC_SUITE_URL: "http://127.0.0.1:3151",
      NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:3151",
      NEXT_PUBLIC_SUPABASE_PUB_KEY: "test-publishable-key",
      NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3150",
    },
    timeout: 180_000,
    },
  ],
});
