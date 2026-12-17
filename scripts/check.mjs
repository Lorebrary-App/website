#!/usr/bin/env node
// Copy and placeholder checks from docs/08.
//   node scripts/check.mjs copy  → banned copy in app/, components/, content/
//   node scripts/check.mjs todo  → "{{TODO" left in the built out/**/*.html
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const BRANDS = [
  "Kindle",
  "Goodreads",
  "Audible",
  "Kobo",
  "Libby",
  "StoryGraph",
  "Apple Books",
  "Google Play Books",
  "Duolingo",
  "Steam",
  "World of Warcraft",
  "Diablo",
  "Skyrim",
  "Path of Exile",
  "Final Fantasy",
];

const RULES = [
  { rule: "pay", re: /\bpay\w*/i },
  { rule: "multiplier", re: /×\s?\d|\b\d+(\.\d+)?x\b/i },
  { rule: "belittling", re: /\b(amateur|novice|lazy|casual reader)/i },
  { rule: "exclamation", re: /\w!(\s|$)/ },
  { rule: "emoji", re: /\p{Extended_Pictographic}/u },
  { rule: "brand", re: new RegExp(`\\b(${BRANDS.join("|")})\\b`, "i") },
];

/** User-facing text in a source file: string literals and JSX text. Markdown is all text. */
export function extractStrings(text, file) {
  if (/\.mdx?$/.test(file)) return [text];
  const code = text
    .split("\n")
    .filter((line) => !/^\s*(import|export \* from)\b/.test(line))
    .join("\n");
  const out = [];
  for (const m of code.matchAll(
    /"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`|>([^<>{}]*[A-Za-z][^<>{}]*)</g,
  )) {
    const s = (m[1] ?? m[2] ?? m[3] ?? m[4]).trim();
    if (s) out.push(s);
  }
  return out;
}

// HTML attribute keywords that look like copy but aren't (loading="lazy").
const ATTR_KEYWORDS = new Set(["lazy"]);

export function copyIssues(text, file) {
  const issues = [];
  for (const s of extractStrings(text, file)) {
    if (ATTR_KEYWORDS.has(s)) continue;
    for (const { rule, re } of RULES) {
      const m = s.match(re);
      if (m) issues.push({ file, rule, match: m[0] });
    }
  }
  return issues;
}

export function todoIssues(text, file) {
  return [...text.matchAll(/\{\{TODO[^}]*\}\}/g)].map((m) => ({
    file,
    rule: "todo",
    match: m[0],
  }));
}

function walk(dir, exts) {
  let files = [];
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return files; // folder not created yet
  }
  for (const name of entries) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) files = files.concat(walk(p, exts));
    else if (exts.some((e) => p.endsWith(e))) files.push(p);
  }
  return files;
}

function run(mode) {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const jobs =
    mode === "copy"
      ? ["app", "components", "content"].map((d) => [
          join(root, d),
          [".ts", ".tsx", ".md", ".json"],
          copyIssues,
        ])
      : [[join(root, "out"), [".html"], todoIssues]];
  if (mode === "todo") {
    try {
      statSync(join(root, "out"));
    } catch {
      console.error("check:todo: out/ not found, run pnpm build first");
      return 1;
    }
  }
  const issues = jobs.flatMap(([dir, exts, fn]) =>
    walk(dir, exts).flatMap((f) =>
      fn(readFileSync(f, "utf8"), relative(root, f)),
    ),
  );
  for (const i of issues) console.error(`${i.file}: ${i.rule} → "${i.match}"`);
  console.log(`check:${mode}: ${issues.length} issue(s)`);
  return issues.length ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const mode = process.argv[2];
  if (mode !== "copy" && mode !== "todo") {
    console.error("usage: check.mjs copy|todo");
    process.exit(2);
  }
  process.exit(run(mode));
}
