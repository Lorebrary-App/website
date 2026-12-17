"use client";

import {
  type FormEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { InkButton } from "@/components/ink/InkButton";
import { InkSplat } from "@/components/ink/InkSplat";
import { waitlistCopy as copy } from "@/content/forms";
import { isValidEmail } from "@/lib/validate";
import { Honeypot } from "./Honeypot";
import { postForm } from "./post";
import { TextField } from "./TextField";

type Status = "idle" | "submitting" | "invalid" | "error" | "success";

// Static export: the query is only known in the browser. ?confirmed=1 is Brevo's redirect after the confirm link.
const noSubscribe = () => () => {};
const isConfirmed = () =>
  new URLSearchParams(window.location.search).get("confirmed") === "1";

/** Home waitlist (pages/home.md). POSTs to /api/waitlist; Brevo double opt-in sends the confirm email. */
export function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const input = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLParagraphElement>(null);

  const confirmed = useSyncExternalStore(noSubscribe, isConfirmed, () => false);

  useEffect(() => {
    if (window.location.hash === "#waitlist") input.current?.focus();
  }, []);

  useEffect(() => {
    if (status === "invalid") input.current?.focus();
    if (status === "success") done.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    if (!isValidEmail(email)) return setStatus("invalid");
    setStatus("submitting");
    const result = await postForm("/api/waitlist", {
      email,
      company: String(form.get("company") ?? ""),
    });
    setStatus(
      result === "ok"
        ? "success"
        : result === "invalid_email"
          ? "invalid"
          : "error",
    );
  }

  if (status === "success" || confirmed) {
    return (
      <div id="waitlist" role="status" className="flex items-center gap-4">
        <InkSplat size={36} />
        <p
          ref={done}
          tabIndex={-1}
          className="text-lead text-graphite-900 outline-none"
        >
          {status === "success" ? copy.success : copy.confirmed}
        </p>
      </div>
    );
  }

  const submitting = status === "submitting";
  return (
    <form
      id="waitlist"
      noValidate
      onSubmit={onSubmit}
      className="relative max-w-[28rem]"
    >
      <TextField
        ref={input}
        id="waitlist-email"
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        required
        label={copy.label}
        error={status === "invalid" ? copy.invalidEmail : undefined}
        alert={status === "error" ? copy.serverError : undefined}
        hint={copy.note}
        addon={
          <InkButton type="submit" disabled={submitting}>
            {submitting ? copy.submitting : copy.button}
          </InkButton>
        }
      />
      <Honeypot />
    </form>
  );
}
