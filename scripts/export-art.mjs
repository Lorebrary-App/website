#!/usr/bin/env node
// pnpm assets: art-src/<name>.png → public/art/<name>-<width>.{avif,webp} + manifest.json (docs/07).
// Idempotent. Never edits art-src/. Only Lorebrary's own, hand-made art goes in art-src/ (AGENTS.md rule 6).
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ART = [{ name: "frontispiece", file: "frontispiece.png" }];
const WIDTHS = [640, 1024, 1536, 2048];

export async function exportArt({ srcDir, outDir }) {
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  const manifest = {};
  for (const { name, file } of ART) {
    const src = join(srcDir, file);
    if (!existsSync(src)) continue;
    const { width, height } = await sharp(src).metadata();
    const variants = [];
    for (const w of WIDTHS.filter((w) => w <= width)) {
      const resized = sharp(src).resize({ width: w });
      const info = await resized
        .clone()
        .webp({ quality: 82, alphaQuality: 95 })
        .toFile(join(outDir, `${name}-${w}.webp`));
      await resized
        .clone()
        .avif({ quality: 55 })
        .toFile(join(outDir, `${name}-${w}.avif`));
      variants.push({ width: info.width, height: info.height });
    }
    manifest[name] = { width, height, variants };
  }
  writeFileSync(
    join(outDir, "manifest.json"),
    JSON.stringify(manifest, null, 2) + "\n",
  );
  return manifest;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const manifest = await exportArt({
    srcDir: join(root, "art-src"),
    outDir: join(root, "public/art"),
  });
  const names = Object.keys(manifest);
  console.log(
    names.length
      ? `exported: ${names.join(", ")}`
      : "no art in art-src/, wrote empty manifest",
  );
}
