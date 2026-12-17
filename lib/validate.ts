// Shared form validation: used by the forms (client) and the Pages Functions (server). No dependencies.

export type FieldError = "invalid_email" | "empty_message" | "too_long";

export const LIMITS = { email: 254, name: 100, message: 5000 } as const;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" ? (v as Record<string, unknown>) : {};

export function isValidEmail(value: string): boolean {
  const email = value.trim();
  return (
    email.length <= LIMITS.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

/** Honeypot field `company`: humans never see it, so any value means a bot. */
const isSpam = (body: Record<string, unknown>) => str(body.company) !== "";

export function validateWaitlist(input: unknown) {
  const body = obj(input);
  const email = str(body.email);
  if (isSpam(body)) return { ok: true as const, data: { email, spam: true } };
  if (!isValidEmail(email))
    return { ok: false as const, error: "invalid_email" as const };
  return { ok: true as const, data: { email, spam: false } };
}

export function validateContact(input: unknown) {
  const body = obj(input);
  const data = {
    name: str(body.name),
    email: str(body.email),
    message: str(body.message),
  };
  if (isSpam(body)) return { ok: true as const, data: { ...data, spam: true } };
  const errors: FieldError[] = [];
  if (!isValidEmail(data.email)) errors.push("invalid_email");
  if (!data.message) errors.push("empty_message");
  if (data.name.length > LIMITS.name || data.message.length > LIMITS.message)
    errors.push("too_long");
  if (errors.length) return { ok: false as const, error: errors[0], errors };
  return { ok: true as const, data: { ...data, spam: false } };
}
