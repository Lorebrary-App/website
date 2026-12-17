import { Cormorant_Garamond, Crimson_Pro } from "next/font/google";
import type { Metadata } from "next";
import { InkReveal } from "@/components/ink/InkReveal";
import { site } from "@/content/site";
import "./globals.css";

// Both are variable Google fonts: 3 woff2 files in total (Cormorant normal + italic, Crimson normal).
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const crimson = Crimson_Pro({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-crimson",
});

export const metadata: Metadata = { metadataBase: new URL(site.url) };

// Cloudflare Web Analytics: cookieless, the only third-party script (legal page, AGENTS.md rule 11).
// Set CF_BEACON_TOKEN in the Pages build environment; without it no beacon is rendered.
const beaconToken = process.env.CF_BEACON_TOKEN;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${crimson.variable}`}
      suppressHydrationWarning // data-js is set by the inline script below before React loads
    >
      <head>
        {/* Before paint: lets CSS hide not-yet-revealed marks. Without JS nothing is hidden. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.dataset.js=''",
          }}
        />
      </head>
      <body>
        {children}
        <InkReveal />
        {beaconToken && (
          <script
            type="module"
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: beaconToken })}
          />
        )}
      </body>
    </html>
  );
}
