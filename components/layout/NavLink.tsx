import Link from "next/link";
import type { ReactNode } from "react";

/** Text link with the site underline; active page gets the 2px ink underline and aria-current. */
export function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className="inline-flex min-h-11 min-w-11 items-center justify-center link"
    >
      {children}
    </Link>
  );
}
