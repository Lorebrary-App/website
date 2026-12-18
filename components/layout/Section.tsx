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
  /** A plain fade only: no rule draw, splat pop or ink bleed (D-23, for sections that don't explain the loop). */
  quiet?: boolean;
  children?: ReactNode;
};

/** One Home section: hand-drawn rule above, eyebrow with ink splat, H2, optional lead (docs/pages/home.md). */
export function Section({
  id,
  eyebrow,
  title,
  lead,
  center = false,
  quiet = false,
  children,
}: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-quiet={quiet ? "" : undefined}
    >
      <Rule />
      <div className="py-24 md:py-32">
        <div
          data-reveal={quiet ? "fade" : "bleed"}
          className={center ? "text-center" : undefined}
        >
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
