import type { ReactNode } from "react";
import type { Block } from "@/lib/markdown";

const EMAIL = /([\w.+-]+@[\w-]+\.[\w.-]*\w)/;

/** Text with e-mail addresses turned into mailto links; the words stay exactly as written. */
function withEmailLinks(text: string): ReactNode[] {
  return text.split(EMAIL).map((part, i) =>
    i % 2 ? (
      <a key={i} href={`mailto:${part}`} className="break-all link">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

/** Legal typography (docs/04): H2 Cormorant 40px with a hairline above, H3 21px Crimson 500, body 18px/1.65. */
export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-[1.125rem] leading-[1.65] text-graphite-700">
      {blocks.map((b, i) => {
        if (b.type === "h2")
          return (
            <h2
              key={i}
              id={b.id}
              className="mt-16 scroll-mt-8 border-t border-hairline pt-10 text-[2.5rem] leading-[1.05] text-graphite-900 first:mt-0"
            >
              {b.text}
            </h2>
          );
        if (b.type === "h3")
          return (
            <h3
              key={i}
              className="mt-10 text-[1.3125rem] leading-[1.3] text-graphite-900"
            >
              {b.text}
            </h3>
          );
        return (
          <p key={i} className="mt-4 max-w-[38em]">
            {withEmailLinks(b.text)}
          </p>
        );
      })}
    </div>
  );
}
