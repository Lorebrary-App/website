import type { ReactNode } from "react";
import { Rule } from "@/components/ink/Rule";
import { Eyebrow } from "./Eyebrow";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  /** Centre the eyebrow, title and lead (children centre themselves). */
  center?: boolean;
  children?: ReactNode;
};

/** One Home section: hand-drawn rule above, eyebrow with ink splat, H2, optional lead (docs/pages/home.md). */
export function Section({
  id,
  eyebrow,
  title,
  lead,
  center = false,
  children,
}: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <Rule />
      <div className="py-24 md:py-32">
        <div data-reveal="bleed" className={center ? "text-center" : undefined}>
          <Eyebrow className={center ? "justify-center" : ""}>
            {eyebrow}
          </Eyebrow>
          <h2
            id={`${id}-title`}
            className={`mt-5 max-w-[16em] text-h2 text-ink ${center ? "mx-auto" : ""}`}
          >
            {title}
          </h2>
          {lead && (
            <p
              className={`mt-5 max-w-[34em] text-lead text-ink-2 ${center ? "mx-auto" : ""}`}
            >
              {lead}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
