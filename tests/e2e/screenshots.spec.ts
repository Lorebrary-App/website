import { test } from "./fixtures";
import { routes } from "./routes";

// Saves full-page screenshots per project for manual review (docs/08: looked at, not just generated).
for (const route of [...routes, "/does-not-exist"]) {
  test(`screenshot ${route}`, async ({ page }, info) => {
    await page.goto(route);
    // Full-page captures never scroll, so lazy art would stay blank: load it all first.
    await page.evaluate(async () => {
      const imgs = [...document.images];
      imgs.forEach((img) => (img.loading = "eager"));
      await Promise.all(imgs.map((img) => img.decode().catch(() => {})));
      await document.fonts.ready;
    });
    const name =
      route === "/" ? "home" : route.replace(/\W+/g, "-").replace(/^-|-$/g, "");
    await page.screenshot({
      path: `test-results/screens/${info.project.name}/${name}.png`,
      fullPage: true,
    });
  });
}
