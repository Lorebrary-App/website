import { InkButton } from "@/components/ink/InkButton";
import { site } from "@/content/site";
import { NavLink } from "./NavLink";
import { Wordmark } from "./Wordmark";

/**
 * Header on every page (docs/03). The bar is sticky: paper fill + hairline, no shadow or blur.
 * On phones the links sit in a second row under the bar that scrolls away, so the sticky part
 * stays one row. Navs marked data-spy get aria-current="location" from <ActiveSection>.
 */
export function SiteHeader({ active }: { active?: string }) {
  const links = site.headerNav.map((item) => (
    <NavLink key={item.href} href={item.href} active={item.href === active}>
      {item.label}
    </NavLink>
  ));
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-hairline bg-paper">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-8 px-6 md:h-[72px] md:px-12 lg:px-16">
          <Wordmark />
          <nav
            aria-label="Main"
            data-spy
            className="ml-auto hidden items-center gap-x-7 text-small md:flex"
          >
            {links}
          </nav>
          {/* Plain <a>: on Home a same-page hash fires hashchange, which focuses the email field. */}
          <InkButton
            href="/#waitlist"
            plain
            size="sm"
            className="ml-auto md:ml-0"
          >
            Join the waitlist
          </InkButton>
        </div>
      </header>
      <nav
        aria-label="Main"
        data-spy
        className="mx-auto flex max-w-[1200px] flex-wrap gap-x-6 px-6 text-small md:hidden"
      >
        {links}
      </nav>
    </>
  );
}
