# 07 — Assets

Lorebrary's own art, taken from the app (D-18, owner 2026-12-17: all app art and screenshots may be used; this
supersedes the no-AI-art rule of D-10). Source: app repo `Lorebrary/LorebraryMobile`,
`shared/src/commonMain/composeResources/drawable/` (transparent WebP). Plus owner-made AI art as a proof of concept
(D-24), only in `public/art/poc/` and listed in "AI, proof of concept" below. Agents never generate art.

## Art in `public/art/` (resized copies, WebP)

| File | App source | Use |
|---|---|---|
| `crest-96.webp`, `crest-560.webp` | `lb_icon.webp` (open-book crest) | Wordmark, hero, closing waitlist |
| `stages/stage-1…5.webp` | `bd_horror_1…5.webp` (Horror building, stages I–V) | Genres → five stages |
| `genres/<slug>.webp` (16) | one `t30_<genre>_*.webp` talent icon per genre | Genre tags |
| `icons/books, knowledge, building, inklings, choice, time, title.webp` | `gl_stat_books`, `kico`, `bd_horror_3`, `ink_splat_0`, `seal_kindle_on`, `gl_stat_time`, `t30_biography_memoir_cameo_portrait` | Feature cards |

| `library/level-1…10.webp` (960×639) | `gl_level_1…10.webp` (Grand Library, writing desk to great hall) | Library grows on scroll |
| `crest-240.webp` (240×238, ~20 KB) | `lb_icon.webp`, resized from `crest-560` | Launch splash (D-22), lazy; the head script preloads it only when the splash plays |
| `ink/drop.webp`, `ink/splat.webp`, `ink/speck-1…5.webp` | `ib_drop`, `ink_splat_4`, `ink_speck_3/20/36/41/57` | Launch splash (drop, pool, specks; drop and splat preloaded only when it plays), hero stain, eyebrow specks |

Resize with ImageMagick: icons 128px, stages max 360px, quality 80–85. Keep each file under 60 KB (the crest master 100 KB; library levels up to 110 KB, ~520 KB for all ten, lazy-loaded).

## AI, proof of concept (`public/art/poc/`, D-24)

Owner-made AI art (Gemini), allowed as a proof of concept only. Sources in `../ai-art-poc/` (read-only, not in this
repo); processed once with ImageMagick (`magick`), no new dependency. **To remove the whole set:** delete
`public/art/poc/`, `components/ink/CityScene.tsx` and its line in `app/page.tsx`, restore the hero's two phones
(`content/home.ts`), and put back the splash's vector flood and squash (D-22 history). Never the crest or the wordmark.

| File | Source | Processing | Size | Used in |
|---|---|---|---|---|
| `ink-bleed-1.webp` … `ink-bleed-4.webp` | `ink-bleed/ink-bleed-1…4.png` (1024², black on white; stage 4 from round 2) | gray, 2.2px blur, grain noise, soft level ramp (stippled feathered edge like the app splat); shape as alpha, filled with ink #24201c | 1024², 7 / 15 / 47 / 26 KB | Launch splash flood (four stages; stage 4 gives full cover) and the reveal hole (stage 2), as CSS masks; preloaded only when the splash plays |
| `ink-wash.webp` | `ink-wash/ink-wash.png` (1344×756, round 2) | each channel shifted so its mean lands on the ink token (source mean rgb(19,12,9) → 36,32,28), texture kept; tiles seamlessly | 1344×756, 22 KB | Launch splash flood and sheet fill (`--sp-ink-fill`), one image as tall as the screen's longer side at full cover; preloaded only when the splash plays |
| `ink-crown.webp` | `ink-drop/ink-drop-4.png` (the crown splash) | as the masks (1.2px blur), trimmed, 320px wide | 320×138, 4 KB | Launch splash impact; preloaded only when it plays |
| `world-from-a-book.webp`, `world-from-a-book-600.webp` | `hero/world-from-a-book.png` (1152×864) | white point 92% (removes the background pattern), cropped to the book (861×594), opaque; multiplied into the paper on the site | 861×594, 70 KB; 600×414, 36 KB (1× screens, srcset) | Hero art (eager, high priority), the app's World screen in front of it |
| `city-back.webp`, `city-mid.webp`, `city-front.webp` | `city-layers/city-back|mid|front.png` (1344×756) | white point 96.5% (removes the background pattern), same canvas so they stay aligned. Back: opaque, multiplied into the paper. Mid and front (occluding): the white connected to the image edges is transparent (silhouette found after closing line gaps: 3px dilate, fill from the border, 2px erode, 0.7px feather); inside it, paper #ece3cf with the lines multiplied on, so each hides the layer behind it | 1344×756, 17 / 80 / 51 KB | City band at the end of Genres (`CityScene`, lazy, decorative), from 768px |
| `city-back-m.webp`, `city-mid-m.webp`, `city-front-m.webp` | `city-layers-mobile/city-back|mid|front-m.png` (756×1344, round 2) | as the desktop set (back opaque and multiplied; mid and front occluding) | 756×1344, 30 / 81 / 48 KB | The same band under 768px (`<picture>` source), phone parallax |

Not used: `ink-drop-1…3` (the app's own drop stays), `_rejected/`. Round 2 (2026-12-18) is in: `ink-bleed-4` →
`.sp-bleed-4`, the portrait layers → `mobile` in `CityScene`, `ink-wash` → `--sp-ink-fill`. Sharpness: the city layers show up to ~1140 CSS px, so on 2× screens they are
enlarged ~1.7× and read slightly soft; a ~2300px source would be crisp.

## App screenshots in `public/screens/`

`welcome, world, building, inklings, grand-library, reader.webp`, 540×1175, captured from the iOS simulator
(iPhone 17 Pro) on 2026-12-17 and converted with `cwebp -q 80 -resize 540 0`. Rules for new captures:
- Show only public-domain book text and covers (the reader shot is an 1894 novel).
- No third-party brand names or logos on screen (AGENTS.md rule 7): skip screens where an imported cover shows a store logo.
- No demo or debug UI (the Profile screen's "Demo tools" row).
- Write alt text and a caption in `content/home.ts → screens`.

## Fonts

IM Fell English, IM Fell English SC, EB Garamond and Caveat (the app's fonts), SIL OFL, via `next/font/google`. Licences:
app repo `fonts-licenses/`. No other fonts.

## Ink splat (SVG)

The canvas splat path lives in `components/ink/splat.ts` (viewBox `0 0 100 100`), used by `InkSplat` and `InklingsPath`.
