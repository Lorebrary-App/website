import { Art } from "@/components/ink/Art";
import { wordmarkBox, wordmarkGlyphs } from "./wordmark";

// Ink thrown off by the landing drop; landing points and arcs are in app/globals.css.
const specks = [
  { src: "speck-2", w: 46, h: 48 },
  { src: "speck-1", w: 48, h: 27 },
  { src: "speck-5", w: 48, h: 43 },
  { src: "speck-3", w: 40, h: 40 },
];
const pool = ["sp-ink sp-ink-1", "sp-ink sp-ink-2", "sp-ink sp-ink-3"];

/**
 * Home launch splash (docs/01 §8, D-22). On full-screen paper an ink drop swells, falls, lands and
 * bursts into a crown and pools; the pool draws in as the crest rises from it; "Lorebrary" writes
 * itself; then ink soaks across the screen and a blot-shaped hole opens to uncover the site, which enters on its own (globals.css,
 * [data-splash="reveal"]). Markup only: the head script (app/layout.tsx) sets html[data-splash] once
 * per session and follows the CSS timeline; without that flag (no JS, later loads, other pages,
 * a #hash) it is display:none. The site's HTML renders underneath throughout. The art is lazy so it
 * is only fetched when the splash shows (the head script preloads the first pieces).
 */
export function Splash() {
  return (
    <div className="splash">
      <div className="sp-paper">
        <div className="sp-stage" aria-hidden="true">
          <div className="sp-mark">
            <div className="sp-pool">
              <Art
                src="/art/ink/splat.webp"
                width={320}
                height={320}
                alt=""
                className="sp-stamp"
              />
              {pool.map((c) => (
                <Art
                  key={c}
                  src="/art/ink/splat.webp"
                  width={320}
                  height={320}
                  alt=""
                  className={c}
                />
              ))}
            </div>
            <Art
              src="/art/crest-240.webp"
              width={240}
              height={238}
              alt=""
              className="sp-crest"
            />
            {specks.map((s, i) => (
              <Art
                key={s.src}
                src={`/art/ink/${s.src}.webp`}
                width={s.w}
                height={s.h}
                alt=""
                className={`sp-speck sp-speck-${i + 1}`}
              />
            ))}
            <Art
              src="/art/ink/speck-4.webp"
              width={40}
              height={40}
              alt=""
              className="sp-hop"
            />
            <Art
              src="/art/poc/ink-crown.webp"
              width={320}
              height={138}
              alt=""
              className="sp-crown"
            />
            <Art
              src="/art/ink/drop.webp"
              width={66}
              height={96}
              alt=""
              className="sp-drop"
            />
          </div>
          <div className="sp-word">
            <svg
              viewBox={`-2 -2 ${wordmarkBox.w + 4} ${wordmarkBox.h + 4}`}
              className="w-full"
            >
              {wordmarkGlyphs.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  pathLength={1}
                  className={i < 4 ? "text-ink" : "text-ink-3"}
                />
              ))}
            </svg>
            <span className="sp-nib" />
          </div>
        </div>
        <button
          type="button"
          className="sp-skip inline-flex min-h-11 min-w-11 items-center justify-center px-3 text-small link text-ink-2"
        >
          Skip intro
        </button>
      </div>
      {/* The flood: four stages of one ink blot soaking outward (owner's AI proof-of-concept masks,
          D-24), then the ink sheet whose blot-shaped hole uncovers the site. */}
      <div aria-hidden="true" className="sp-flood">
        <div className="sp-bleed sp-bleed-1" />
        <div className="sp-bleed sp-bleed-2" />
        <div className="sp-bleed sp-bleed-3" />
        <div className="sp-bleed sp-bleed-4" />
        <div className="sp-sheet" />
      </div>
    </div>
  );
}
