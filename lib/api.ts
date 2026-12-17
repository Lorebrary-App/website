// Handlers for the two Cloudflare Pages Functions (functions/api/*). Contract: docs/02.
// Same-origin JSON POST only, honeypot, 5/min rate limit, Brevo as the only processor.
// Never logs or keeps e-mail addresses, message bodies or IPs.
import { validateContact, validateWaitlist } from "./validate";

export type Env = {
  BREVO_API_KEY?: string;
  BREVO_LIST_ID?: string;
  BREVO_DOI_TEMPLATE_ID?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
};

type Fetch = typeof fetch;

const BREVO = "https://api.brevo.com/v3";
const CONFIRMED_URL = "https://www.lorebrary.app/?confirmed=1";
const MAX_BODY = 16_000; // chars; a full 5000-char message plus fields fits easily

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
const ok = () => json(200, { ok: true });
const fail = (status: number, error: string) =>
  json(status, { ok: false, error });

// shortcut: in-memory, so the limit is per Workers isolate, not global; add a Cloudflare
// rate-limiting rule on /api/* for a hard limit (RELEASE.md). Keys are salted hashes, never raw IPs.
const WINDOW_MS = 60_000;
const LIMIT = 5;
const hits = new Map<string, { count: number; reset: number }>();
let salt: string | undefined; // created on first request: Workers forbid random values at global scope

export function resetRateLimit() {
  hits.clear();
}

async function limited(request: Request, now = Date.now()) {
  salt ??= crypto.randomUUID();
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`${salt}|${new URL(request.url).pathname}|${ip}`),
  );
  const key = btoa(String.fromCharCode(...new Uint8Array(digest)));
  if (hits.size > 5_000)
    for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
  const entry = hits.get(key);
  if (!entry || entry.reset <= now) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

/** Shared checks; returns the parsed body or the error Response to send. */
async function guard(
  request: Request,
): Promise<{ body: unknown } | { response: Response }> {
  const origin = request.headers.get("Origin");
  if (!origin || origin !== new URL(request.url).origin)
    return { response: fail(403, "forbidden") };
  if (await limited(request)) return { response: fail(429, "rate_limited") };
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY)
    return { response: fail(413, "too_large") };
  const text = await request.text();
  if (text.length > MAX_BODY) return { response: fail(413, "too_large") };
  try {
    return { body: JSON.parse(text) };
  } catch {
    return { response: fail(400, "bad_request") };
  }
}

async function callBrevo(
  fetcher: Fetch,
  env: Env,
  path: string,
  payload: unknown,
  label: string,
) {
  try {
    const res = await fetcher(`${BREVO}${path}`, {
      method: "POST",
      headers: {
        "api-key": env.BREVO_API_KEY!,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (res.ok) return ok();
    const { code } = (await res.json().catch(() => ({}))) as { code?: string };
    console.error(`${label}: Brevo ${res.status} ${code ?? ""}`.trim());
  } catch {
    console.error(`${label}: Brevo unreachable`);
  }
  return fail(502, "server");
}

export async function handleWaitlist(
  request: Request,
  env: Env,
  fetcher: Fetch = fetch,
): Promise<Response> {
  const g = await guard(request);
  if ("response" in g) return g.response;
  const v = validateWaitlist(g.body);
  if (!v.ok) return fail(400, v.error);
  if (v.data.spam) return ok();
  if (!env.BREVO_API_KEY) {
    console.log("waitlist: mock adapter (no BREVO_API_KEY), nothing sent");
    return ok();
  }
  const listId = Number(env.BREVO_LIST_ID);
  const templateId = Number(env.BREVO_DOI_TEMPLATE_ID);
  if (!listId || !templateId) {
    console.error("waitlist: BREVO_LIST_ID or BREVO_DOI_TEMPLATE_ID missing");
    return fail(502, "server");
  }
  // Brevo answers 2xx for new and existing contacts alike, so membership is never revealed.
  return callBrevo(
    fetcher,
    env,
    "/contacts/doubleOptinConfirmation",
    {
      email: v.data.email,
      includeListIds: [listId],
      templateId,
      redirectionUrl: CONFIRMED_URL,
    },
    "waitlist",
  );
}

export async function handleContact(
  request: Request,
  env: Env,
  fetcher: Fetch = fetch,
): Promise<Response> {
  const g = await guard(request);
  if ("response" in g) return g.response;
  const v = validateContact(g.body);
  if (!v.ok) return fail(400, v.error);
  if (v.data.spam) return ok();
  if (!env.BREVO_API_KEY) {
    console.log("contact: mock adapter (no BREVO_API_KEY), nothing sent");
    return ok();
  }
  if (!env.CONTACT_TO || !env.CONTACT_FROM) {
    console.error("contact: CONTACT_TO or CONTACT_FROM missing");
    return fail(502, "server");
  }
  const { name, email, message } = v.data;
  const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");
  return callBrevo(
    fetcher,
    env,
    "/smtp/email",
    {
      sender: { email: env.CONTACT_FROM, name: "Lorebrary website" },
      to: [{ email: env.CONTACT_TO }],
      replyTo: name ? { email, name: oneLine(name) } : { email },
      subject: `Lorebrary contact: ${oneLine(name || email)}`,
      textContent: `From: ${name ? `${name} <${email}>` : email}\n\n${message}`,
    },
    "contact",
  );
}
