// Temporary component sheet for Phase 2 review. Replaced by Home in task 3.1.
import { ContactForm } from "@/components/forms/ContactForm";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { ArtPlaceholder } from "@/components/ink/ArtPlaceholder";
import { InkButton } from "@/components/ink/InkButton";
import { InkSplat } from "@/components/ink/InkSplat";
import { Prose } from "@/components/layout/Prose";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { legalMarkdown } from "@/content/legal";
import { parseMarkdown } from "@/lib/markdown";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Lorebrary — Every word you read builds a world",
  description:
    "A reading app for iPhone, in development. Your reading grows a hand-drawn library-city. Join the waitlist.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <SkipLink />
      <SiteHeader active="/contact" />
      <main
        id="main"
        className="mx-auto max-w-[1200px] px-6 py-16 md:px-12 lg:px-16"
      >
        <h1 className="text-h1">Components</h1>
        <div className="mt-10 flex flex-wrap items-center gap-8">
          <InkSplat size={24} />
          <InkSplat size={40} />
          <InkSplat size={96} className="text-ink-horror" />
          <InkButton>Ink button md</InkButton>
          <InkButton size="sm">Ink button sm</InkButton>
          <InkButton disabled>Disabled</InkButton>
        </div>
        <div className="mt-16 grid gap-16 md:grid-cols-2">
          <WaitlistForm />
          <ContactForm />
        </div>
        <div className="mt-10 aspect-[3/2] max-w-xl">
          <ArtPlaceholder />
        </div>
        <div className="mt-16 max-w-[760px]">
          <Prose blocks={parseMarkdown(legalMarkdown()).slice(0, 8)} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
