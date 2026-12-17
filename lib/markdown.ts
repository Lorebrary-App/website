/**
 * Minimal Markdown for content/legal.md: paragraphs, "## Heading {#id}", "### Heading".
 * shortcut: no lists, emphasis or links; it throws on them so verbatim copy can't be silently mangled.
 * Swap for a real parser (ask first, docs/02) if the legal text ever needs more.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string };

export function parseMarkdown(md: string): Block[] {
  return md
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk): Block => {
      const h2 = chunk.match(/^## (.+?) \{#([\w-]+)\}$/);
      if (h2) return { type: "h2", id: h2[2], text: h2[1] };
      const h3 = chunk.match(/^### (.+)$/);
      if (h3) return { type: "h3", text: h3[1] };
      if (/^(#|[-*+] |\d+\. |>)|\*\*|\[.+\]\(/m.test(chunk))
        throw new Error(`unsupported markdown: ${chunk.slice(0, 40)}`);
      return { type: "p", text: chunk.replace(/\s*\n\s*/g, " ") };
    });
}
