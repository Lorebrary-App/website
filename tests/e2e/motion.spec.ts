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

// Showpieces (D-21) with motion allowed, against the built site and its CSP.
test.describe("showpieces with motion allowed", () => {
  test.use({ reducedMotion: "no-preference" });

  test("whole page runs without console errors or CSP violations", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    for (let y = 0; y < 30; y++) {
      await page.mouse.wheel(0, 900);
      await page.waitForTimeout(40);
    }
    await page.waitForTimeout(400);
    expect(errors).toEqual([]);
  });

  test("hero intro: email field usable at once, headline inked in", async ({
    page,
  }) => {
    await page.goto("/");
    const email = page.locator("#waitlist").getByLabel("Join the waitlist");
    await email.fill("reader@example.com");
    await expect(email).toHaveValue("reader@example.com");
    const words = page.locator('h1 [data-intro="word"]');
    await expect(words).toHaveCount(7);
    await expect
      .poll(() => words.last().evaluate((el) => getComputedStyle(el).opacity), {
        timeout: 2500,
      })
      .toBe("1");
    await expect(page.locator("html")).toHaveAttribute("data-intro", "done");
  });

  test("the Grand Library grows as the page scrolls", async ({ page }) => {
    await page.goto("/");
    const lib = page.locator("#grand-library");
    await expect(lib).toHaveAttribute("data-level", "1");
    await page.evaluate(() => {
      const t = document.querySelector<HTMLElement>(
        "#grand-library .lib-track",
      )!;
      const top = t.getBoundingClientRect().top + scrollY;
      scrollTo(0, top + (t.offsetHeight - innerHeight) * 0.8);
    });
    await expect
      .poll(async () => Number(await lib.getAttribute("data-level")))
      .toBeGreaterThan(6);
  });

  test("the buildings rise stage by stage on scroll", async ({ page }) => {
    await page.goto("/");
    const last = page.locator("[data-stages] [data-stage]").last();
    await last.scrollIntoViewIfNeeded();
    await page.evaluate(() => scrollBy(0, innerHeight * 0.6));
    await expect
      .poll(() => last.evaluate((el) => getComputedStyle(el).clipPath))
      .toMatch(/^inset\(0(%|px)/);
  });

  test("a faint Inklings talent inks in by click and by Enter", async ({
    page,
  }) => {
    await page.goto("/");
    const talents = page.locator(".inklings [role=button]");
    await talents.first().scrollIntoViewIfNeeded();
    await expect(talents).toHaveCount(2);
    await talents.first().click();
    await expect(talents).toHaveCount(3);
    await talents.last().focus();
    await page.keyboard.press("Enter");
    await expect(talents).toHaveCount(2);
    await page.getByRole("button", { name: "Start over" }).click();
    await expect(talents).toHaveCount(2);
  });

  test("the page-turn gallery turns by button and arrow key", async ({
    page,
  }) => {
    await page.goto("/");
    const book = page.locator("#inside .book");
    await book.scrollIntoViewIfNeeded();
    await expect(book.getByText("1 of 5", { exact: true })).toBeVisible();
    await book.getByRole("button", { name: "Next screen" }).click();
    await expect(book.getByText("2 of 5", { exact: true })).toBeVisible();
    await book.getByRole("button", { name: "Next screen" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(book.getByText("3 of 5", { exact: true })).toBeVisible();
  });
});

test("reduced motion: library and stages show without pinning", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-intro",
    "pending",
  );
  await expect(page.locator(".lib-caption")).toHaveCount(3);
  for (const c of await page.locator(".lib-caption").all())
    await expect(c).toBeVisible();
  const stage = page.locator("[data-stages] [data-stage]").last();
  expect(await stage.evaluate((el) => getComputedStyle(el).clipPath)).toBe(
    "none",
  );
});

test.describe("without JavaScript: showpieces fall back", () => {
  test.use({ javaScriptEnabled: false, reducedMotion: "no-preference" });

  test("hero, library, stages and screens are all visible", async ({
    page,
  }) => {
    await page.goto("/");
    const word = page.locator('h1 [data-intro="word"]').first();
    expect(await word.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    for (const c of await page.locator(".lib-caption").all())
      await expect(c).toBeVisible();
    await expect(page.locator("#inside figure")).toHaveCount(5);
    await expect(page.locator(".book-caption").first()).toBeVisible();
  });
});
