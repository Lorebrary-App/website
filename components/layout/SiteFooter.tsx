import { site } from "@/content/site";
import { NavLink } from "./NavLink";

/** Contact, Legal and 404 footer (docs/03). */
export function SiteFooter() {
  return (
    <footer className="mx-auto mt-24 max-w-[1200px] px-6 text-small text-graphite-600 md:px-12 lg:px-16">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-2 border-t border-hairline py-8">
        <p>
          © {site.copyrightYear} {site.name} · {site.footerLine}
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7">
          <NavLink href="/">Home</NavLink>
          {site.nav.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
