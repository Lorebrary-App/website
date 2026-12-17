#!/usr/bin/env node
// pnpm og: renders app/opengraph-image.png (1200×630) with the site's own fonts from out/.
// Wordmark-only until hand-made frontispiece art exists (D-10). Run after `pnpm build`; commit the PNG.
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { splatPath } from "../components/ink/splat.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const outDir = join(root, "out");
const target = join(root, "app/opengraph-image.png");
if (!existsSync(join(outDir, "index.html")))
  throw new Error("out/ missing: run pnpm build first");

const html = `
<div style="position:fixed;inset:0;background:#f7f4eb;font-family:var(--font-crimson),Georgia,serif">
  <div style="position:absolute;inset:14px;border:1px solid #a09b8738"></div>
  <div style="position:absolute;left:96px;right:96px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center">
    <p style="margin:0 0 28px;font-size:20px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:#646451">
      A reading app for iPhone · In development
    </p>
    <p style="margin:0;font-family:var(--font-cormorant),Georgia,serif;font-size:168px;line-height:.96;letter-spacing:-.045em;color:#37392f">
      Lore<span style="color:#746e5d">brary</span>
    </p>
    <p style="margin:24px 0 0;font-family:var(--font-cormorant),Georgia,serif;font-style:italic;font-size:60px;line-height:1.05;letter-spacing:-.02em;color:#57564a">
      Every word you read builds a world.
    </p>
  </div>
  <svg viewBox="0 0 100 100" width="132" height="132" style="position:absolute;right:104px;top:96px" aria-hidden="true">
    <path d="${splatPath}" fill="#16171b"/>
  </svg>
</div>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  // Serve out/ so the built CSS and self-hosted fonts load exactly as on the site.
  await page.route("http://og.local/**", (route) => {
    const path = new URL(route.request().url()).pathname;
    route.fulfill({
      path: join(
        outDir,
        path === "/" ? "index.html" : decodeURIComponent(path),
      ),
    });
  });
  await page.goto("http://og.local/");
  await page.evaluate((markup) => {
    document.body.innerHTML = markup;
  }, html);
  await page.evaluate(async () => {
    const family = getComputedStyle(document.documentElement).getPropertyValue(
      "--font-cormorant",
    );
    await document.fonts.load(`168px ${family}`);
    await document.fonts.load(`italic 60px ${family}`);
    await document.fonts.ready;
  });
  const families = await page.evaluate(() =>
    [...document.fonts]
      .filter((f) => f.status === "loaded")
      .map((f) => f.family),
  );
  if (!families.some((f) => /Cormorant/i.test(f)))
    throw new Error(`Cormorant did not load: ${families.join(", ")}`);
  const png = await page.screenshot({ type: "png" });
  await sharp(png).png({ palette: true, quality: 90 }).toFile(target);
} finally {
  await browser.close();
}

const { width, height } = await sharp(readFileSync(target)).metadata();
const kb = Math.round(statSync(target).size / 1024);
if (width !== 1200 || height !== 630 || kb >= 300)
  throw new Error(`bad OG image: ${width}×${height}, ${kb} KB`);
console.log(`app/opengraph-image.png 1200×630, ${kb} KB`);
