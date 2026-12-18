import { expect, test, type Page } from "./fixtures";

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

// Launch splash (D-22): first Home load of the session only; holds the page (scroll locked, site
// inert) until it hands over; Skip and Esc end it at once, scrolling and stray clicks do not.
test.describe("launch splash with motion allowed", () => {
  test.use({ reducedMotion: "no-preference", splash: true });

  test("plays once, holds the page, then hands over to the site", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-splash", "play");
    await expect(page.locator(".sp-paper")).toBeVisible();
    const inert = () =>
      page.locator("main").evaluate((el) => (el as HTMLElement).inert);
    await expect.poll(inert).toBe(true); // set once React has hydrated
    await page.mouse.wheel(0, 900);
    await page.mouse.click(200, 200);
    await page.waitForTimeout(200);
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await expect(html).toHaveAttribute("data-splash", "play");
    await expect(html).toHaveAttribute("data-splash", "reveal", {
      timeout: 5000,
    });
    await expect(html).toHaveAttribute("data-splash", "done", {
      timeout: 2000,
    });
    await expect(page.locator(".splash")).toBeHidden();
    expect(await inert()).toBe(false);
    const email = page.locator("#waitlist").getByLabel("Join the waitlist");
    await email.click(); // a real click: fails if anything still covers the field
    await page.keyboard.type("reader@example.com");
    await expect(email).toHaveValue("reader@example.com");
    expect(errors).toEqual([]);
    await page.goto("/");
    await expect(html).not.toHaveAttribute("data-splash");
    await expect(page.locator(".splash")).toBeHidden();
  });

  test("Skip is the first Tab stop, 44px, and ends it at once", async ({
    page,
    browserName,
  }) => {
    // WebKit, like Safari, only tabs to form fields by default: Tab order is checked in Chromium.
    const tabs = browserName === "chromium";
    await page.goto("/", { waitUntil: "commit" }); // act within the splash, however slow the load
    const skip = page.getByRole("button", { name: "Skip intro" });
    await expect(skip).toBeVisible();
    const box = (await skip.boundingBox())!;
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
    if (tabs) await page.keyboard.press("Tab");
    else await skip.focus();
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("html")).toHaveAttribute("data-splash", "done", {
      timeout: 600,
    });
    await expect(page.locator(".splash")).toBeHidden();
    if (!tabs) return;
    await page.keyboard.press("Tab"); // focus starts again at the top of the site
    await expect(page.getByRole("link", { name: /skip to/i })).toBeFocused();
  });

  test("Esc ends it at once", async ({ page }) => {
    await page.goto("/", { waitUntil: "commit" });
    await expect(page.locator(".sp-paper")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator(".splash")).toBeHidden({ timeout: 600 });
    await page
      .locator("#waitlist")
      .getByLabel("Join the waitlist")
      .fill("reader@example.com");
  });

  test("never on a #hash link or another page", async ({ page }) => {
    for (const url of ["/#faq", "/contact"]) {
      await page.goto(url);
      await expect(page.locator("html")).not.toHaveAttribute("data-splash");
    }
  });

  test("a 6s failsafe ends it even if its animations never finish", async ({
    page,
  }) => {
    await page.goto("/");
    await page.evaluate(() =>
      document.getAnimations().forEach((a) => a.pause()),
    );
    await expect(page.locator("html")).toHaveAttribute("data-splash", "done", {
      timeout: 7000,
    });
    await expect(page.locator(".splash")).toBeHidden();
  });
});

// Mean brightness (0-255) of a small square of the rendered page, read back through a canvas.
async function brightness(page: Page, x: number, y: number, size = 40) {
  const png = await page.screenshot({
    clip: { x: x - size / 2, y: y - size / 2, width: size, height: size },
  });
  return page.evaluate(async (b64) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    const g = c.getContext("2d")!;
    g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data;
    let sum = 0;
    for (let i = 0; i < d.length; i += 4)
      sum += (d[i] + d[i + 1] + d[i + 2]) / 3;
    return sum / (d.length / 4);
  }, png.toString("base64"));
}

test.describe("launch splash reveal hole", () => {
  test.use({ reducedMotion: "no-preference", splash: true });

  // The hole is a mask with mask-composite: exclude (-webkit-mask-composite: xor for WebKit).
  test("the hole is cut out of the ink sheet in every engine", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "commit" });
    // Freeze the timeline the moment it exists, 100ms into the hole: open at the centre, ink still
    // in the corners. Independent of how long the page takes to load.
    await page.waitForFunction(
      () => {
        const splash = document.querySelector(".splash");
        const all = splash?.getAnimations({ subtree: true }) ?? [];
        if (all.length < 10) return false;
        for (const a of all) {
          a.pause();
          a.currentTime = 4000;
        }
        return true;
      },
      null,
      { polling: "raf" },
    );
    // Measure once the hole's mask has arrived, well before the 6s failsafe ends the splash.
    await page.waitForFunction(() =>
      performance
        .getEntriesByType("resource")
        .some((e) => e.name.endsWith("/art/poc/ink-bleed-2.webp")),
    );
    await page.waitForTimeout(200);
    await expect(page.locator("html")).not.toHaveAttribute(
      "data-splash",
      "done",
    );
    const { width, height } = page.viewportSize()!;
    expect(await brightness(page, width / 2, height / 2)).toBeGreaterThan(150);
    expect(await brightness(page, 20, 20, 30)).toBeLessThan(60);
  });
});

