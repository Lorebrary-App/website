import { test as base } from "@playwright/test";

export { expect, type Page } from "@playwright/test";

// The launch splash (D-22) plays on the first Home load of a session and holds the page for ~4s.
// Every test starts as a later load of the session unless it opts in with test.use({ splash: true }).
export const test = base.extend<{ splash: boolean }>({
  splash: [false, { option: true }],
  page: async ({ page, splash }, run) => {
    if (!splash)
      await page.addInitScript(() => {
        try {
          sessionStorage.setItem("lb-splash", "1");
        } catch {}
      });
    await run(page);
  },
});
