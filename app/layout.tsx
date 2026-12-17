import {
  Caveat,
  EB_Garamond,
  IM_Fell_English,
  IM_Fell_English_SC,
} from "next/font/google";
import type { Metadata } from "next";
import { InkReveal } from "@/components/ink/InkReveal";
import { InkHover } from "@/components/motion/InkHover";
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

const introScript = `(function(){var d=document.documentElement;d.dataset.js='';
if(location.pathname==='/'&&!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
d.dataset.intro='pending';setTimeout(function(){d.dataset.intro='done'},3000)}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fell.variable} ${fellSc.variable} ${garamond.variable} ${caveat.variable}`}
      suppressHydrationWarning // data-js is set by the inline script below before React loads
    >
      <head>
        {/* Before paint: lets CSS hide not-yet-revealed marks (without JS nothing is hidden), and
            holds the Home hero for its ink-drop intro (HeroIntro). Never on a #hash, never under
            reduced motion; a 3s failsafe shows the hero even if the intro never runs. */}
        <script
          dangerouslySetInnerHTML={{
            __html: introScript,
          }}
        />
      </head>
      <body>
        {children}
        <InkReveal />
        <InkHover />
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
