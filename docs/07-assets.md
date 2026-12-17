# 07 — Assets

Only Lorebrary's own art, taken from the app (D-18, owner 2026-12-17: all app art and screenshots may be used; this
supersedes the no-AI-art rule of D-10). Source: app repo `Lorebrary/LorebraryMobile`,
`shared/src/commonMain/composeResources/drawable/` (transparent WebP). Never generate new art for the site.

## Art in `public/art/` (resized copies, WebP)

| File | App source | Use |
|---|---|---|
| `crest-96.webp`, `crest-560.webp` | `lb_icon.webp` (open-book crest) | Wordmark, hero, closing waitlist |
| `stages/stage-1…5.webp` | `bd_horror_1…5.webp` (Horror building, stages I–V) | Genres → five stages |
| `genres/<slug>.webp` (16) | one `t30_<genre>_*.webp` talent icon per genre | Genre tags |
| `icons/books, knowledge, building, inklings, choice, time, title.webp` | `gl_stat_books`, `kico`, `bd_horror_3`, `ink_splat_0`, `seal_kindle_on`, `gl_stat_time`, `t30_biography_memoir_cameo_portrait` | Feature cards |

| `library/level-1…10.webp` (960×639) | `gl_level_1…10.webp` (Grand Library, writing desk to great hall) | Library grows on scroll |
| `ink/drop.webp`, `ink/splat.webp`, `ink/speck-1…5.webp` | `ib_drop`, `ink_splat_4`, `ink_speck_3/20/36/41/57` | Hero intro, eyebrow specks |

Resize with ImageMagick: icons 128px, stages max 360px, quality 80–85. Keep each file under 60 KB (the crest master 100 KB; library levels up to 110 KB, ~520 KB for all ten, lazy-loaded).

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