test.describe("launch splash with reduced motion", () => {
  test.use({ reducedMotion: "reduce", splash: true });

  test("a calm 0.8s version: the mark on paper, no drop or flood", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" }); // load waits for the hero art; the calm version lasts 0.8s
    await expect(page.locator("html")).toHaveAttribute("data-splash", "play");
    await expect(page.locator(".sp-drop")).toBeHidden();
    await expect(page.locator(".sp-flood")).toBeHidden();
    await expect(page.locator(".splash")).toBeHidden({ timeout: 1500 });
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

  test("later loads: the hero is in place at once", async ({ page }) => {
    await page.goto("/");
    const art = page.locator('img[src$="world-from-a-book.webp"]');
    await expect(art).toHaveAttribute("loading", "eager");
    await expect
      .poll(() =>
        art.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0),
      )
      .toBe(true);
    // 600w on 1x screens, 861w on 2x (naturalWidth is density-corrected, so check the file)
    expect(await art.evaluate((i: HTMLImageElement) => i.currentSrc)).toMatch(
      /world-from-a-book(-600)?\.webp$/,
    );
    await expect(page.locator("html")).not.toHaveAttribute("data-splash");
    for (const el of await page.locator("[data-enter]").all())
      expect(await el.evaluate(opacity)).toBe(1);
    const email = page.locator("#waitlist").getByLabel("Join the waitlist");
    await email.fill("reader@example.com");
    await expect(email).toHaveValue("reader@example.com");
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
      .poll(() => last.evaluate((el) => getComputedStyle(el).maskImage))
      .toBe("none");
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
    if (page.viewportSize()!.width >= 768) {
      const face = book.locator(".book-page[data-current]");
      const reverse = book.locator(".book-text[data-current]");
      await expect(reverse).toHaveCSS("transform", "none");
      const left = (await reverse.boundingBox())!;
      const right = (await face.boundingBox())!;
      expect(Math.abs(left.x + left.width - right.x)).toBeLessThan(1);
      expect(Math.abs(left.width - right.width)).toBeLessThan(1);
    }
    await page.keyboard.press("ArrowLeft");
    await expect(book.getByText("2 of 5", { exact: true })).toBeVisible();
    await expect(book.locator(".book-page").nth(1)).toHaveAttribute(
      "data-current",
      "",
    );
  });
});

// Scroll story (D-23), motion allowed.
test.describe("scroll story with motion allowed", () => {
  test.use({ reducedMotion: "no-preference" });

  test("the pull line inks in word by word as it scrolls up", async ({
    page,
  }) => {
    await page.goto("/");
    const words = page.locator("[data-ink-words] [data-word]");
    await words.first().scrollIntoViewIfNeeded();
    await page.evaluate(() => scrollBy(0, innerHeight * 0.5));
    await expect.poll(() => words.last().evaluate(opacity)).toBe(1);
  });

  test("the Grand Library builds up: one level always fully inked", async ({
    page,
  }) => {
    await page.goto("/");
    for (const at of [0.3, 0.55, 0.77]) {
      await page.evaluate((at) => {
        const t = document.querySelector<HTMLElement>(
          "#grand-library .lib-track",
        )!;
        const top = t.getBoundingClientRect().top + scrollY;
        scrollTo(0, top + (t.offsetHeight - innerHeight) * at);
      }, at);
      await expect
        .poll(() =>
          page.evaluate(() =>
            Math.max(
              ...[...document.querySelectorAll(".lib-level")].map((el) =>
                Number(getComputedStyle(el).opacity),
              ),
            ),
          ),
        )
        .toBe(1);
    }
    await expect(page.locator(".lib-now")).not.toBeEmpty();
  });

  test("phones: the book fits the screen and talents are 44px targets", async ({
    page,
  }, info) => {
    test.skip(info.project.name !== "chromium-390", "phone layout");
    await page.goto("/");
    const book = page.locator("#inside .book");
    await book.scrollIntoViewIfNeeded();
    const h = await book.evaluate((el) => el.getBoundingClientRect().height);
    expect(h).toBeLessThanOrEqual(844 - 64);
    for (const t of await page.locator(".inklings [role=button]").all()) {
      const box = (await t.boundingBox())!;
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
    }
  });
});

