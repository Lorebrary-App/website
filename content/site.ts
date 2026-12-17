export const site = {
  name: "Lorebrary",
  url: "https://www.lorebrary.app",
  copyrightYear: 2026,
  footerLine: "Reading is the game.",
  /** Shown only on /legal. Will move to a Lorebrary address (D-02). */
  operatorEmail: "john.sarkanjac@gmail.com",
  nav: [
    { href: "/contact", label: "Contact" },
    { href: "/legal", label: "Legal & privacy" },
  ],
} as const;
