# APPLE_STYLE.md — apple.com styling & motion audit

Fetched 2026-12-27 with a Safari UA: homepage HTML (`/`, 259 KB) plus its six stylesheets —
`globalheader.css` (170 KB), `ac-globalfooter.built.css`, `ac-localnav.built.css`,
`main.built.css`, `homepage.built.css`, `home-gallery.built.css`. Every value below is verbatim
from those files (minified, single-line) unless marked *derived*. This file supersedes `DESIGN.md`
where they conflict; deltas are listed in §8.

## 1. Fonts

- Apple ships **SF Pro v3 as a webfont**: `/wss/fonts?families=SF+Pro,v3|SF+Pro+Icons,v3`.
- Stacks (verbatim): Display `SF Pro Display,SF Pro Icons,Helvetica Neue,Helvetica,Arial,sans-serif`;
  Text `SF Pro Text,SF Pro Icons,Helvetica Neue,Helvetica,Arial,sans-serif`; locale variants prepend
  `SF Pro SC/TC/JP/KR/TH/HK/AR…` ahead of the latin faces.
- The ICT estate keeps a **local** stack with the same leading family names
  (`"SF Pro Display"/"SF Pro Text",system-ui,…`). Rationale: hot-linking Apple's licensed webfont CDN
  from a third-party site is a licensing risk and a network cost; on Apple devices the local stack
  resolves to the real SF Pro anyway. Non-Apple devices get system-ui instead of Helvetica Neue.

## 2. Typography scale (verbatim)

| role | size / line-height / weight / tracking | breakpoints |
|---|---|---|
| body | 17px / 1.4705882353 / 400 / −.022em | all |
| body-reduced | 14px / 1.4285914286 / 400 / −.016em | — |
| tile-headline (hero h1) | 56px / 1.0714285714 / 600 / −.005em | ≤1068px: 48px / 1.0834933333 / −.002em |
| headline (section h2) | 48px / 1.0834933333 / 600 / −.002em | ≤1068px: 40px / 1.1 / 0em; ≤734px: 32px / 1.125 / **+.002em** |
| callout | 28px / 1.1428571429 / 600 / **+.007em** | ≤1068px: 28px |
| button | 14px / 1.2857742857 / 400 / −.016em | hero button: 17px / 1.1764805882 / −.022em |
| nav link | 12px / 1 / 400 / −.01em | mobile menu link: 28px; logo link 17–19px |
| footer | 12 / 14 / 19 / 21px | — |

Note the two places Apple goes **positive** on tracking (32px headline +.002em, 28px callout +.007em);
negative tracking is not universal on apple.com.

## 3. Colour & surfaces

- Links `#0066cc`; ink `#1d1d1f`; secondary `#333336` (light nav) / `#E8E8ED`.
- Buttons — fill blue: base `rgb(0,113,227)` `#0071e3`, hover `#0076DF`, active `#006EDB`.
  Dark fill: `#1d1d1f` → hover `#272729` → active `#18181A`. Light fill: `#f5f5f7` → hover `#EDEDF2`.
  Hover is a **colour step**, never a transform: `.button:hover{background:var(--sk-button-background-hover…);color:…}`.
- Focus ring: `outline:2px solid #0071e3`, `outline-offset:1px` (buttons: 3px).
- Nav surface: dark `rgba(22,22,23,.8)` / `.88`; light `rgba(250,250,252,.8)` / `.92`;
  scrims `rgba(232,232,237,.4)`, `rgba(0,0,0,.4)`; hover fill `rgba(255,255,255,.08)`.
- Nav links `rgba(255,255,255,.8)` → hover/focus `#FFFFFF` (light nav: `rgba(0,0,0,.8)` → `#000`).
- **Shadows: exactly one on the whole homepage** — `box-shadow:3px 5px 30px rgba(0,0,0,.22)`,
  on the floating flyout/menu panel. Cards and surfaces are shadow-free.
- Backdrop filters: `saturate(180%) blur(20px)` (nav), `blur(20px)`, plus tokenised
  `--globalnav-backdrop-filter` / dotnav-scrim variants that fall back to `none`.

## 4. Global nav mechanics

