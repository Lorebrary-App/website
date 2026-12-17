import { mkdirSync, mkdtempSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { exportArt } from "./export-art.mjs";

describe("exportArt", () => {
  it("writes avif + webp per width, never upscales, and records sizes in the manifest", async () => {
    const dir = mkdtempSync(join(tmpdir(), "art-"));
    const src = join(dir, "src");
    const out = join(dir, "out");
    mkdirSync(src, { recursive: true });
    await sharp({
      create: {
        width: 1200,
        height: 800,
        channels: 4,
        background: { r: 60, g: 60, b: 50, alpha: 0.5 },
      },
    })
      .png()
      .toFile(join(src, "frontispiece.png"));

    const manifest = await exportArt({ srcDir: src, outDir: out });

    expect(readdirSync(out).sort()).toEqual([
      "frontispiece-1024.avif",
      "frontispiece-1024.webp",
      "frontispiece-640.avif",
      "frontispiece-640.webp",
      "manifest.json",
    ]);
    expect(manifest.frontispiece).toEqual({
      width: 1200,
      height: 800,
      variants: [
        { width: 640, height: 427 },
        { width: 1024, height: 683 },
      ],
    });
    expect(
      JSON.parse(readFileSync(join(out, "manifest.json"), "utf8")),
    ).toEqual(manifest);
  });

  it("writes an empty manifest when no art is supplied", async () => {
    const dir = mkdtempSync(join(tmpdir(), "art-"));
    expect(
      await exportArt({
        srcDir: join(dir, "missing"),
        outDir: join(dir, "out"),
      }),
    ).toEqual({});
  });
});
