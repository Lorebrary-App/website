import { describe, expect, it } from "vitest";
import { parseMarkdown } from "@/lib/markdown";

describe("parseMarkdown", () => {
  it("parses h2 with {#id}, h3 and paragraphs (soft line breaks join)", () => {
    const md =
      "Intro line.\n\n## Who runs it {#operator}\n\nFirst para\ncontinues.\n\n### Data controller\n\nSecond.\n";
    expect(parseMarkdown(md)).toEqual([
      { type: "p", text: "Intro line." },
      { type: "h2", id: "operator", text: "Who runs it" },
      { type: "p", text: "First para continues." },
      { type: "h3", text: "Data controller" },
      { type: "p", text: "Second." },
    ]);
  });

  it("rejects syntax the legal text should never need", () => {
    expect(() => parseMarkdown("- a list item")).toThrow(/unsupported/);
    expect(() => parseMarkdown("Some **bold** text")).toThrow(/unsupported/);
  });
});