- Height `44px` (48px under text-zoom); local sub-nav 52px (48px variant).
- Background `var(--globalnav-background)` + `backdrop-filter:saturate(180%) blur(20px)`.
- Link choreography: at rest `transition:opacity .24s cubic-bezier(.4,0,.6,1) 80ms,
  visibility .24s step-start 80ms`; when a flyout opens the top-level links fade out with
  `opacity .24s cubic-bezier(.4,0,.6,1), visibility .24s step-end`.
- Flyout panel: `max-height 320ms cubic-bezier(0.4,0,0.6,1)` with a `240ms` delay on the closing
  variant and `visibility 0s linear 1s/0s` guards; carries the single page shadow.
- Chevron hover micro-interaction: `@keyframes globalnav-chevron-slide-in-hover
  {0%{opacity:0;transform:translate(-4px)} to{opacity:1;transform:translate(0)}}`,
  triggered with `transform .3s cubic-bezier(.25,.1,.3,1)`.
- Search field: slide/fade keyframes (`globalnav-search-slide-top-to-bottom`,
  `…-fade-and-slide`) moving `translateY(±shift)` with opacity.

## 5. Motion tokens

| easing | occurrences | where |
|---|---|---|
| `cubic-bezier(.4,0,.6,1)` | 122 | the standard curve: colour, opacity, max-height, flyout |
| `cubic-bezier(.25,.1,.3,1)` | 13 | `transform .3s`, `padding .3s` |
| `cubic-bezier(0.28, 0.11, 0.32, 1)` | 8 | `background .24s`, `color .24s`, `bottom .24s` |
| `cubic-bezier(1,.1,0,.3)` | 1 | one-off |

Durations in use: `100ms linear` (press feedback), `240ms` (colour/background, tray link fade),
`300ms` (transform/padding), `320ms` (max-height, opacity + backdrop-filter), `400ms ease` (opacity).
Exact transition strings observed include:

```
color .32s cubic-bezier(.4,0,.6,1)
color .24s cubic-bezier(0.28, 0.11, 0.32, 1)
background .24s cubic-bezier(0.28, 0.11, 0.32, 1)
transform .3s cubic-bezier(.25,.1,.3,1)
max-height 320ms cubic-bezier(0.4, 0, 0.6, 1) 240ms, visibility 0s linear 1s
opacity 320ms cubic-bezier(0.4, 0, 0.6, 1), backdrop-filter 320ms cubic-bezier(0.4, 0, 0.6, 1)
color 20ms cubic-bezier(.4,0,.6,1), background-color 20ms …, fill 20ms …
```

`scale()` appears only as `.8/0/1` (dot-nav dots, search icon) — **buttons never scale on press**.
The homepage CSS contains **no scroll-triggered reveals** (no opacity/transform transitions on page
content, no IntersectionObserver reveal classes) and **no `prefers-reduced-motion` block**;
motion lives in the nav, flyouts, carousel and hover states.

## 6. Keyframes (verbatim names)

`globalnav-fade-in` (opacity 0→1), `globalnav-chevron-slide-in-hover`, `globalnav-chevron-hover-off`,
`globalnav-search-slide-top-to-bottom` / `-bottom-to-top`, `globalnav-search-input-intro` / `-outro`,
`globalnav-search-fade-and-slide(-to-close)`, `globalnav-search-fade`, `globalnav-scrim-height-change`,
`globalnav-flyout-slide-forward-previous` / `-next`, `…-back-previous` / `-next`,
`dotnav-timed-dot-shrink` / `-expand`, `dotnav-timed-animation`, `segment-out`,
`progress-indicator-animating`.

## 7. Applied to the ICT estate

| surface | before (DESIGN.md-era estate) | now (apple.com-precise) |
|---|---|---|
| nav background | solid `#000` | `rgba(22,22,23,.8)` + `saturate(180%) blur(20px)` |
| nav link hover | white (kept) | white, plus `color .32s var(--ease-std)` transition |
| pill / primary button | `#0066cc` base, `#0071e3` hover, `scale(.95)` press | `#0071e3` → hover `#0076df` → active `#006edb`; radius `980px`; 17px/1.1764805882/−.022em; padding 12px 22px; min-width 70px; no scale |
| filter chips / fbtn | `transform .12s` + `scale(.95)` press | `background-color .24s var(--ease-emph)` + border-color step; no scale |
| focus ring | 2px, offset 2px everywhere | 2px `#0071e3`, offset 1px (3px on buttons) |
| mobile tray | `display:none/flex` snap | opacity `.32s var(--ease-std)` + `visibility` step guard, links fade `.24s` at `80ms` (Apple flyout choreography), panel shadow `3px 5px 30px rgba(0,0,0,.22)` |
| details caret | `transform .15s` rotate | `transform .3s var(--ease-soft)` rotate + `chevron-in` slide-in keyframe on hover (closed state only) |
| headline ladder | 56 / 34 / 28 | 56 / 48 / 40 / 32 with Apple's exact line-heights and per-breakpoint tracking (incl. +.002em @32, +.007em on 28px callout) |
| body line-height | 1.5 | 1.4705882353 |
| reduced motion | transitions off | transitions **and animations** off |
| sql.html | its own inline system | same nav/tray/button/chip/focus/motion tokens mirrored in its `:root` |

