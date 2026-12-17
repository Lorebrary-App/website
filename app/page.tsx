import Link from "next/link";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { InklingsPath } from "@/components/ink/InklingsPath";
import { InkSplat } from "@/components/ink/InkSplat";
import { ActiveSection } from "@/components/layout/ActiveSection";
import { Section } from "@/components/layout/Section";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import {
  audience,
  closing,
  faq,
  features,
  genres,
  hero,
  howItWorks,
  why,
} from "@/content/home";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

const description =
  "A reading app for iPhone, in development. Your reading grows a hand-drawn library-city. Join the waitlist.";

export const metadata = buildMetadata({
  title: "Lorebrary — Every word you read builds a world",
  description,
  path: "/",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: site.name, url: site.url },
    { "@type": "WebSite", name: site.name, url: site.url, description },
  ],
};

const container = "mx-auto max-w-[1200px] px-6 md:px-12 lg:px-16";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SkipLink />
      <SiteHeader />
      <ActiveSection
        ids={[
          "why",
          "features",
          "how-it-works",
          "genres",
          "for",
          "faq",
          "join",
        ]}
      />
      <main id="main">
        {/* Hero, inside the spec's 14px hairline paper frame (docs/01 §4) */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[14px] hidden border border-hairline md:block"
          />
          <div
            className={`${container} grid items-center gap-x-16 gap-y-14 pt-16 pb-20 md:pt-20 md:pb-24 lg:grid-cols-[5fr_6fr] lg:pt-24 lg:pb-28`}
          >
            <div>
              <p className="text-eyebrow text-graphite-600 uppercase">
                {hero.eyebrow}
              </p>
              <h1 className="mt-6 font-display text-[clamp(46px,6vw,112px)] leading-[0.96] tracking-[-0.045em] text-graphite-900">
                Every word
                <br />
                you read
                <br />
                <em className="text-graphite-700">builds a world.</em>
              </h1>
              <p className="mt-6 max-w-[22em] text-[clamp(18px,1.3vw,22px)] leading-[1.5] text-graphite-700">
                {hero.lead}
              </p>
              <div className="mt-8">
                <WaitlistForm id="waitlist" />
              </div>
              <a
                href="#how-it-works"
                className="mt-6 inline-flex min-h-11 items-center text-small link"
              >
                {hero.secondary}
              </a>
            </div>
            <figure className="mx-auto w-full max-w-[34rem] lg:max-w-none">
              <InklingsPath label={hero.diagramLabel} />
              <figcaption className="mt-4 text-center text-small text-graphite-600 italic">
                {hero.caption}
              </figcaption>
            </figure>
          </div>
        </div>

        <div className={container}>
          <Section id="why" eyebrow={why.eyebrow} title={why.title}>
            <div className="mt-8 grid max-w-[60rem] gap-6 text-lead text-graphite-700 md:grid-cols-2 md:gap-12">
              {why.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Section>

          <Section
            id="features"
            eyebrow={features.eyebrow}
            title={features.title}
          >
            <ul className="mt-12 grid border-t border-l border-hairline sm:grid-cols-2 lg:grid-cols-4">
              {features.items.map((f) => (
                <li
                  key={f.title}
                  className="border-r border-b border-hairline p-6 md:p-8"
                >
                  <InkSplat size={22} />
                  <h3 className="mt-4 text-h3 text-graphite-900">{f.title}</h3>
                  <p className="mt-2 text-small text-graphite-700">{f.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section
            id="how-it-works"
            eyebrow={howItWorks.eyebrow}
            title={howItWorks.title}
          >
            <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-8">
              {howItWorks.steps.map((s, i) => (
                <li key={s.title} className="border-t-2 border-ink pt-5">
                  <span
                    className="font-display text-[2.5rem] leading-none text-graphite-500"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-3 text-h3 text-graphite-900">{s.title}</h3>
                  <p className="mt-2 text-small text-graphite-700">{s.text}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section
            id="genres"
            eyebrow={genres.eyebrow}
            title={genres.title}
            lead={genres.lead}
          >
            <ul className="mt-12 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {genres.list.map((g) => (
                <li
                  key={g.name}
                  className="flex items-center gap-3 text-body text-graphite-900"
                >
                  <InkSplat size={26} className={g.ink} />
                  {g.name}
                </li>
              ))}
            </ul>
            <h3 className="mt-16 text-eyebrow text-graphite-600 uppercase">
              {genres.stagesLabel}
            </h3>
            <ol className="mt-5 grid border-t border-hairline sm:grid-cols-5">
              {genres.stages.map((stage, i) => (
                <li
                  key={stage}
                  className="flex items-baseline gap-3 border-b border-hairline py-4 sm:flex-col sm:gap-1 sm:border-b-0 sm:py-5 sm:pr-4"
                >
                  <span className="text-small text-graphite-600">{i + 1}</span>
                  <span className="font-display text-[1.75rem] leading-tight text-graphite-900">
                    {stage}
                  </span>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="for" eyebrow={audience.eyebrow} title={audience.title}>
            <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
              {audience.groups.map((g) => (
                <li key={g.title}>
                  <h3 className="text-h3 text-graphite-900">{g.title}</h3>
                  <p className="mt-2 text-body text-graphite-700">{g.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="faq" eyebrow={faq.eyebrow} title={faq.title}>
            <div className="mt-10 max-w-[48rem] border-t border-hairline">
              {faq.items.map((item) => (
                <details
                  key={item.q}
                  className="group border-b border-hairline"
                >
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-h3 text-graphite-900 [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span
                      aria-hidden="true"
                      className="font-display text-[1.75rem] leading-none text-graphite-600 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-[38em] pb-6 text-body text-graphite-700">
                    {item.a}
                    {item.link && (
                      <>
                        {" "}
                        <Link href={item.link.href} className="link">
                          {item.link.label}
                        </Link>
                      </>
                    )}
                  </p>
                </details>
              ))}
            </div>
          </Section>

          <section
            id="join"
            aria-labelledby="closing-title"
            className="border-t border-hairline py-20 md:py-28"
          >
            <div className="grid items-end gap-10 md:grid-cols-2 md:gap-16">
              <div>
                <InkSplat size={40} />
                <h2
                  id="closing-title"
                  className="mt-6 text-h2 text-graphite-900"
                >
                  {closing.title}
                </h2>
                <p className="mt-5 text-lead text-graphite-700">
                  {closing.text}
                </p>
              </div>
              <WaitlistForm id="waitlist-final" />
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
