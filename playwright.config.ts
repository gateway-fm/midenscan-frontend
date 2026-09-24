import { defineConfig, devices } from "@playwright/test";

import { E2E } from "./e2e/fixtures";

// End-to-end UI checks against a running MidenScan stack (see e2e/README.md).
// The stack is external: start it first (locally via midenscan-ops/local) or point
// E2E_BASE_URL / E2E_GRAPHQL_URL at a deployed environment.
export default defineConfig({
  testDir: "./e2e",
  timeout: 90_000,
  expect: { timeout: 30_000 },
  // The backend caches verification lookups; running serially keeps the
  // registry traffic predictable and the assertions independent of ordering.
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never", outputFolder: "playwright-report" }]],
  use: {
    baseURL: E2E.baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
