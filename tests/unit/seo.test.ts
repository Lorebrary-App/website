import { describe, expect, it } from "vitest";
import { buildMetadata } from "@/lib/seo";

describe("buildMetadata", () => {
  it("sets title, description, canonical, Open Graph and Twitter tags", () => {
    const m = buildMetadata({
      title: "Contact — Lorebrary",
      description: "Write to us.",
      path: "/contact",
    });
    expect(m.title).toBe("Contact — Lorebrary");
    expect(m.description).toBe("Write to us.");
    expect(m.alternates?.canonical).toBe("/contact");
    expect(m.openGraph).toMatchObject({
      title: "Contact — Lorebrary",
      url: "/contact",
      siteName: "Lorebrary",
    });
    expect(m.twitter).toMatchObject({
      card: "summary_large_image",
      title: "Contact — Lorebrary",
    });
    expect(m.robots).toBeUndefined();
  });

  it("marks pages noindex on request", () => {
    expect(
      buildMetadata({ title: "t", description: "d", noindex: true }).robots,
    ).toEqual({ index: false, follow: true });
  });
});
