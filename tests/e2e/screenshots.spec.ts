import { test } from "@playwright/test";
import { routes } from "./routes";

// Saves full-page screenshots per project for manual review (docs/08: looked at, not just generated).
for (const route of [...routes, "/does-not-exist"]) {
  test(`screenshot ${route}`, async ({ page }, info) => {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const name =
      route === "/" ? "home" : route.replace(/\W+/g, "-").replace(/^-|-$/g, "");
    await page.screenshot({
      path: `test-results/screens/${info.project.name}/${name}.png`,
      fullPage: true,
    });
  });
}
