import Link from "next/link";
import { InkSplat } from "@/components/ink/InkSplat";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Page not found — Lorebrary",
  description: "This page was never written.",
}); // Next.js adds <meta name="robots" content="noindex"> to the 404 itself.

const links = [{ href: "/", label: "Home" }, ...site.nav];

export default function NotFound() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main
        id="main"
        className="mx-auto max-w-[1200px] px-6 pt-20 md:px-12 md:pt-32 lg:px-16"
      >
        <InkSplat size={64} />
        <h1 className="mt-8 max-w-[14em] text-h1 text-graphite-900">
          This page was never written.
        </h1>
        <p className="mt-6 text-lead text-graphite-700">
          Maybe it’s still an idea. Try one of these instead:
        </p>
        <ul className="mt-6">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-flex min-h-11 items-center text-lead link"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
