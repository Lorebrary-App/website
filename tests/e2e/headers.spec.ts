import { expect, test } from "@playwright/test";
import { routes } from "./routes";

test("security headers are served (public/_headers)", async ({
  request,
}, info) => {
  test.skip(info.project.name !== "chromium-1440", "header check runs once");
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("default-src 'self'");
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["strict-transport-security"]).toContain("max-age=31536000");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["permissions-policy"]).toContain("camera=()");
  expect(h["set-cookie"]).toBeUndefined();
});

for (const route of [...routes, "/does-not-exist"]) {
  test(`${route} loads with no CSP violations, console errors or cookies`, async ({
    page,
    context,
  }) => {
    const problems: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error" && !/status of 404/.test(m.text()))
        problems.push(m.text());
    });
    page.on("pageerror", (e) => problems.push(e.message));
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    expect(problems).toEqual([]);
    expect(await context.cookies()).toEqual([]);
  });
}

test("sitemap lists exactly /, /contact, /legal and robots points to it", async ({
  request,
}, info) => {
  test.skip(info.project.name !== "chromium-1440", "runs once");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(
    [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]),
  ).toEqual([
    "https://www.lorebrary.app",
    "https://www.lorebrary.app/contact",
    "https://www.lorebrary.app/legal",
  ]);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap: https://www.lorebrary.app/sitemap.xml");
  expect(robots).toMatch(/Allow: \//);
});
