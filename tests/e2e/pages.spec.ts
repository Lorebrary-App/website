import { readFileSync } from "node:fs";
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

test.describe("legal", () => {
  test("renders docs/pages/legal.md word for word", async ({ page }) => {
    const spec = readFileSync("docs/pages/legal.md", "utf8");
    const verbatim = spec
      .slice(spec.indexOf("## Verbatim copy") + "## Verbatim copy".length)
      .replace(/^#{2,3} /gm, "")
      .replace(/ \{#[\w-]+\}/g, "");
    const words = (s: string) => s.replace(/\s+/g, " ").trim();
    await page.goto("/legal");
    const rendered = (
      await page.locator("[data-legal-text]").allInnerTexts()
    ).join(" ");
    expect(words(rendered)).toBe(words(verbatim));
  });

  test("has the section anchors and an On this page list", async ({ page }) => {
    await page.goto("/legal");
    for (const [name, id] of [
      ["Who runs Lorebrary", "operator"],
      ["Privacy policy", "privacy"],
      ["Cookies", "cookies"],
      ["Terms of use", "terms"],
    ]) {
      await expect(page.locator(`h2#${id}`)).toHaveText(name);
      await expect(
        page
          .getByRole("navigation", { name: "On this page" })
          .getByRole("link", { name }),
      ).toHaveAttribute("href", `#${id}`);
    }
    await expect(
      page.getByRole("link", { name: "Legal & privacy" }).first(),
    ).toHaveAttribute("aria-current", "page");
  });
});

test.describe("404", () => {
  test("unknown paths get the 404 page with status 404, header, footer and noindex", async ({
    page,
  }) => {
    const response = await page.goto("/does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle("Page not found — Lorebrary");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "This page was never written.",
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
    const main = page.getByRole("main");
    for (const name of ["Home", "Contact", "Legal & privacy"])
      await expect(main.getByRole("link", { name })).toBeVisible();
  });
});

test.describe("reflow", () => {
  // 320 CSS px = 1280px at 400% zoom (WCAG 1.4.10); covers the 200% check in docs/08 too.
  for (const route of ["/", "/contact", "/legal", "/does-not-exist"]) {
    test(`${route} has no horizontal scroll at 320px`, async ({
      page,
    }, info) => {
      test.skip(
        !info.project.name.endsWith("-1440"),
        "viewport set inside the test; run once per browser",
      );
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(route);
      const { scroll, client } = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      expect(scroll).toBeLessThanOrEqual(client);
    });
  }
});
