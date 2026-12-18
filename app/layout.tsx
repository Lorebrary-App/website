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

// The launch splash (D-22, components/motion/Splash.tsx): first Home load of the session only, never
// on a #hash or another page; no sessionStorage (private mode) means no splash. Before paint it sets
// html[data-splash]="play" (CSS plays the timeline and locks scroll) and preloads its art (the
// flood's mask images, marked *, in CORS mode as CSS fetches masks). It
// follows the CSS by its events: sp-sheet start = "reveal" (the site enters), its end or the calm
// version's end = "done". The Skip button and Esc skip it ("skip": a 220ms fade); scrolling does
// not. The site is inert while it plays, set once React has hydrated (InkReveal fires lb-hydrated):
// inert added before hydration is an attribute React did not render, a hydration mismatch. Until
// then the paper covers the site and Skip is the first Tab stop. A 6s failsafe ends it whatever happens.
// On every page it first holds any form submit made before React has hydrated (a tap on a slow
// phone): the browser default would reload the page with the email in the URL and send nothing.
// The held submit is sent through React's handler as soon as it hydrates.
const introScript = `(function(){var d=document.documentElement;d.dataset.js='';
var h=0,q=null;addEventListener('lb-hydrated',function(){h=1;var f=q;q=null;if(f)f.requestSubmit()});
addEventListener('submit',function(e){if(!h){e.preventDefault();q=e.target}},true);
if(location.pathname!=='/'||location.hash)return;var s=0;
try{s=!sessionStorage.getItem('lb-splash');sessionStorage.setItem('lb-splash','1')}catch(e){}if(!s)return;
var on=function(v){return d.dataset.splash===v},st=function(v){d.dataset.splash=v},
site=function(f){var c=document.body?document.body.children:[];for(var i=0;i<c.length;i++)if(!c[i].classList.contains('splash'))c[i].inert=f},
end=function(){if(on('done'))return;st('done');site(false);var a=document.activeElement;if(a&&a.closest&&a.closest('.splash'))a.blur()},
skip=function(){if(on('play')||on('reveal')){st('skip');site(false);setTimeout(end,220)}};
st('play');(matchMedia('(prefers-reduced-motion: reduce)').matches?['crest-240']:['ink/drop','poc/ink-crown','ink/splat','crest-240','poc/ink-bleed-1*','poc/ink-bleed-2*','poc/ink-bleed-3*','poc/ink-bleed-4*','poc/ink-wash']).forEach(function(n){
var l=document.createElement('link'),m=n.slice(-1)==='*';l.rel='preload';l.as='image';if(m)l.crossOrigin='anonymous';l.href='/art/'+n.replace('*','')+'.webp';document.head.appendChild(l)});
addEventListener('lb-hydrated',function(){if(on('play'))site(true)});
addEventListener('keydown',function(e){if(e.key==='Escape')skip()},true);
addEventListener('click',function(e){var t=e.target;if(t&&t.closest&&t.closest('.sp-skip'))skip()},true);
addEventListener('animationstart',function(e){if(e.animationName==='sp-sheet'&&on('play')){st('reveal');site(false)}});
addEventListener('animationend',function(e){if(e.animationName==='sp-sheet'||e.animationName==='sp-calm')end()});
setTimeout(end,6000)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fell.variable} ${fellSc.variable} ${garamond.variable} ${caveat.variable}`}
      suppressHydrationWarning // data-js is set by the inline script below before React loads
    >
      <head>
        {/* Before paint: lets CSS hide not-yet-revealed marks (without JS nothing is hidden) and
            starts the once-per-session launch splash on Home (see introScript). */}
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
