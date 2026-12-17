import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { ArtPlaceholder } from "@/components/ink/ArtPlaceholder";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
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
      <main
        id="main"
        className="grid min-h-0 content-center gap-x-12 gap-y-12 px-6 py-10 md:grid-cols-[2fr_3fr] md:items-center md:px-12 md:py-6 lg:gap-x-16 lg:px-16"
      >
        <div className="max-w-[34rem]">
          <h1 className="font-display text-[clamp(46px,min(6vw,10.5vh),120px)] leading-[0.96] tracking-[-0.045em] text-graphite-900">
            Every word
            <br />
            you read
            <br />
            <em className="text-graphite-700">builds a world.</em>
          </h1>
          <p className="mt-6 max-w-[20em] text-[clamp(18px,1.3vw,22px)] leading-[1.5] text-graphite-700">
            Lorebrary turns your reading into a hand-drawn library-city. Every
            genre grows its own building, and every book you finish leaves its
            mark.
          </p>
          <div className="mt-8">
            <WaitlistForm />
          </div>
        </div>
        <figure className="flex min-h-0 flex-col md:h-full md:py-2">
          <div className="aspect-[3/2] w-full md:aspect-auto md:min-h-0 md:flex-1">
            <ArtPlaceholder />
          </div>
          <figcaption className="mt-3 text-center text-[14px] text-graphite-600 italic">
            Every library-city begins with a single book.
          </figcaption>
        </figure>
      </main>
      <SiteFooter />
    </>
  );
}
