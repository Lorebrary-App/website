import Link from "next/link";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { Art } from "@/components/ink/Art";
import { CityScene } from "@/components/ink/CityScene";
import { InklingsPath } from "@/components/ink/InklingsPath";
import { InkSplat } from "@/components/ink/InkSplat";
import { Rule } from "@/components/ink/Rule";
import { LibraryGrows } from "@/components/motion/LibraryGrows";
import { PageBook } from "@/components/motion/PageBook";
import { ScrollStory } from "@/components/motion/ScrollStory";
import { Splash } from "@/components/motion/Splash";
import { StagesRise } from "@/components/motion/StagesRise";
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
  inside,
  screens,
  type ScreenId,
  why,
} from "@/content/home";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

const description =
  "A reading app for iPhone and Android, in development. Your reading grows a hand-drawn library-city. Join the waitlist.";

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
      <Splash />
      <SkipLink />
      <ScrollStory />
      <SiteHeader />
      <ActiveSection
        ids={[
          "why",
          "features",
          "inside",
          "grand-library",
          "how-it-works",
          "genres",
          "for",
          "faq",
          "join",
        ]}
      />
      <main id="main">
        {/* Hero, inside the spec's 14px hairline paper frame (docs/01 §4) */}
        <div className="relative" data-drift-root>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[14px] hidden border border-rule md:block"
          />
          <div
            className={`${container} grid items-center gap-x-16 gap-y-14 pt-16 pb-20 md:pt-20 md:pb-24 lg:grid-cols-[5fr_6fr] lg:pt-24 lg:pb-28`}
          >
            <div>
              <Art
                src="/art/crest-96.webp"
                width={96}
                height={95}
                alt=""
                loading="eager"
                data-enter="crest"
                className="mb-5 hidden size-20 md:block"
              />
              <p
                data-enter="eyebrow"
                className="font-caps text-eyebrow text-ink-3"
              >
                {hero.eyebrow}
              </p>
              <h1 className="mt-6 font-display text-[clamp(46px,6vw,112px)] leading-[0.96] tracking-display text-ink">
                <span data-enter="line" className="block">
                  Every word
                </span>{" "}
                <span data-enter="line" className="block">
                  you read
                </span>{" "}
                {/* A faint ink stain sits behind the last line. */}
                <span data-enter="line" className="relative block w-fit">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-[58%] -z-10 w-[1.9em] -translate-x-1/2 -translate-y-1/2 opacity-[0.13]"
                  >
                    <Art
                      src="/art/ink/splat.webp"
                      width={320}
                      height={320}
                      alt=""
                      loading="eager"
                      className="w-full"
                    />
                  </span>
                  <em className="text-ink-2">builds a world.</em>
                </span>
              </h1>
              <p
                data-enter="lead"
                className="mt-6 max-w-[22em] text-[clamp(18px,1.3vw,22px)] leading-[1.5] text-ink-2"
              >
                {hero.lead}
              </p>
              <div data-enter="form" className="mt-8">
                <WaitlistForm id="waitlist" />
              </div>
              <a
                href="#how-it-works"
                data-enter="more"
                className="mt-6 inline-flex min-h-11 items-center text-small link"
              >
                {hero.secondary}
              </a>
            </div>
            {/* The book that grows a city, multiplied into the paper, and the app's World screen
                standing in front of its lower right: the idea, then the app that draws it. */}
            <div className="relative mx-auto mb-[14%] w-full max-w-[34rem] lg:max-w-none">
              <Art
                src={hero.art.src}
                srcSet={`${hero.art.src.replace(".webp", "-600.webp")} 600w, ${hero.art.src} 861w`}
                sizes="(min-width: 768px) 550px, 85vw"
                width={861}
                height={594}
                alt={hero.art.alt}
                loading="eager"
                fetchPriority="high"
                data-drift="4"
                data-enter="art"
                className="block h-auto w-full mix-blend-multiply"
              />
              <div className="absolute right-[3%] -bottom-[16%] z-10 w-[24%]">
                <Shot id={hero.shot} data-drift="12" data-enter="shot" />
              </div>
            </div>
          </div>
        </div>

        <div className={container}>
          <Section id="why" eyebrow={why.eyebrow} title={why.title}>
            <div className="mt-10 grid items-end gap-12 lg:grid-cols-[3fr_2fr] lg:gap-20">
              <div
                data-reveal="fade"
                className="max-w-[34em] space-y-6 text-lead text-ink-2"
              >
                {why.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p
                data-ink-words
                className="max-w-[16em] border-l-2 border-ink pl-6 font-display text-[clamp(30px,3vw,46px)] leading-[1.1] tracking-display text-ink italic"
              >
                <Words text={why.pull} />
              </p>
            </div>
          </Section>

          <Section
            id="features"
            eyebrow={features.eyebrow}
            title={features.title}
            quiet
          >
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {features.items.map((f) => (
                <li
                  key={f.title}
                  data-reveal="fade"
                  className="flex gap-4 card p-5 sm:block sm:p-6"
                >
                  <Art
                    src={
                      f.icon === "crest"
                        ? "/art/crest-96.webp"
                        : `/art/icons/${f.icon}.webp`
                    }
                    width={128}
                    height={128}
                    alt=""
                    className="size-12 shrink-0 sm:size-14"
                  />
                  <div>
                    <h3 className="text-h3 text-ink sm:mt-4">{f.title}</h3>
                    <p className="mt-2 text-body text-ink-2">{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Section>

          <Section
            id="inside"
            eyebrow={inside.eyebrow}
            title={inside.title}
            lead={inside.lead}
          >
            <PageBook
              label="App screens"
              prevLabel={inside.prev}
              nextLabel={inside.next}
              pages={inside.shots.map((id) => ({
                id,
                caption: screens[id].caption,
                note: screens[id].note,
                shot: <Shot id={id} />,
              }))}
            />
          </Section>

          <LibraryGrows />

          <Section
            id="how-it-works"
            eyebrow={howItWorks.eyebrow}
            title={howItWorks.title}
          >
            <ol className="ink-seq mt-14 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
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
                  <h3 className="mt-5 text-h3 text-ink">{s.title}</h3>
                  <p className="mt-2 text-body text-ink-2">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mx-auto mt-16 max-w-[40rem] card p-6 md:p-10">
              <InklingsPath
                label={howItWorks.diagramLabel}
                hint={howItWorks.hint}
                resetLabel={howItWorks.reset}
              />
            </div>
          </Section>

          <Section
            id="genres"
            eyebrow={genres.eyebrow}
            title={genres.title}
            lead={genres.lead}
          >
            <ul
              data-reveal="list"
              className="mt-14 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4"
            >
              {genres.list.map((g) => (
                <li
                  key={g.name}
                  data-genre={g.slug}
                  className={`flex min-h-16 items-center gap-2 rounded-tag border border-rule bg-card px-2 py-2 text-small leading-snug sm:gap-3 sm:px-3 sm:text-body ${g.ink}`}
                >
                  <Art
                    src={`/art/genres/${g.slug}.webp`}
                    width={128}
                    height={128}
                    alt=""
                    className="size-9 shrink-0 sm:size-11"
                  />
                  {g.name}
                </li>
              ))}
            </ul>
            <h3 className="mt-20 font-caps text-eyebrow text-ink-3">
              {genres.stagesLabel}
            </h3>
            <ol
              data-stages
              className="mt-6 grid gap-6 sm:grid-cols-5 sm:items-end"
            >
              {genres.stages.map((stage, i) => (
                <li
                  key={stage}
                  className="flex items-center gap-5 sm:flex-col sm:items-start sm:gap-4"
                >
                  <span className="flex w-24 shrink-0 justify-center sm:h-40 sm:w-full sm:items-end">
                    <Art
                      src={`/art/stages/stage-${i + 1}.webp`}
                      width={stageSizes[i][0]}
                      height={stageSizes[i][1]}
                      alt={`${genres.stagesAlt} ${i + 1}`}
                      data-stage
                      className="h-24 w-auto object-contain sm:h-full"
                    />
                  </span>
                  <span>
                    <span
                      data-stage-num
                      className="block font-display text-small text-sepia"
                    >
                      {["I", "II", "III", "IV", "V"][i]}
                    </span>
                    <span className="font-display text-[1.75rem] leading-tight text-ink">
                      {stage}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
            <StagesRise />
          </Section>
        </div>

        <CityScene />

        <div className={container}>
          <Section
            id="for"
            eyebrow={audience.eyebrow}
            title={audience.title}
            quiet
          >
            <ul className="mt-14 grid gap-5 md:grid-cols-3">
              {audience.groups.map((g, i) => (
                <li key={g.title} data-reveal="fade" className="card p-6">
                  <InkSplat
                    size={34}
                    rotate={i * 95}
                    reveal
                    className={g.ink}
                  />
                  <h3 className="mt-4 text-h3 text-ink">{g.title}</h3>
                  <p className="mt-2 text-body text-ink-2">{g.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section
            id="faq"
            eyebrow={faq.eyebrow}
            title={faq.title}
            center
            quiet
          >
            <div
              data-reveal="fade"
              className="mx-auto mt-12 max-w-[52rem] border-t border-rule"
            >
              {faq.items.map((item) => (
                <details key={item.q} className="group border-b border-rule">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-h3 text-ink [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <PlusIcon />
                  </summary>
                  <p className="faq-answer max-w-[38em] pb-7 text-body text-ink-2">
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
                className="card px-6 py-16 text-center md:px-16 md:py-20"
              >
                <Art
                  src="/art/crest-560.webp"
                  width={560}
                  height={556}
                  alt=""
                  className="mx-auto w-32 md:w-40"
                />
                <h2
                  id="closing-title"
                  className="mx-auto mt-6 max-w-[14em] text-h2 text-ink"
                >
                  {closing.title}
                </h2>
                <p className="mx-auto mt-5 max-w-[30em] text-lead text-ink-2">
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

// Intrinsic sizes of public/art/stages/stage-<n>.webp (the app's Horror building, stages I to V).
const stageSizes = [
  [201, 360],
  [263, 360],
  [303, 360],
  [360, 339],
  [360, 345],
] as const;

/** One span per word, so the hero intro (or ScrollStory, with scrub) can ink a line in word by word. */
function Words({ text }: { text: string }) {
  return text.split(" ").map((w, i, all) => (
    <span key={i}>
      <span data-word="" className="inline-block">
        {w}
      </span>
      {i < all.length - 1 && " "}
    </span>
  ));
}

/** An app screenshot in a thin ink frame with the phone's rounded corners. */
function Shot({
  id,
  eager = false,
  className = "",
  ...rest
}: {
  id: ScreenId;
  eager?: boolean;
  className?: string;
  /** Hero parallax (ScrollStory). */
  "data-drift"?: string;
  /** Entrance after the launch splash (globals.css). */
  "data-enter"?: string;
}) {
  return (
    <Art
      src={`/screens/${id}.webp`}
      width={540}
      height={1175}
      alt={screens[id].alt}
      loading={eager ? "eager" : undefined}
      fetchPriority={eager ? "high" : undefined}
      {...rest}
      className={`block h-auto w-full rounded-[1.75rem] border-[1.5px] border-ink bg-card ${className}`}
    />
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
      className="shrink-0 text-ink-2 transition-transform duration-(--dur-page) ease-ink group-open:rotate-45"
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
