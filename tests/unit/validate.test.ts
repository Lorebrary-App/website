import { describe, expect, it } from "vitest";
import {
  isValidEmail,
  validateContact,
  validateWaitlist,
} from "@/lib/validate";

describe("isValidEmail", () => {
  it.each([
    "reader@example.com",
    "a.b+c@sub.example.co.uk",
    "  padded@example.com  ",
  ])("accepts %s", (e) => expect(isValidEmail(e)).toBe(true));
  it.each([
    "",
    "reader",
    "reader@",
    "@example.com",
    "reader@example",
    "two words@example.com",
    "a@b@c.com",
    `${"a".repeat(250)}@ex.com`,
  ])("rejects %j", (e) => expect(isValidEmail(e)).toBe(false));
});

describe("validateWaitlist", () => {
  it("returns the trimmed email", () => {
    expect(validateWaitlist({ email: " Reader@Example.com " })).toEqual({
      ok: true,
      data: { email: "Reader@Example.com", spam: false },
    });
  });
  it("rejects bad or missing email", () => {
    expect(validateWaitlist({ email: "nope" })).toEqual({
      ok: false,
      error: "invalid_email",
    });
    expect(validateWaitlist(null)).toEqual({
      ok: false,
      error: "invalid_email",
    });
    expect(validateWaitlist({ email: 42 })).toEqual({
      ok: false,
      error: "invalid_email",
    });
  });
  it("flags a filled honeypot as spam even with a bad email", () => {
    expect(validateWaitlist({ email: "x", company: "ACME" })).toEqual({
      ok: true,
      data: { email: "x", spam: true },
    });
  });
});

describe("validateContact", () => {
  const good = {
    name: " Ada ",
    email: "ada@example.com",
    message: " Hello there. ",
  };

  it("returns trimmed fields; name is optional", () => {
    expect(validateContact(good)).toEqual({
      ok: true,
      data: {
        name: "Ada",
        email: "ada@example.com",
        message: "Hello there.",
        spam: false,
      },
    });
    expect(
      validateContact({ email: "ada@example.com", message: "Hi" }),
    ).toMatchObject({ ok: true, data: { name: "" } });
  });

  it("reports every field error, email first", () => {
    expect(validateContact({ email: "bad", message: "  " })).toEqual({
      ok: false,
      error: "invalid_email",
      errors: ["invalid_email", "empty_message"],
    });
    expect(validateContact({ ...good, message: "" })).toEqual({
      ok: false,
      error: "empty_message",
      errors: ["empty_message"],
    });
  });

  it("enforces the length limits (name ≤ 100, message ≤ 5000)", () => {
    expect(validateContact({ ...good, name: "a".repeat(101) })).toMatchObject({
      ok: false,
      error: "too_long",
    });
    expect(
      validateContact({ ...good, message: "a".repeat(5001) }),
    ).toMatchObject({ ok: false, error: "too_long" });
    expect(
      validateContact({ ...good, message: "a".repeat(5000) }),
    ).toMatchObject({ ok: true });
  });

  it("flags a filled honeypot as spam", () => {
    expect(validateContact({ company: "x" })).toMatchObject({
      ok: true,
      data: { spam: true },
    });
  });
});
