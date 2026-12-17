import type { ReactNode } from "react";
import { Rule } from "@/components/ink/Rule";
import { Eyebrow } from "./Eyebrow";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children?: ReactNode;
};

/** One Home section: hand-drawn rule above, eyebrow with ink splat, H2, optional lead (docs/pages/home.md). */
export function Section({ id, eyebrow, title, lead, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <Rule />
      <div className="py-24 md:py-32">
        <div data-reveal="fade">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2
            id={`${id}-title`}
            className="mt-5 max-w-[16em] text-h2 text-graphite-900"
          >
            {title}
          </h2>
          {lead && (
            <p className="mt-5 max-w-[34em] text-lead text-graphite-700">
              {lead}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
