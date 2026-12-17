export const site = {
  name: "Lorebrary",
  url: "https://www.lorebrary.app",
  copyrightYear: 2026,
  footerLine: "Reading is the game.",
  /** Shown only on /legal. Will move to a Lorebrary address (D-02). */
  operatorEmail: "john.sarkanjac@gmail.com",
  /**
   * Where the forms POST JSON once a form service is chosen (D-16). Build-time env vars;
   * empty = not wired yet, the forms then say they open soon and send nothing.
   */
  endpoints: {
    waitlist: process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT ?? "",
    contact: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "",
  },
  nav: [
    { href: "/contact", label: "Contact" },
    { href: "/legal", label: "Legal & privacy" },
  ],
} as const;
