export const site = {
  name: "Lorebrary",
  url: "https://www.lorebrary.app",
  copyrightYear: 2026,
  footerLine: "Reading is the game.",
  /** Shown only on /legal. Will move to a Lorebrary address (D-02). */
  operatorEmail: "john.sarkanjac@gmail.com",
  /** The forms POST JSON to these Cloudflare Pages Functions (functions/api, Brevo). */
  endpoints: { waitlist: "/api/waitlist", contact: "/api/contact" },
  /** Header: Home's sections plus Contact (docs/03). */
  headerNav: [
    { href: "/#how-it-works", label: "How it works" },
    { href: "/#genres", label: "Genres" },
    { href: "/#faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ],
  /** Footer and 404 links. */
  pages: [
    { href: "/", label: "Home" },
    { href: "/contact", label: "Contact" },
    { href: "/legal", label: "Legal & privacy" },
  ],
} as const;
