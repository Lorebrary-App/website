import { expect, type Page, test } from "./fixtures";

type Reply = { status: number; body?: unknown; delayMs?: number };

/** Mock one Pages Function and record the JSON bodies it receives. */
async function mockApi(page: Page, path: string, reply: Reply) {
  const bodies: unknown[] = [];
  await page.route(`**${path}`, async (route) => {
    bodies.push(route.request().postDataJSON());
    if (reply.delayMs) await new Promise((r) => setTimeout(r, reply.delayMs));
    await route.fulfill({
      status: reply.status,
      json: reply.body ?? { ok: reply.status === 200 },
    });
  });
  return bodies;
}

for (const id of ["waitlist", "waitlist-final"]) {
  test.describe(`waitlist form #${id}`, () => {
    test("rejects a bad email without calling the API", async ({ page }) => {
      const bodies = await mockApi(page, "/api/waitlist", { status: 200 });
      await page.goto("/");
      const form = page.locator(`#${id}`);
      const email = form.getByLabel("Join the waitlist");
      await email.fill("not-an-email");
      await form.getByRole("button", { name: "Notify me" }).click();
      await expect(
        form.getByText("That email doesn’t look right."),
      ).toBeVisible();
      await expect(email).toHaveAttribute("aria-invalid", "true");
      await expect(email).toBeFocused();
      expect(bodies).toEqual([]);
    });

    test("shows Joining… then the double opt-in message", async ({ page }) => {
      const bodies = await mockApi(page, "/api/waitlist", {
        status: 200,
        delayMs: 400,
      });
      await page.goto("/");
      const form = page.locator(`#${id}`);
      await form.getByLabel("Join the waitlist").fill("reader@example.com");
      await form.getByRole("button", { name: "Notify me" }).click();
      await expect(
        form.getByRole("button", { name: "Joining…" }),
      ).toBeDisabled();
      await expect(page.locator(`#${id}[role="status"]`)).toHaveText(
        "Almost there. Check your inbox to confirm your email.",
      );
      expect(bodies).toEqual([{ email: "reader@example.com", company: "" }]);
    });

    test("keeps the email on a server error", async ({ page }) => {
      await mockApi(page, "/api/waitlist", {
        status: 502,
        body: { ok: false, error: "server" },
      });
      await page.goto("/");
      const form = page.locator(`#${id}`);
      const email = form.getByLabel("Join the waitlist");
      await email.fill("reader@example.com");
      await form.getByRole("button", { name: "Notify me" }).click();
      await expect(
        form.getByText(
          "Something went wrong on our side. Try again in a moment.",
        ),
      ).toBeVisible();
      await expect(email).toHaveValue("reader@example.com");
    });
  });
}

test("?confirmed=1 thanks the reader", async ({ page }) => {
  await page.goto("/?confirmed=1");
  await expect(page.getByRole("status").first()).toHaveText(
    "You’re on the list. We’ll write when Lorebrary opens.",
  );
});

test("/#waitlist focuses the hero email field", async ({ page }) => {
  await page.goto("/#waitlist");
  await expect(
    page.locator("#waitlist").getByLabel("Join the waitlist"),
  ).toBeFocused();
});

test.describe("contact form", () => {
  test("links each error to its field and focuses the first", async ({
    page,
  }) => {
    const bodies = await mockApi(page, "/api/contact", { status: 200 });
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    const email = page.getByLabel("Email", { exact: true });
    await expect(email).toBeFocused();
    await expect(email).toHaveAccessibleDescription(
      "That email doesn’t look right.",
    );
    await expect(page.getByLabel("Message")).toHaveAccessibleDescription(
      "Write a few words first.",
    );
    expect(bodies).toEqual([]);
  });

  test("sends, thanks, and resets with Send another", async ({ page }) => {
    const bodies = await mockApi(page, "/api/contact", {
      status: 200,
      delayMs: 300,
    });
    await page.goto("/contact");
    await page.getByLabel(/^Name/).fill("Ada");
    await page.getByLabel("Email", { exact: true }).fill("ada@example.com");
    await page.getByLabel("Message").fill("Hello there.");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("button", { name: "Sending…" })).toBeDisabled();
    await expect(
      page.getByRole("heading", { name: "Thank you." }),
    ).toBeFocused();
    expect(bodies).toEqual([
      {
        name: "Ada",
        email: "ada@example.com",
        message: "Hello there.",
        company: "",
      },
    ]);
    await page.getByRole("button", { name: "Send another" }).click();
    await expect(page.getByLabel("Message")).toHaveValue("");
  });

  test("keeps all typed text on a server error", async ({ page }) => {
    await mockApi(page, "/api/contact", {
      status: 502,
      body: { ok: false, error: "server" },
    });
    await page.goto("/contact");
    await page.getByLabel("Email", { exact: true }).fill("ada@example.com");
    await page.getByLabel("Message").fill("Hello there.");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("form").getByRole("alert")).toHaveText(
      "Something went wrong on our side. Try again in a moment.",
    );
    await expect(page.getByLabel("Message")).toHaveValue("Hello there.");
  });

  test("keyboard order skips the honeypot", async ({ page, browserName }) => {
    test.skip(
      browserName === "webkit",
      "macOS WebKit does not Tab to buttons by default",
    );
    await page.goto("/contact");
    await page.getByLabel(/^Name/).focus();
    const order: string[] = [];
    for (let i = 0; i < 3; i++) {
      await page.keyboard.press("Tab");
      order.push(
        await page.evaluate(
          () =>
            document.activeElement?.id ||
            document.activeElement?.textContent ||
            "",
        ),
      );
    }
    expect(order).toEqual(["contact-email", "contact-message", "Send message"]);
  });
});

test.describe("real Pages Functions (mock Brevo adapter, no API key)", () => {
  // Not mocked: proves the functions bundle and boot in the Workers runtime. Once only (rate limit 5/min).
  test("both forms reach their function and succeed", async ({
    page,
  }, info) => {
    test.skip(info.project.name !== "chromium-1440", "runs once");
    await page.goto("/");
    const hero = page.locator("#waitlist");
    await hero.getByLabel("Join the waitlist").fill("reader@example.com");
    await hero.getByRole("button", { name: "Notify me" }).click();
    await expect(page.locator('#waitlist[role="status"]')).toHaveText(
      "Almost there. Check your inbox to confirm your email.",
    );

    await page.goto("/contact");
    await page.getByLabel("Email", { exact: true }).fill("ada@example.com");
    await page.getByLabel("Message").fill("Hello there.");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(
      page.getByRole("heading", { name: "Thank you." }),
    ).toBeVisible();
  });
});

// A tap before React hydrates (slow phone) must not fall back to the browser's GET submit, which
// reloads the page with the email in the URL; the head script holds it and sends it once hydrated.
test("a submit before hydration is held, then sent; the email never reaches the URL", async ({
  page,
}) => {
  const bodies = await mockApi(page, "/api/waitlist", { status: 200 });
  await page.route("**/_next/static/chunks/*.js", async (r) => {
    await new Promise((done) => setTimeout(done, 1500));
    await r.continue();
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const form = page.locator("#waitlist");
  await form.getByLabel("Join the waitlist").fill("reader@example.com");
  await form.getByRole("button", { name: "Notify me" }).click();
  await expect(page.locator('#waitlist[role="status"]')).toHaveText(
    "Almost there. Check your inbox to confirm your email.",
    { timeout: 10_000 },
  );
  expect(page.url()).not.toContain("reader");
  expect(bodies).toEqual([{ email: "reader@example.com", company: "" }]);
});
