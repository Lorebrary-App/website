import type { ReactNode } from "react";
import { site } from "@/content/site";
import { NavLink } from "./NavLink";
import { Wordmark } from "./Wordmark";

/**
 * Home's own one-screen frame (pages/home.md): 14px hairline paper frame, top row
 * (wordmark + eyebrow), middle (children, the <main>), bottom row (© + links).
 * Grid rows auto/1fr/auto at 100svh; no scrolling from 768px up.
 */
export function HomeChrome({ children }: { children: ReactNode }) {
  return (
    <div className="relative grid min-h-svh grid-rows-[auto_1fr_auto] md:h-svh md:min-h-[620px] md:overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[14px] border border-hairline"
      />
      <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 px-6 pt-5 md:px-12 lg:px-16">
        <Wordmark />
        <p className="text-eyebrow text-graphite-600 uppercase">
          A reading app for iPhone · In development
        </p>
      </header>
      {children}
      <footer className="flex flex-wrap items-center justify-between gap-x-8 px-6 pb-5 text-small text-graphite-600 md:px-12 lg:px-16">
        <p>
          © {site.copyrightYear} {site.name}
        </p>
        <nav aria-label="Footer" className="flex gap-x-7">
          {site.nav.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </footer>
    </div>
  );
}
