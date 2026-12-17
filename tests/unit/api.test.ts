import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  type Env,
  handleContact,
  handleWaitlist,
  resetRateLimit,
} from "@/lib/api";

const ORIGIN = "https://www.lorebrary.app";
const env: Env = {
  BREVO_API_KEY: "test-key",
  BREVO_LIST_ID: "7",
  BREVO_DOI_TEMPLATE_ID: "3",
  CONTACT_TO: "inbox@example.com",
  CONTACT_FROM: "site@example.com",
};

function post(
  path: string,
  body: unknown,
  headers: Record<string, string> = {},
) {
  return new Request(`${ORIGIN}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: ORIGIN,
      "CF-Connecting-IP": "203.0.113.9",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const brevo = (status: number, body: unknown = {}) =>
  vi.fn<typeof fetch>(
    async () =>
      new Response(status === 204 ? null : JSON.stringify(body), { status }),
  );

async function reply(res: Response) {
  return { status: res.status, body: await res.json().catch(() => null) };
}

beforeEach(() => resetRateLimit());

describe("POST /api/waitlist", () => {
  it("asks Brevo for double opt-in with list, template and redirect", async () => {
    const fetchMock = brevo(201);
    const res = await handleWaitlist(
      post("/api/waitlist", { email: " reader@example.com " }),
      env,
      fetchMock,
    );
    expect(await reply(res)).toEqual({ status: 200, body: { ok: true } });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(
      "https://api.brevo.com/v3/contacts/doubleOptinConfirmation",
    );
    expect(init?.headers).toMatchObject({
      "api-key": "test-key",
      "content-type": "application/json",
    });
    expect(JSON.parse(String(init?.body))).toEqual({
      email: "reader@example.com",
      includeListIds: [7],
      templateId: 3,
      redirectionUrl: "https://www.lorebrary.app/?confirmed=1",
    });
  });

  it("gives the same reply when the reader is already on the list", async () => {
    const res = await handleWaitlist(
      post("/api/waitlist", { email: "reader@example.com" }),
      env,
      brevo(204),
    );
    expect(await reply(res)).toEqual({ status: 200, body: { ok: true } });
  });

  it("rejects an invalid email without calling Brevo", async () => {
    const fetchMock = brevo(201);
    const res = await handleWaitlist(
      post("/api/waitlist", { email: "nope" }),
      env,
      fetchMock,
    );
    expect(await reply(res)).toEqual({
      status: 400,
      body: { ok: false, error: "invalid_email" },
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns success for a filled honeypot and does nothing", async () => {
    const fetchMock = brevo(201);
    const res = await handleWaitlist(
      post("/api/waitlist", { email: "bot@example.com", company: "x" }),
      env,
      fetchMock,
    );
    expect(await reply(res)).toEqual({ status: 200, body: { ok: true } });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("maps Brevo failures and network errors to 502", async () => {
    expect(
      (
        await handleWaitlist(
          post("/api/waitlist", { email: "a@example.com" }),
          env,
          brevo(400, { code: "invalid_parameter" }),
        )
      ).status,
    ).toBe(502);
    const offline = vi.fn<typeof fetch>(async () => {
      throw new Error("offline");
    });
    expect(
      await reply(
        await handleWaitlist(
          post("/api/waitlist", { email: "b@example.com" }),
          env,
          offline,
        ),
      ),
    ).toEqual({
      status: 502,
      body: { ok: false, error: "server" },
    });
  });

  it("refuses other origins and missing Origin", async () => {
    const fetchMock = brevo(201);
    expect(
      (
        await handleWaitlist(
          post(
            "/api/waitlist",
            { email: "a@example.com" },
            { Origin: "https://evil.example" },
          ),
          env,
          fetchMock,
        )
      ).status,
    ).toBe(403);
    const noOrigin = new Request(`${ORIGIN}/api/waitlist`, {
      method: "POST",
      body: "{}",
    });
    expect((await handleWaitlist(noOrigin, env, fetchMock)).status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects malformed and oversized bodies", async () => {
    expect(
      (
        await handleWaitlist(
          post("/api/waitlist", "{not json"),
          env,
          brevo(201),
        )
      ).status,
    ).toBe(400);
    expect(
      (
        await handleWaitlist(
          post("/api/waitlist", {
            email: "a@example.com",
            pad: "x".repeat(20_000),
          }),
          env,
          brevo(201),
        )
      ).status,
    ).toBe(413);
  });

  it("rate limits to 5 requests per minute per visitor", async () => {
    const fetchMock = brevo(201);
    const statuses = [];
    for (let i = 0; i < 6; i++)
      statuses.push(
        (
          await handleWaitlist(
            post("/api/waitlist", { email: "a@example.com" }),
            env,
            fetchMock,
          )
        ).status,
      );
    expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);
    const other = post(
      "/api/waitlist",
      { email: "a@example.com" },
      { "CF-Connecting-IP": "198.51.100.1" },
    );
    expect((await handleWaitlist(other, env, fetchMock)).status).toBe(200);
  });

  it("uses the mock adapter when BREVO_API_KEY is missing", async () => {
    const fetchMock = brevo(201);
    const res = await handleWaitlist(
      post("/api/waitlist", { email: "a@example.com" }),
      {},
      fetchMock,
    );
    expect(await reply(res)).toEqual({ status: 200, body: { ok: true } });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("POST /api/contact", () => {
  const msg = {
    name: "Ada",
    email: "ada@example.com",
    message: "Hello there.",
  };

  it("e-mails the operator with Reply-To set to the sender", async () => {
    const fetchMock = brevo(201, { messageId: "x" });
    const res = await handleContact(post("/api/contact", msg), env, fetchMock);
    expect(await reply(res)).toEqual({ status: 200, body: { ok: true } });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.brevo.com/v3/smtp/email");
    const body = JSON.parse(String(init?.body));
    expect(body).toMatchObject({
      sender: { email: "site@example.com", name: "Lorebrary website" },
      to: [{ email: "inbox@example.com" }],
      replyTo: { email: "ada@example.com", name: "Ada" },
      subject: "Lorebrary contact: Ada",
    });
    expect(body.textContent).toContain("Hello there.");
  });

  it("uses the email in the subject when there is no name", async () => {
    const fetchMock = brevo(201);
    await handleContact(
      post("/api/contact", { email: "ada@example.com", message: "Hi" }),
      env,
      fetchMock,
    );
    const body = JSON.parse(String(fetchMock.mock.calls[0][1]?.body));
    expect(body.subject).toBe("Lorebrary contact: ada@example.com");
    expect(body.replyTo).toEqual({ email: "ada@example.com" });
  });

  it("returns field errors per the contract", async () => {
    expect(
      await reply(
        await handleContact(
          post("/api/contact", { ...msg, email: "x" }),
          env,
          brevo(201),
        ),
      ),
    ).toEqual({
      status: 400,
      body: { ok: false, error: "invalid_email" },
    });
    expect(
      await reply(
        await handleContact(
          post("/api/contact", { ...msg, message: " " }),
          env,
          brevo(201),
        ),
      ),
    ).toEqual({
      status: 400,
      body: { ok: false, error: "empty_message" },
    });
  });

  it("strips line breaks from the subject (header injection)", async () => {
    const fetchMock = brevo(201);
    await handleContact(
      post("/api/contact", { ...msg, name: "Ada\r\nBcc: x@y.z" }),
      env,
      fetchMock,
    );
    expect(JSON.parse(String(fetchMock.mock.calls[0][1]?.body)).subject).toBe(
      "Lorebrary contact: Ada Bcc: x@y.z",
    );
  });

  it("returns success for a filled honeypot and sends nothing", async () => {
    const fetchMock = brevo(201);
    expect(
      (
        await handleContact(
          post("/api/contact", { ...msg, company: "x" }),
          env,
          fetchMock,
        )
      ).status,
    ).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("maps Brevo failures to 502", async () => {
    expect(
      (await handleContact(post("/api/contact", msg), env, brevo(401))).status,
    ).toBe(502);
  });
});
