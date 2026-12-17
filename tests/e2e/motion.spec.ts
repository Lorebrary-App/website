import { expect, test } from "@playwright/test";

const opacity = (el: Element) => Number(getComputedStyle(el).opacity);

test.describe("ink reveals with motion allowed", () => {
  test.use({ reducedMotion: "no-preference" });

  test("sections ink in once they scroll into view", async ({ page }) => {
    await page.goto("/");
    const faqHead = page.locator("#faq [data-reveal='fade']").first();
    await expect(faqHead).not.toHaveAttribute("data-revealed");
    expect(await faqHead.evaluate(opacity)).toBe(0);
    await faqHead.scrollIntoViewIfNeeded();
    await expect(faqHead).toHaveAttribute("data-revealed", "");
    await expect.poll(() => faqHead.evaluate(opacity)).toBe(1);
  });
});

test("reduced motion: nothing waits to be revealed", async ({ page }) => {
  await page.goto("/");
  const faqHead = page.locator("#faq [data-reveal='fade']").first();
  expect(await faqHead.evaluate(opacity)).toBe(1);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false, reducedMotion: "no-preference" });

  test("every section is visible", async ({ page }) => {
    await page.goto("/");
    for (const el of await page.locator("[data-reveal='fade']").all()) {
      expect(await el.evaluate(opacity)).toBe(1);
    }
  });
});
