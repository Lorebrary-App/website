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

const control =
  "block w-full min-h-12 border-0 border-b border-graphite-600 bg-paper-2 px-3 py-2.5 pb-[calc(0.625rem+1px)] text-body text-graphite-900 transition-[border-color] duration-200 focus:border-b-2 focus:border-ink focus:pb-2.5 aria-invalid:border-b-2 aria-invalid:border-error aria-invalid:pb-2.5 aria-invalid:focus:border-error";

/** Label above, bottom-rule control on paper-2, message below linked by aria-describedby (docs/04). */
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
        className="mb-2 block text-small font-medium text-graphite-900"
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
          className={`mt-2 text-small ${error || alert ? "text-error" : "text-graphite-600"}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
