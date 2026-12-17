import { expect, test } from "@playwright/test";

const isDesktopProject = (name: string) => name.endsWith("-1440");

test.describe("home", () => {
  test("never scrolls vertically at desktop and tablet sizes", async ({
    page,
  }, info) => {
    test.skip(
      !isDesktopProject(info.project.name),
      "viewports set inside the test; run once per browser",
    );
    for (const viewport of [
      { width: 1440, height: 900 },
      { width: 1280, height: 720 },
      { width: 1024, height: 768 },
      { width: 820, height: 1180 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      const { scroll, inner } = await page.evaluate(() => ({
        scroll: document.documentElement.scrollHeight,
        inner: window.innerHeight,
      }));
      expect(
        scroll,
        `${viewport.width}×${viewport.height}`,
      ).toBeLessThanOrEqual(inner);
      // Nothing clipped by overflow:hidden: the last row (footer links) is fully on screen.
      const legal = await page
        .getByRole("link", { name: "Legal & privacy" })
        .boundingBox();
      expect(
        legal!.y + legal!.height,
        `${viewport.width}×${viewport.height}`,
      ).toBeLessThanOrEqual(inner);
    }
  });

  test("H1, email field and button are visible without scrolling at 390×844", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    for (const el of [
      page.getByRole("heading", { level: 1 }),
      page.getByLabel("Join the waitlist"),
      page.getByRole("button", { name: "Notify me" }),
    ]) {
      await expect(el).toBeInViewport({ ratio: 1 });
    }
  });

  test("tab order: wordmark → email → button → Contact → Legal", async ({
    page,
    browserName,
  }) => {
    test.skip(
      browserName === "webkit",
      "macOS WebKit does not Tab to links and buttons by default",
    );
    await page.goto("/");
    await page.keyboard.press("Tab"); // skip link
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();
    const order: string[] = [];
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press("Tab");
      order.push(
        await page.evaluate(
          () =>
            document.activeElement?.getAttribute("aria-label") ??
            document.activeElement?.textContent ??
            "",
        ),
      );
    }
    expect(order).toEqual([
      "Lorebrary",
      "",
      "Notify me",
      "Contact",
      "Legal & privacy",
    ]);
    await expect(page.getByLabel("Join the waitlist")).toHaveCount(1);
  });

  test("has Organization and WebSite JSON-LD", async ({ page }) => {
    await page.goto("/");
    const json = JSON.parse(
      (await page
        .locator('script[type="application/ld+json"]')
        .textContent()) ?? "{}",
    );
    expect(json["@graph"].map((n: { "@type": string }) => n["@type"])).toEqual([
      "Organization",
      "WebSite",
    ]);
  });
});

test.describe("contact", () => {
  test("shows no e-mail address anywhere in the HTML", async ({
    page,
    request,
  }) => {
    const html = await (await request.get("/contact")).text();
    expect(html).not.toMatch(/[\w.+-]+@[\w-]+\.[a-z]{2,}/i);
    expect(html).not.toContain("mailto:");
    await page.goto("/contact");
    await expect(
      page.getByRole("link", { name: "Contact" }).first(),
    ).toHaveAttribute("aria-current", "page");
  });
});
