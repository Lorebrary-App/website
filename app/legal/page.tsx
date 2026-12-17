import { ActiveSection } from "@/components/layout/ActiveSection";
import { Eyebrow } from "@/components/layout/Eyebrow";
import { Prose } from "@/components/layout/Prose";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { legalMarkdown } from "@/content/legal";
import { parseMarkdown } from "@/lib/markdown";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Legal & privacy — Lorebrary",
  description:
    "Who runs Lorebrary, how the website handles your data, cookies and terms of use.",
  path: "/legal",
});

// Verbatim text from content/legal.md (docs/pages/legal.md). First block is the "Last updated" line.
const [lastUpdated, ...blocks] = parseMarkdown(legalMarkdown());
const sections = blocks.flatMap((b) => (b.type === "h2" ? [b] : []));

export default function Legal() {
  return (
    <>
      <SkipLink />
      <SiteHeader active="/legal" />
      <main
        id="main"
        className="mx-auto max-w-[1200px] px-6 pt-16 md:px-12 md:pt-24 lg:px-16"
      >
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-6 text-h1 text-graphite-900">Legal &amp; privacy</h1>
        <p
          data-legal-text
          className="mt-6 max-w-[40em] text-[17px] leading-[1.55] text-graphite-600"
        >
          {lastUpdated.text}
        </p>
        <div className="mt-14 grid gap-12 md:grid-cols-[14rem_minmax(0,760px)] md:gap-16 lg:gap-24">
          <nav
            aria-labelledby="on-this-page"
            data-spy
            className="md:sticky md:top-28 md:self-start"
          >
            <p
              id="on-this-page"
              className="text-eyebrow text-graphite-600 uppercase"
            >
              On this page
            </p>
            <ul className="mt-3">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex min-h-11 items-center link"
                  >
                    {s.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div data-legal-text>
            <Prose blocks={blocks} />
          </div>
        </div>
      </main>
      <ActiveSection ids={sections.map((s) => s.id)} />
      <SiteFooter />
    </>
  );
}
