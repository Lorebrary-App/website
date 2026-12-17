import {
  Caveat,
  EB_Garamond,
  IM_Fell_English,
  IM_Fell_English_SC,
} from "next/font/google";
import type { Metadata } from "next";
import { InkReveal } from "@/components/ink/InkReveal";
import { site } from "@/content/site";
import "./globals.css";

// The app's typefaces (LorebraryMobile Theme.kt LbFonts), all SIL OFL: IM Fell English for
// display, its SC cut for eyebrows, EB Garamond (variable) for body, Caveat for hand notes.
const fell = IM_Fell_English({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fell",
});

const fellSc = IM_Fell_English_SC({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fell-sc",
});

const garamond = EB_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-garamond",
});

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
});

export const metadata: Metadata = { metadataBase: new URL(site.url) };

// Cloudflare Web Analytics: cookieless, the only third-party script (legal page, AGENTS.md rule 11).
// Set CF_BEACON_TOKEN in the Pages build environment; without it no beacon is rendered.
const beaconToken = process.env.CF_BEACON_TOKEN;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fell.variable} ${fellSc.variable} ${garamond.variable} ${caveat.variable}`}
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
