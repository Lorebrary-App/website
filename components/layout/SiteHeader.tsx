import { site } from "@/content/site";
import { InkButton } from "@/components/ink/InkButton";
import { NavLink } from "./NavLink";
import { Wordmark } from "./Wordmark";

/** Header on every page (docs/03). Not sticky, no menu button: links wrap under the wordmark on phones. */
export function SiteHeader({ active }: { active?: string }) {
  return (
    <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-10 gap-y-3 px-6 pt-6 md:px-12 md:pt-8 lg:px-16">
      <Wordmark />
      <nav
        aria-label="Main"
        className="flex flex-wrap items-center gap-x-7 gap-y-2 text-small"
      >
        {site.headerNav.map((item) => (
          <NavLink
            key={item.href}
            href={item.href}
            active={item.href === active}
          >
            {item.label}
          </NavLink>
        ))}
        <InkButton href="/#waitlist" size="sm">
          Join the waitlist
        </InkButton>
      </nav>
    </header>
  );
}
