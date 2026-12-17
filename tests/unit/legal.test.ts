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
