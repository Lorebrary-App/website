import Link from "next/link";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { InklingsPath } from "@/components/ink/InklingsPath";
import { InkSplat } from "@/components/ink/InkSplat";
import { Rule } from "@/components/ink/Rule";
import { StageMark } from "@/components/ink/StageMark";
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
            <div className="mt-10 grid items-end gap-12 lg:grid-cols-[3fr_2fr] lg:gap-20">
              <div
                data-reveal="fade"
                className="max-w-[34em] space-y-6 text-lead text-graphite-700"
              >
                {why.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p
                data-reveal="fade"
                className="max-w-[16em] border-l-2 border-ink pl-6 font-display text-[clamp(30px,3vw,46px)] leading-[1.1] tracking-[-0.02em] text-graphite-900 italic"
              >
                {why.pull}
              </p>
            </div>
          </Section>

          <Section
            id="features"
            eyebrow={features.eyebrow}
            title={features.title}
          >
            <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {features.items.map((f, i) => (
                <li
                  key={f.title}
                  data-reveal="fade"
                  className="border-t border-hairline pt-6"
                >
                  <InkSplat size={30} rotate={(i * 47) % 360} reveal />
                  <h3 className="mt-4 text-h3 text-graphite-900">{f.title}</h3>
                  <p className="mt-2 text-body text-graphite-700">{f.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section
            id="how-it-works"
            eyebrow={howItWorks.eyebrow}
            title={howItWorks.title}
          >
            <ol className="mt-14 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {howItWorks.steps.map((s, i, all) => (
                <li key={s.title} data-reveal="fade">
                  <div className="flex items-center gap-4">
                    <span className="relative grid size-14 shrink-0 place-items-center">
                      <InkSplat
                        size={56}
                        rotate={i * 70}
                        reveal
                        className="absolute inset-0 text-ink"
                      />
                      <span className="relative font-display text-[1.75rem] leading-none text-paper">
                        {i + 1}
                      </span>
                    </span>
                    {i < all.length - 1 && <InkTrail />}
                  </div>
                  <h3 className="mt-5 text-h3 text-graphite-900">{s.title}</h3>
                  <p className="mt-2 text-body text-graphite-700">{s.text}</p>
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
            <ul
              data-reveal="fade"
              className="mt-14 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {genres.list.map((g, i) => (
                <li
                  key={g.name}
                  className="flex items-center gap-3 text-body text-graphite-900"
                >
                  <InkSplat
                    size={28}
                    rotate={(i * 61) % 360}
                    className={g.ink}
                  />
                  {g.name}
                </li>
              ))}
            </ul>
            <h3 className="mt-20 text-eyebrow text-graphite-600 uppercase">
              {genres.stagesLabel}
            </h3>
            <ol className="mt-6 grid gap-6 sm:grid-cols-5 sm:items-end">
              {genres.stages.map((stage, i) => (
                <li
                  key={stage}
                  className="flex items-center gap-5 sm:flex-col sm:items-start sm:gap-4"
                >
                  <span className="flex w-16 shrink-0 justify-center sm:w-auto sm:justify-start">
                    <StageMark step={i + 1} of={genres.stages.length} />
                  </span>
                  <span>
                    <span className="block text-small text-graphite-600">
                      {i + 1}
                    </span>
                    <span className="font-display text-[1.75rem] leading-tight text-graphite-900">
                      {stage}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="for" eyebrow={audience.eyebrow} title={audience.title}>
            <ul className="mt-14 grid gap-12 md:grid-cols-3">
              {audience.groups.map((g, i) => (
                <li key={g.title} data-reveal="fade">
                  <InkSplat
                    size={34}
                    rotate={i * 95}
                    reveal
                    className={g.ink}
                  />
                  <h3 className="mt-4 text-h3 text-graphite-900">{g.title}</h3>
                  <p className="mt-2 text-body text-graphite-700">{g.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="faq" eyebrow={faq.eyebrow} title={faq.title}>
            <div
              data-reveal="fade"
              className="mt-12 max-w-[52rem] border-t border-hairline"
            >
              {faq.items.map((item) => (
                <details
                  key={item.q}
                  className="group border-b border-hairline"
                >
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-h3 text-graphite-900 [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <PlusIcon />
                  </summary>
                  <p className="faq-answer max-w-[38em] pb-7 text-body text-graphite-700">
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

          <section id="join" aria-labelledby="closing-title">
            <Rule />
            <div className="pt-24 pb-4 md:pt-32">
              <div
                data-reveal="fade"
                className="border border-hairline px-6 py-16 text-center md:px-16 md:py-20"
              >
                <InkSplat size={48} reveal className="mx-auto text-ink" />
                <h2
                  id="closing-title"
                  className="mx-auto mt-6 max-w-[14em] text-h2 text-graphite-900"
                >
                  {closing.title}
                </h2>
                <p className="mx-auto mt-5 max-w-[30em] text-lead text-graphite-700">
                  {closing.text}
                </p>
                <div className="mx-auto mt-10 max-w-[28rem] text-left">
                  <WaitlistForm id="waitlist-final" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

/** Three ink specks leading to the next step (docs/01 §6 ink trail). Large screens only. */
function InkTrail() {
  return (
    <svg
      viewBox="0 0 60 12"
      width="60"
      height="12"
      aria-hidden="true"
      focusable="false"
      className="hidden text-ink lg:block"
    >
      <circle cx="8" cy="6" r="3.6" fill="currentColor" />
      <circle cx="28" cy="7" r="2.6" fill="currentColor" />
      <circle cx="45" cy="6" r="1.8" fill="currentColor" />
    </svg>
  );
}

/** Hand-drawn plus (docs/01 §8 icons); turns into an × while the answer is open. */
function PlusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden="true"
      focusable="false"
      className="shrink-0 text-graphite-700 transition-transform duration-200 ease-ink group-open:rotate-45"
    >
      <path
        d="M12.2 3.6c-.3 5.5.2 11.3-.3 16.9M3.7 12.3c5.6-.4 11.1.3 16.7-.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
