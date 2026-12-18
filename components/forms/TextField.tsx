import type { ComponentProps, ReactNode } from "react";

type Common = {
  id: string;
  label: ReactNode;
  /** Shown under the field when there is no error. */
  hint?: ReactNode;
  error?: string;
  /** Problem that isn't the field's fault (server error): shown like an error, field not marked invalid. */
  alert?: string;
  /** Rendered beside the control (e.g. the waitlist button). */
  addon?: ReactNode;
  className?: string;
};
type InputProps = Common & { as?: "input" } & Omit<
    ComponentProps<"input">,
    "id" | "className"
  >;
type AreaProps = Common & { as: "textarea" } & Omit<
    ComponentProps<"textarea">,
    "id" | "className"
  >;

// App LbInput: card fill, radius 12; ink border on focus, warn when invalid. Border is ink-3, not
// the app's rule-2 (2.2:1), so the field edge meets WCAG 1.4.11 (3:1) on paper.
const control =
  "block w-full min-h-12 rounded-btn border-[1.5px] border-ink-3 bg-card px-4 py-2.5 text-body text-ink transition-[border-color] duration-(--dur-page) placeholder:text-ink-3 focus:border-ink aria-invalid:border-warn aria-invalid:focus:border-warn";

/** Label above, bordered card-coloured control, message below linked by aria-describedby (docs/04). */
export function TextField(props: InputProps | AreaProps) {
  const {
    id,
    label,
    hint,
    error,
    alert,
    addon,
    className = "",
    as,
    ...rest
  } = props;
  const message = error || alert || hint;
  const msgId = `${id}-msg`;
  const aria = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": message ? msgId : undefined,
    className: control,
  };
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block text-small font-medium text-ink"
      >
        {label}
      </label>
      <div
        className={
          addon ? "flex flex-wrap items-end gap-x-4 gap-y-3" : undefined
        }
      >
        <div className={addon ? "min-w-0 flex-1 basis-56" : undefined}>
          {as === "textarea" ? (
            <textarea
              {...(rest as ComponentProps<"textarea">)}
              {...aria}
              className={`${control} resize-y`}
            />
          ) : (
            <input {...(rest as ComponentProps<"input">)} {...aria} />
          )}
        </div>
        {addon}
      </div>
      {message && (
        <p
          id={msgId}
          aria-live="polite"
          className={`mt-2 text-small ${error || alert ? "text-warn" : "text-ink-3"}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
