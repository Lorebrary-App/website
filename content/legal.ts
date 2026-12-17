import { readFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "./site";

/** content/legal.md with the operator email filled in. Read at build time only. */
export function legalMarkdown(): string {
  const raw = readFileSync(join(process.cwd(), "content/legal.md"), "utf8");
  return raw.replaceAll("{{operatorEmail}}", site.operatorEmail);
}
