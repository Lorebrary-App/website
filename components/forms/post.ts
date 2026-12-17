export type PostResult = "ok" | "invalid_email" | "empty_message" | "error";

/** POST JSON to one of our Pages Functions and map the reply to a form outcome (contract: docs/02). */
export async function postForm(
  url: string,
  body: Record<string, string>,
): Promise<PostResult> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) return "ok";
    if (res.status === 400) {
      const { error } = (await res.json().catch(() => ({}))) as {
        error?: string;
      };
      if (error === "invalid_email" || error === "empty_message") return error;
    }
    return "error";
  } catch {
    return "error";
  }
}
