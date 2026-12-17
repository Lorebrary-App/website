import { describe, expect, it } from "vitest";
import { copyIssues, extractStrings, todoIssues } from "./check.mjs";

const rules = (text, file = "x.md") =>
  copyIssues(text, file).map((i) => i.rule);

describe("copyIssues", () => {
  it("flags banned words in markdown", () => {
    expect(rules("You pay with Knowledge.")).toEqual(["pay"]);
    expect(rules("Payment is due.")).toEqual(["pay"]);
    expect(rules("Not for amateur readers.")).toEqual(["belittling"]);
    expect(rules("Earn K ×1.25 faster.")).toEqual(["multiplier"]);
    expect(rules("Earn 1.25x more K.")).toEqual(["multiplier"]);
    expect(rules("Better than Goodreads.")).toEqual(["brand"]);
    expect(rules("Join now 🔥")).toEqual(["emoji"]);
    expect(rules("Join the waitlist!")).toEqual(["exclamation"]);
  });

  it("passes clean copy", () => {
    expect(rules("Display +25% K. Spend Knowledge to unlock talents.")).toEqual(
      [],
    );
    expect(
      rules("A reading app for iPhone. Brevo and Cloudflare process data."),
    ).toEqual([]);
  });

  it("only checks string literals and JSX text in code", () => {
    const code = [
      'import { Crimson_Pro } from "next/font/google";',
      "const payload = JSON.stringify(body);",
      'export default () => <p className="mt-4">Spend your K</p>;',
    ].join("\n");
    expect(rules(code, "a.tsx")).toEqual([]);
    expect(rules('const s = "Pay now";', "a.ts")).toEqual(["pay"]);
    expect(rules("const el = <p>Read more!</p>;", "a.tsx")).toEqual([
      "exclamation",
    ]);
  });
});

describe("extractStrings", () => {
  it("returns quoted and JSX text", () => {
    expect(extractStrings('const a = "one"; <b>two</b>', "a.tsx")).toEqual([
      "one",
      "two",
    ]);
  });
});

describe("todoIssues", () => {
  it("finds placeholders in built HTML", () => {
    expect(todoIssues("<p>{{TODO: date}}</p>", "out/index.html")).toHaveLength(
      1,
    );
    expect(todoIssues("<p>Done</p>", "out/index.html")).toHaveLength(0);
  });
});
