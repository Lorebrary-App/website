import { expect, type Page, test } from "@playwright/test";

// The build has no NEXT_PUBLIC_*_ENDPOINT (D-16): forms validate, then say they open soon and send nothing.
function trackPosts(page: Page) {
  const posts: string[] = [];
  page.on("request", (r) => {
    if (r.method() === "POST") posts.push(r.url());
  });
  return posts;
}

for (const id of ["waitlist", "waitlist-final"]) {
  test.describe(`waitlist form #${id}`, () => {
    test("rejects a bad email and focuses the field", async ({ page }) => {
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
    });

    test("says sign-ups open soon and sends nothing", async ({ page }) => {
      const posts = trackPosts(page);
      await page.goto("/");
      const form = page.locator(`#${id}`);
      await form.getByLabel("Join the waitlist").fill("reader@example.com");
      await form.getByRole("button", { name: "Notify me" }).click();
      await expect(
        form.getByText("Sign-ups open soon. Please check back shortly."),
      ).toBeVisible();
      await expect(form.getByLabel("Join the waitlist")).toHaveValue(
        "reader@example.com",
      );
      expect(posts).toEqual([]);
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
  });

  test("says the form opens soon, keeps the text and sends nothing", async ({
    page,
  }) => {
    const posts = trackPosts(page);
    await page.goto("/contact");
    await page.getByLabel("Email", { exact: true }).fill("ada@example.com");
    await page.getByLabel("Message").fill("Hello there.");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("form").getByRole("status")).toHaveText(
      "The contact form opens soon. Please check back shortly.",
    );
    await expect(page.getByLabel("Message")).toHaveValue("Hello there.");
    expect(posts).toEqual([]);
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
