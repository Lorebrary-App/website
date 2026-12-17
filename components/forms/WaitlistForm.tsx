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
import { site } from "@/content/site";
import { isValidEmail } from "@/lib/validate";
import { Honeypot } from "./Honeypot";
import { postForm } from "./post";
import { TextField } from "./TextField";

type Status =
  "idle" | "submitting" | "invalid" | "error" | "success" | "closed";

// Static export: the query is only known in the browser. ?confirmed=1 is where the double opt-in link lands.
const noSubscribe = () => () => {};
const isConfirmed = () =>
  new URLSearchParams(window.location.search).get("confirmed") === "1";

/**
 * Waitlist sign-up (pages/home.md). POSTs JSON to site.endpoints.waitlist; until that is set
 * (D-16) a valid submit only says sign-ups open soon. Used twice on Home, so ids derive from `id`.
 */
export function WaitlistForm({ id = "waitlist" }: { id?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const input = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLParagraphElement>(null);

  const confirmed = useSyncExternalStore(noSubscribe, isConfirmed, () => false);

  useEffect(() => {
    if (window.location.hash === `#${id}`) input.current?.focus();
  }, [id]);

  useEffect(() => {
    if (status === "invalid") input.current?.focus();
    if (status === "success") done.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    if (!isValidEmail(email)) return setStatus("invalid");
    if (!site.endpoints.waitlist) return setStatus("closed");
    setStatus("submitting");
    const result = await postForm(site.endpoints.waitlist, {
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
      <div id={id} role="status" className="flex items-center gap-4">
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
      id={id}
      noValidate
      onSubmit={onSubmit}
      className="relative max-w-[28rem]"
    >
      <TextField
        ref={input}
        id={`${id}-email`}
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        required
        label={copy.label}
        error={status === "invalid" ? copy.invalidEmail : undefined}
        alert={status === "error" ? copy.serverError : undefined}
        hint={status === "closed" ? copy.notOpen : copy.note}
        addon={
          <InkButton type="submit" disabled={submitting}>
            {submitting ? copy.submitting : copy.button}
          </InkButton>
        }
      />
      <Honeypot id={`${id}-company`} />
    </form>
  );
}
