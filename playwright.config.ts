import { defineConfig, devices } from "@playwright/test";

const PORT = 4173;

// Small smoke matrix: phone + desktop in Chromium, desktop in WebKit (≈ Safari).
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  // Reduced motion by default, so axe and screenshots see every section (no opacity-0 reveals);
  // motion.spec.ts switches it back on to test the reveals themselves.
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    reducedMotion: "reduce",
  },
  projects: [
    {
      name: "chromium-390",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 390, height: 844 },
      },
    },
    {
      name: "chromium-1440",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "webkit-1440",
      use: {
        ...devices["Desktop Safari"],
        viewport: { width: 1440, height: 900 },
      },
    },
  ],
  // Static export + Pages Functions through Cloudflare's local runtime (mock Brevo adapter, no key).
  webServer: {
    command: `pnpm build && pnpm exec wrangler pages dev out --port ${PORT} --compatibility-date=2026-12-01`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