## 8. Deltas vs DESIGN.md

1. **Nav is translucent + blurred**, not solid black (`rgba(22,22,23,.8)` + `saturate(180%) blur(20px)`).
2. **Press = colour step**, not `transform:scale(.95)` — apple.com buttons never scale.
3. **One soft shadow is allowed** — the floating mobile tray panel gets Apple's single
   `3px 5px 30px rgba(0,0,0,.22)`; all other surfaces stay shadow-free (confirmed by evidence).
4. **Headline ladder 56/48/40/32** replaces 56/34/28, including Apple's two positive-tracking
   exceptions (32px +.002em, 28px callout +.007em) — "negative tracking everywhere" is not true of apple.com.
5. Motion durations/easings are Apple's (`240/300/320ms`, the four cubic-beziers above), not generic `.2s ease`.

Kept from DESIGN.md (still true on apple.com): single accent `#0066cc` for links, on-dark `#2997ff`,
hairline cards, no gradients, weight ladder 300/400/600/700, body 17px/−.022em, full-bleed band rhythm.

## 9. Deliberately not adopted

- **SF Pro webfont** from `/wss/fonts` — licensing + perf; local stack is identical on Apple devices (§1).
- **Carousel dot-nav / search-field keyframes** — the estate has no carousel or search.
- **Scroll-triggered reveals** — apple.com's homepage has none; inventing them would be *less* faithful.
- Apple's `prefers-reduced-motion` absence is not copied; the estate keeps its own guard (now covering animations too).

## 10. Layout patterns: what the pattern is for → how apple.com incorporates it → how we applied it

Evidence: live-computed styles on apple.com/ipad/ at 1440 (MarcomSection bands, chapter-nav grid, footer),
plus the built CSS tokens in §3/§5. Each entry states the pattern's job, Apple's observed numbers, and our
application — including deliberate divergences, because a pattern copied without its purpose is decoration.

1. **Full-bleed tonal bands** — job: split a long page into scannable tiles; tone does the separating,
   not borders. Apple: section padding 120–144px vertical, bands alternating `#f5f5f7` / `#fafafc` / white.
   Applied: one CSS scale — `.band{padding:96px 0}` (56px ≤734) and `.hero{padding:72px 0 64px}` (48/40),
   replacing inline `style="padding:…"` scattered over 10 pages at 0/40/44/48px, which is why rhythm differed
   per page. Divergence: 96 not 120–144 — our pages stack 6–9 bands vs Apple's 2–4 marketing sections;
   at 144 the estate would be unscrollable. Consistent rhythm matters more than the marketing number.
2. **Section headline: left, 48px/52, −.144px tracking** — job: anchor each band with an editorial voice.
   Apple: `text-align:start` at 48px (measured), never centered inside a band. Applied: `.sec-head` left
   aligned, ladder already verbatim (§2). No change needed — confirmed against live DOM.
3. **Centered tile names on product grids** — job: a lineup grid reads as a catalogue of single-line names.
   Apple: 28px/32, +.196px, centered (measured on iPad Pro/Air/iPad/mini tiles). Divergence: our `.card`
   headings stay left — Apple centers only short product names; centering multi-line prose hurts scanning.
4. **Tone separation, hairlines for internal structure** — job: containers separate by background tone;
   1px hairlines belong *inside* a surface (table rows, footer fine-print, schema fields). Apple: borderless
   tiles on gray bands; hairlines in tables/footer. Applied: kept — `.card` hairline on white bands matches
   Apple's bordered-container practice (compare tiles, schema cards); table rows and `.footer__fine` keep
   hairlines; footer band has no border, matching Apple's `#f5f5f7` footer.