// The city band (D-24 art): back and mid lag the page from 768px; phones keep the still image.
const cityLayers = (page: Page) =>
  page.$$eval(".city-layer", (ls) =>
    ls.map((l) => Math.round(new DOMMatrix(getComputedStyle(l).transform).m42)),
  );
async function scrollCity(page: Page, f: number) {
  await page.evaluate((f) => {
    const r = document.querySelector("[data-drift-root]:has(.city-layer)")!;
    const top = r.getBoundingClientRect().top + scrollY;
    scrollTo(0, top - innerHeight + f * (innerHeight + r.clientHeight));
  }, f);
  await page.waitForTimeout(500);
}

test.describe("city band with motion allowed", () => {
  test.use({ reducedMotion: "no-preference" });

  test("desktop: back and mid drift across the pass, front stays", async ({
    page,
  }, info) => {
    test.skip(info.project.name === "chromium-390", "desktop parallax");
    await page.goto("/");
    const h = await page
      .locator("[data-drift-root]:has(.city-layer)")
      .evaluate((el) => el.clientHeight);
    // At 10% of the pass back sits ~-16% and mid ~-6.4% of the band; at 90%, the mirror. Polled:
    // Motion loads lazily, so the drift attaches a moment after load.
    await scrollCity(page, 0.1);
    await expect
      .poll(async () => (await cityLayers(page))[0])
      .toBeLessThan(-0.12 * h);
    const [, m1, f1] = await cityLayers(page);
    expect(m1).toBeLessThan(-0.04 * h);
    await scrollCity(page, 0.9);
    await expect
      .poll(async () => (await cityLayers(page))[0])
      .toBeGreaterThan(0.12 * h);
    const [, m2, f2] = await cityLayers(page);
    expect(m2).toBeGreaterThan(0.04 * h);
    expect([f1, f2]).toEqual([0, 0]);
  });

  test("phones: the portrait set, drifting less (back ±12%, mid ±5%)", async ({
    page,
  }, info) => {
    test.skip(info.project.name !== "chromium-390", "phone layout");
    await page.goto("/");
    const band = page.locator("[data-drift-root]:has(.city-layer)");
    const box = (await band.boundingBox())!;
    expect(Math.abs(box.height - (box.width * 1344) / 756)).toBeLessThan(2);
    const h = box.height;
    await scrollCity(page, 0.1);
    await expect
      .poll(async () => (await cityLayers(page))[0])
      .toBeLessThan(-0.07 * h);
    const [, m1, f1] = await cityLayers(page);
    await scrollCity(page, 0.9);
    await expect
      .poll(async () => (await cityLayers(page))[0])
      .toBeGreaterThan(0.07 * h);
    const [b2, m2, f2] = await cityLayers(page);
    expect(b2).toBeLessThan(0.13 * h);
    expect(m1).toBeLessThan(-0.025 * h);
    expect(m2).toBeGreaterThan(0.025 * h);
    expect([f1, f2]).toEqual([0, 0]);
    for (const l of await page.locator(".city-layer").all())
      expect(await l.evaluate((i: HTMLImageElement) => i.currentSrc)).toMatch(
        /-m\.webp$/,
      );
  });

  // Mid and front hide what is behind them (paper inside their silhouettes); only the back multiplies.
  test("only the back layer is multiplied into the paper", async ({ page }) => {
    await page.goto("/");
    const blends = await page.$$eval(".city-layer", (ls) =>
      ls.map((l) => getComputedStyle(l).mixBlendMode),
    );
    expect(blends).toEqual(["multiply", "normal", "normal"]);
  });
});

test("reduced motion: the city band holds still", async ({ page }) => {
  await page.goto("/");
  await scrollCity(page, 0.9);
  expect(await cityLayers(page)).toEqual([0, 0, 0]);
});

test("reduced motion: library and stages show without pinning", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".splash")).toBeHidden();
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator(".lib-caption")).toHaveCount(3);
  for (const c of await page.locator(".lib-caption").all())
    await expect(c).toBeVisible();
  const stage = page.locator("[data-stages] [data-stage]").last();
  expect(await stage.evaluate((el) => getComputedStyle(el).maskImage)).toBe(
    "none",
  );
});

test.describe("without JavaScript: showpieces fall back", () => {
  test.use({ javaScriptEnabled: false, reducedMotion: "no-preference" });

  test("hero, library, stages and screens are all visible", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator(".splash")).toBeHidden();
    const word = page.locator('h1 [data-enter="line"]').first();
    expect(await word.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    for (const c of await page.locator(".lib-caption").all())
      await expect(c).toBeVisible();
    await expect(page.locator("#inside figure")).toHaveCount(5);
    for (const l of await page.locator(".city-layer").all()) {
      await l.scrollIntoViewIfNeeded();
      await expect(l).toBeVisible();
    }
    await expect(page.locator(".book-caption").first()).toBeVisible();
  });
});
