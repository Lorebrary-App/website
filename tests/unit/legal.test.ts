import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { legalMarkdown } from "@/content/legal";
import { site } from "@/content/site";

const spec = readFileSync("docs/pages/legal.md", "utf8");
const verbatim = spec
  .slice(spec.indexOf("## Verbatim copy") + "## Verbatim copy".length)
  .trim();

describe("content/legal.md", () => {
  it("matches the verbatim copy in docs/pages/legal.md once the operator email is filled in", () => {
    expect(legalMarkdown().trim()).toBe(verbatim);
  });

  it("takes the operator email from one constant", () => {
    const raw = readFileSync("content/legal.md", "utf8");
    expect(raw).not.toContain("@");
    expect(legalMarkdown()).toContain(site.operatorEmail);
  });
});

describe("legal markdown structure", () => {
  it("parses with the four section anchors from docs/03", async () => {
    const { parseMarkdown } = await import("@/lib/markdown");
    const blocks = parseMarkdown(legalMarkdown());
    expect(blocks.flatMap((b) => (b.type === "h2" ? [b.id] : []))).toEqual([
      "operator",
      "privacy",
      "cookies",
      "terms",
    ]);
    expect(blocks[0]).toEqual({
      type: "p",
      text: expect.stringMatching(/^Last updated 16 December 2026\./),
    });
  });
});