5. **Footer as a dense footnote block** — job: secondary navigation at a size that never competes with
   content. Apple: 12px links and 12px column heads on `#f5f5f7`, no top border (measured). Applied:
   estate `footer.site` links 17px/2.41 → 12px/1.33 with 10px row gaps, heads 14→12, intro 14→12; sql.html
   mirrors. Five-column grid kept (Apple's desktop footer is also ~5 columns).
6. **Dense matrices scroll, never compress** — job: keep natural column widths; narrow viewports scroll
   horizontally (Apple's spec/comparison tables). Applied: `.dt{min-width:760px}` inside the existing
   `.tbl-scroll`; the two bare `.kwtable`s (algorithms §5, pseudocode §2) wrapped in `.tbl-scroll`;
   `.pill{white-space:nowrap}` so year chips stop splitting "1 ·" / "2023" onto two lines at 390px.
   Before: 5 columns squeezed to ~70px with wrapped pills; after: scroller, single-line chips, page overflow 0.
7. **Tight head→content pairing** — job: a hub header and the list it introduces are one unit; no band
   padding between them. Apple: section intro flows straight into its grid. Applied: `.band--tight-head`
   (48px 0 8px; 40/8 ≤734) for the papers topic headers that previously carried inline `40px 0 8px`.
8. **Constrained measure** — job: keep line length readable. Apple's centered ledes wrap near 600–700px.
   Applied/kept: hero lede `max-width:680px`, section paragraphs `76ch` (`.band .wrap > p`).
9. **CTA rows** — job: primary + secondary action side by side, wrapping when narrow. Apple: flex rows with
   generous gaps (34px measured on the probed hero row; button tokens: 980px radius, 9/16 padding, 14px
   horizontal margin, 60px min-width basis — already adopted verbatim in §3/§5). Applied: flex centered,
   12px gap, wraps. Divergence: 12px not 34 — two compact study CTAs, not four marketing buttons.
10. **Figures sized to their content, centred in the column** — job: a diagram reads as a precise figure;
   dead margin or a clipped glyph undermines it. Apple: illustrations are cropped to their content and
   centred within the measure. Applied: five SVG viewBoxes trimmed to content bbox + 10px pad with
   `width`/`height` attrs equal to the viewBox dims (scale stays 1:1): data-structures array/2D/stack/queue
   and concepts variable boxes. The stack svg was the visible defect — content sat +89px right of centre
   and clipped 59px at the right edge; the others carried 50–366px of dead space. `.diagram svg{margin:0 auto}`
   then centres them. Same pass: `.card + .card{margin-top:16px}` (meant for stacked cards) leaked into grid
   rows, seating every 2nd/3rd card 16px low; zeroed inside `.grid/.grid2/.two-col/.grid5` since the grid
   `gap` already spaces rows at every breakpoint. Divergence: sql.html `.grid--2{align-items:start}` and
   papers `.qcols{columns:2}` keep ragged bottoms — stretching a 1837px-vs-1123px code pair would add
   ~700px of dead space, so masonry is the correct pattern inside those containers.11. **Mermaid themed with estate tokens; figures live in estate containers** — job: charts must read as
   estate diagrams, not library defaults. Apple: flat white surfaces, hairline strokes, one grey for
   connectors, SF type. Applied: `theme:'base'` + `themeVariables` in `assets/app.js` (node fill
   `--canvas`, border `--hairline-strong` #d2d2d7, text `--ink`, edges `--ink-48` #7a7a7a, SF Pro Text
   stack, 14px); `style.css` adds `rx:var(--r-md)` on process rects and 1.5px edge stroke with
   `!important` — mermaid injects a per-diagram `#mermaid-<id> .edge-thickness-normal{stroke-width:2px}`
   rule whose ID specificity beats any non-important override. Bare `pre.mermaid` wrapped in `.diagram`
   cards (flowcharts §2, concepts §6) so figures match the other pages' figure pattern; the §1 symbol
   legend strokes switched to the same hairline/grey tokens so the key matches rendered nodes.
   Divergence: process boxes get the 11px soft radius, diamonds/parallelograms stay sharp — shape
   geometry is flowchart notation, not decoration.
