import { defineConfig, devices } from "@playwright/test";

const PORT = 8788;

// Viewports from docs/09 task 0.4.
const viewports = {
  "390": { width: 390, height: 844 },
  "820": { width: 820, height: 1180 },
  "1280": { width: 1280, height: 720 },
  "1440": { width: 1440, height: 900 },
};

const browsers = {
  chromium: devices["Desktop Chrome"],
  webkit: devices["Desktop Safari"],
};

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    ...Object.entries(browsers).flatMap(([browser, device]) =>
      Object.entries(viewports).map(([name, viewport]) => ({
        name: `${browser}-${name}`,
        use: { ...device, viewport },
      })),
    ),
    {
      name: "chromium-1440-reduced-motion",
      use: {
        ...devices["Desktop Chrome"],
        viewport: viewports["1440"],
        contextOptions: { reducedMotion: "reduce" },
      },
    },
  ],
  // Serve the static export through Cloudflare's local Pages runtime, so
  // clean URLs, 404.html, _headers and Pages Functions behave as on Pages.
  webServer: {
    command: `pnpm build && pnpm exec wrangler pages dev out --port ${PORT} --compatibility-date=2026-12-01`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
