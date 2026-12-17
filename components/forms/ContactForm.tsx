"use client";

import Link from "next/link";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { InkButton } from "@/components/ink/InkButton";
import { InkSplat } from "@/components/ink/InkSplat";
import { contactCopy as copy } from "@/content/forms";
import { site } from "@/content/site";
import { LIMITS, validateContact } from "@/lib/validate";
import { Honeypot } from "./Honeypot";
import { postForm } from "./post";
import { TextField } from "./TextField";

type Errors = { email?: string; message?: string };

/** Contact form (pages/contact.md). POSTs JSON to site.endpoints.contact; until that is set (D-16) it says it opens soon. */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState(false);
  const [closed, setClosed] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (sent) thanks.current?.focus();
  }, [sent]);

  function focusFirstError(next: Errors) {
    const id = next.email
      ? "contact-email"
      : next.message
        ? "contact-message"
        : null;
    if (id) form.current?.querySelector<HTMLElement>(`#${id}`)?.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = Object.fromEntries(
      ["name", "email", "message", "company"].map((k) => [
        k,
        String(new FormData(e.currentTarget).get(k) ?? ""),
      ]),
    );
    setServerError(false);
    setClosed(false);
    const checked = validateContact(body);
    const next: Errors = checked.ok
      ? {}
      : {
          email: checked.errors.includes("invalid_email")
            ? copy.invalidEmail
            : undefined,
          message: checked.errors.includes("empty_message")
            ? copy.emptyMessage
            : undefined,
        };
    setErrors(next);
    if (next.email || next.message) return focusFirstError(next);

    if (!site.endpoints.contact) return setClosed(true);
    setSubmitting(true);
    const result = await postForm(site.endpoints.contact, body);
    setSubmitting(false);
    if (result === "ok") return setSent(true);
    if (result === "invalid_email" || result === "empty_message") {
      const fromServer =
        result === "invalid_email"
          ? { email: copy.invalidEmail }
          : { message: copy.emptyMessage };
      setErrors(fromServer);
      return focusFirstError(fromServer);
    }
    setServerError(true);
  }

  if (sent) {
    return (
      <div role="status">
        <InkSplat size={40} />
        <h2
          ref={thanks}
          tabIndex={-1}
          className="mt-6 text-h2 text-graphite-900 outline-none"
        >
          {copy.successHeading}
        </h2>
        <p className="mt-4 text-lead text-graphite-700">{copy.success}</p>
        <button
          type="button"
          onClick={() => {
            setErrors({});
            setSent(false);
          }}
          className="mt-6 min-h-11 text-body link"
        >
          {copy.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-h2 text-graphite-900">{copy.heading}</h2>
      <form
        ref={form}
        noValidate
        onSubmit={onSubmit}
        className="relative mt-8 flex flex-col gap-7"
      >
        <TextField
          id="contact-name"
          name="name"
          autoComplete="name"
          maxLength={LIMITS.name}
          label={
            <>
              {copy.name}{" "}
              <span className="font-normal text-graphite-600">
                ({copy.nameHint.toLowerCase()})
              </span>
            </>
          }
        />
        <TextField
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          label={copy.email}
          error={errors.email}
        />
        <TextField
          as="textarea"
          id="contact-message"
          name="message"
          rows={6}
          required
          maxLength={LIMITS.message}
          label={copy.message}
          error={errors.message}
        />
        <Honeypot id="contact-company" />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <InkButton type="submit" disabled={submitting}>
            {submitting ? copy.submitting : copy.button}
          </InkButton>
          <p className="text-small text-graphite-600">
            {copy.notePrefix}{" "}
            <Link href="/legal#privacy" className="link">
              {copy.noteLink}
            </Link>
          </p>
        </div>
        {serverError && (
          <p role="alert" className="text-small text-error">
            {copy.serverError}
          </p>
        )}
        {closed && (
          <p role="status" className="text-small text-graphite-700">
            {copy.notOpen}
          </p>
        )}
      </form>
    </div>
  );
}
