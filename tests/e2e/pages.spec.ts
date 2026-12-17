import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { routes } from "./routes";

test.describe("home", () => {
  test("H1, email field and button are in view at 390×844", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const hero = page.locator("#waitlist");
    for (const el of [
      page.getByRole("heading", { level: 1 }),
      hero.getByLabel("Join the waitlist"),
      hero.getByRole("button", { name: "Notify me" }),
    ]) {
      await expect(el).toBeInViewport({ ratio: 1 });
    }
  });

  test("header links jump to their sections", async ({ page }) => {
    await page.goto("/");
    for (const [name, id] of [
      ["How it works", "how-it-works"],
      ["Genres", "genres"],
      ["FAQ", "faq"],
    ]) {
      await page
        .getByRole("navigation", { name: "Main" })
        .getByRole("link", { name })
        .click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}-title`)).toBeInViewport();
    }
  });

  test("has every section, all 16 genres and the five stages", async ({
    page,
  }) => {
    await page.goto("/");
    for (const id of [
      "why",
      "features",
      "inside",
      "how-it-works",
      "genres",
      "for",
      "faq",
    ]) {
      await expect(page.locator(`section#${id}`)).toHaveCount(1);
    }
    await expect(page.locator("#genres ul > li")).toHaveCount(16);
    await expect(page.locator("#genres ol > li")).toHaveText([
      /Idea/,
      /Structure/,
      /Established/,
      /Institution/,
      /Masterwork/,
    ]);
  });

  test("FAQ answers open and close", async ({ page }) => {
    await page.goto("/");
    const q = page.getByText("Can I read my own books?");
    await q.click();
    await expect(
      page.getByText("Yes. Import your own EPUB and PDF books"),
    ).toBeVisible();
    await q.click();
    await expect(
      page.getByText("Yes. Import your own EPUB and PDF books"),
    ).toBeHidden();
  });

  test("How it works shows the Inklings diagram as a labelled group", async ({
    page,
  }) => {
    await page.goto("/");
    const diagram = page
      .locator("#how-it-works")
      .getByRole("group", { name: /Inklings talent path/ });
    await diagram.scrollIntoViewIfNeeded();
    await expect(diagram).toBeVisible();
  });

  test("hero and Inside the app show labelled app screenshots", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("img", { name: /The World map in Lorebrary/ }).first(),
    ).toBeVisible();
    await expect(page.locator("#inside figure")).toHaveCount(5);
    for (const img of await page.locator("#inside figure img").all())
      await expect(img).toHaveAttribute("alt", /\S/);
  });

  test("header button focuses the hero email field", async ({
    page,
    browserName,
  }) => {
    test.skip(
      browserName === "webkit",
      "WebKit does not move focus on fragment navigation the same way",
    );
    await page.goto("/");
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Join the waitlist" })
      .click();
    await expect(page).toHaveURL(/#waitlist$/);
    await expect(
      page.locator("#waitlist").getByLabel("Join the waitlist"),
    ).toBeFocused();
  });

  test("the header stays in view and marks the section being read", async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator("#genres-title").scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 200);
    await expect(page.getByRole("banner")).toBeInViewport();
    await expect(
      page
        .getByRole("navigation", { name: "Main" })
        .getByRole("link", { name: "Genres" }),
    ).toHaveAttribute("aria-current", "location");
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

test("contact shows no e-mail address in its HTML and marks Contact as current", async ({
  page,
  request,
}) => {
  const html = await (await request.get("/contact")).text();
  expect(html).not.toMatch(/[\w.+-]+@[\w-]+\.[a-z]{2,}/i);
  expect(html).not.toContain("mailto:");
  await page.goto("/contact");
  await expect(
    page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "Contact" }),
  ).toHaveAttribute("aria-current", "page");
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

  test("On this page marks the section being read", async ({ page }) => {
    await page.goto("/legal#cookies");
    await expect(
      page
        .getByRole("navigation", { name: "On this page" })
        .getByRole("link", { name: "Cookies" }),
    ).toHaveAttribute("aria-current", "location");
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
  });
});

test("404 page has header, footer, noindex and links home", async ({
  page,
}) => {
  await page.goto("/does-not-exist");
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
  for (const name of ["Home", "Contact", "Legal & privacy"]) {
    await expect(
      page.getByRole("main").getByRole("link", { name }),
    ).toBeVisible();
  }
});

for (const route of [...routes, "/does-not-exist"]) {
  test(`${route} has no horizontal scroll at 320px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(route);
    const { scroll, client } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    expect(scroll).toBeLessThanOrEqual(client);
  });
}
