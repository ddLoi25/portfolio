# Handoff: Dennis Damalerio — Editorial Portfolio Website

## Overview
A single-page personal portfolio for **Dennis Damalerio** — Amazon SEO specialist who builds AI-powered systems and workflows. The visual direction is a **vintage editorial / newspaper collage**: cream paper, steel-blue and navy color blocks, halftone dot textures, monospace datelines, Didone display type. The signature interaction is a **"travelling period"** — the dot from the "DD." wordmark detaches on scroll and glides down the page, docking as the period after each section heading, drawing a fading ink pen-stroke trail as it moves.

## About the Design Files
The files in `design-reference/` are **design references created in HTML** — prototypes showing the intended look and behavior, NOT production code to copy directly. `Dennis Portfolio.dc.html` runs on a proprietary streaming-component runtime (`support.js`, `<x-dc>`, `{{ }}` holes, `<x-import>` tags) that will not exist in your codebase.

**Your task is to recreate this design in the target codebase's environment** (Next.js/React, Astro, Vue, plain HTML/CSS/JS — whatever exists) using its established patterns. If no environment exists yet, a static-friendly React framework (Next.js or Astro) is a good choice for a portfolio. All markup, inline styles, copy, and the full animation logic in the reference file are accurate and complete — treat the file as the source of truth for values, and this README as the map.

## Fidelity
**High-fidelity.** Colors, typography, spacing, copy, and interactions are final. Recreate pixel-perfectly. (Caveats: project content, experience entries, email, and social links are believable placeholders awaiting real data; project images are empty drag-and-drop slots — implement as normal `<img>` with real screenshots.)

## Design Tokens

### Colors
| Token | Hex | Usage |
|---|---|---|
| Paper | `#E9E4D7` | Page background, light text on navy |
| Paper light | `#F0ECE0` | Alternating section background (Services, Experience) |
| Ink | `#1D1B18` | Text, 1px rules, borders |
| Body gray | `#3A3935` | Secondary body text |
| Muted gray | `#6E747A` | Datelines, captions, meta text |
| Steel blue | `#8FA7BC` | Circles, image offset blocks, accents on navy |
| Denim blue | `#44637E` | The travelling period, numerals, hover accents |
| Navy | `#22303E` | Contact section bg, buttons, offset blocks |
| Placeholder fill | `#DDD8CB` | Empty image frames |

### Typography (Google Fonts)
| Family | Role | Sizes |
|---|---|---|
| **Abril Fatface** (400) | Giant display: "DD" wordmark, service numerals 01/02/03, drop caps | Wordmark `clamp(96px, 13vw, 176px)`, numerals 58px, drop cap 86px |
| **Playfair Display** (500–800 + italics) | Headlines & headings | h2 hero `clamp(34px,3.6vw,52px)`; section h3 44px/700; project titles 42px/700; service titles 27px; experience roles 26px; contact headline `clamp(40px,5vw,68px)` |
| **IBM Plex Mono** (400/500/600) | Datelines, nav, labels, captions, buttons, meta | 11–13px, `letter-spacing: 0.12em–0.22em`, uppercase |
| **Source Serif 4** (400/600 + italic) | Body copy | 16–18px, line-height 1.6–1.72 |

### Other tokens
- Rules: `1px solid #1D1B18` everywhere; section-header underline `3px solid #1D1B18`
- No border radius anywhere except perfect circles (`border-radius: 50%`)
- No shadows; depth comes from solid offset blocks (16px offset behind images)
- Halftone texture: `background-image: radial-gradient(circle, rgba(29,27,24,0.35) 1px, transparent 1.3px); background-size: 6–7px`
- Content container: `max-width: 1320px; padding: 0 48px; margin: 0 auto`
- Section padding: `~88px top / 96–104px bottom`
- `::selection { background:#22303E; color:#E9E4D7 }`, `html { scroll-behavior: smooth }`

## Screens / Views (single page, top → bottom)

### 1. Dateline header (sticky)
- `position: sticky; top: 0; z-index: 50`, paper bg, `border-bottom: 1px solid ink`, height 58px
- 3 zones (flex, space-between): name "DENNIS DAMALERIO" (mono 12px, 600), center nav (About / Services / Work / Experience / Contact — anchor links, hover = underline with 5px offset), right "VOL. 01 — JUNE 2026" (muted)

### 2. Hero
- Grid `7fr / 5fr`, gap 64px, items aligned to bottom; section `border-bottom: 1px ink`, `overflow: clip`
- Decorative: 420px steel-blue circle off-canvas top-left (`top:-140px; left:-100px`); 150×220px halftone block mid-canvas
- Left column: boxed mono dateline ("FRIDAY 12 JUNE 2026 · ISSUE NO. 01 · PORTFOLIO EDITION", 1px rules top+bottom) → "DD" wordmark in Abril Fatface (the period is the travelling dot — see Interactions) → h2 "Amazon SEO, engineered into AI systems." → "THE BRIEF" two-column intro row (mono label with 3px top rule + serif paragraph with 1px top rule) → two buttons: "SELECTED WORK ↓" (navy bg, paper text; hover → denim) and "GET IN TOUCH" (1px ink outline; hover → inverts to ink bg)
- Right column: portrait `assets/portrait.png` (620px tall, cover, top-anchored) layered over: navy block offset (+36px top/left, −28px right), 260px steel-blue circle behind top-right, 200×280px halftone block bottom-left; caption chip "FIG. 01 — THE OPERATOR" (mono 11px, paper bg, 1px ink border) overlapping bottom-left

### 3. Marquee strip
- Navy bg, paper text, 13px mono uppercase, `letter-spacing: 0.22em`, padding 13px 0
- Content: "AMAZON SEO ✶ AI WORKFLOWS ✶ LISTING OPTIMIZATION ✶ AUTOMATION ✶ BUSINESS SOLUTIONS ✶ KEYWORD STRATEGY ✶" duplicated twice, infinite leftward loop: `@keyframes marquee { to { transform: translateX(-50%) } }`, 36s linear

### 4. About (`#about`)
- Section header pattern (used by all sections): h3 left + mono kicker right ("NO. 01 — THE PROFILE"), baseline-aligned, 3px ink bottom border. **The heading's period is a dot-docking point.**
- Grid `1fr / 1fr / 280px`, gap 56px: two serif paragraphs (18px/1.72; first has an Abril Fatface float-left drop cap "F", 86px) + right rail: skyline image (`assets/skyline.png`, 300px, grayscale) over a steel-blue offset block (+12px), caption "FIG. 02 — THE LONG VIEW", then a 3-row dl (1px rules): Focus / Approach / Status

### 5. What I do (`#services`)
- Paper-light bg. Header kicker "NO. 02 — THE SERVICES"
- 3-column grid, gap 48px. Each card: 1px ink top rule → Abril numeral (58px; colors: 01 steel, 02 denim, 03 navy) → Playfair title → serif body (16px, body-gray) → mono tag line (e.g. "KEYWORDS · LISTINGS · RANK TRACKING")
- Content: ① Amazon SEO & listings ② AI systems & workflows ③ AI business solutions (exact copy in reference file)

### 6. Selected work (`#work`)
- Header kicker "NO. 03 — THE EVIDENCE". 4 project rows, 96px apart, alternating `5fr/7fr` and `7fr/5fr` grids, gap 64px, vertically centered
- Text side: mono meta "2025 · AMAZON SEO · № 01" (№ in denim, followed by a dot-docking point) → Playfair 42px title link (hover: 3px steel-blue underline, 7px offset) → serif description → mono "CASE STUDY — COMING SOON"
- Image side: 400px-tall image frame (1px ink border, placeholder fill) over a 16px-offset backing block — backings alternate: steel blue / navy / halftone pattern / denim. Whole image group lifts `translateY(-8px)` on hover (0.35s cubic-bezier(0.22,0.61,0.36,1))
- Projects: Rank Engine (2025, Amazon SEO) · Listing Lab (2025, AI systems) · Ops Autopilot (2026, Automation) · Answer Desk (2026, AI solutions)

### 7. Experience (`#experience`)
- Paper-light bg. Kicker "NO. 04 — THE RECORD"
- 3 rows, grid `200px / 1fr / 1fr`, gap 32px, 32px vertical padding, 1px ink bottom rules: mono years | Playfair role (26px; employer in italic muted) | serif one-liner
- Rows: "2024 — Now · AI Systems Consultant · Independent" / "2021 — 2024 · Amazon SEO Specialist · Brands & agencies" / "Earlier · E-commerce operations"

### 8. Contact + footer (`#contact`)
- Navy bg, paper text, `overflow: clip`. Decorative halftone block bottom-left (paper-colored dots at 0.25 alpha). **The travelling dot's final dock is here: it grows into a 380px steel-blue circle at 24% opacity, top-right (center ≈ 70px from top, 110px from right edge).**
- Mono kicker "NO. 05 — THE REPLY COUPON" (steel blue) → Playfair headline "Have a problem AI should already be solving?" → email link `hello@dennisdamalerio.com` (mono, `clamp(16px,2.2vw,26px)`, steel-blue underline 8px offset; hover → steel blue) → 3 social links (LINKEDIN ↗ / UPWORK ↗ / X-TWITTER ↗, mono 12px, bottom-bordered; hover → steel blue)
- Footer bar: 1px paper-25% top rule; "© 2026 DENNIS DAMALERIO" | "VOL. 01 — PRINTED ON DIGITAL PAPER" (mono 11px, 55% opacity)

## Interactions & Behavior

### A. Travelling period (signature animation)
A single fixed-position circle travels down the page as the user scrolls, docking at successive markers. Full working implementation is in the reference file's `<script>` (class `Component`) — port it as-is.

**Markers** (in DOM order; each is an empty inline-block span reserving the dot's docked footprint):
| # | Location | Size | Color | Opacity |
|---|---|---|---|---|
| 0 | Period of "DD" wordmark | 40px | `#44637E` | 1 |
| 1–3 | After "About", "What I do", "Selected work" h3s | 13px | `#44637E` | 1 |
| 4–7 | After "№ 01"–"№ 04" project meta | 11px | `#44637E` | 1 |
| 8 | After "Experience" h3 | 13px | `#44637E` | 1 |
| 9 | Contact section, absolute `top:70px; right:110px` | 380px | `#8FA7BC` | 0.24 |

**Algorithm:**
1. Measure each marker's document-space center via the `offsetParent` chain (NOT `getBoundingClientRect` — reveal transforms would skew it). Re-measure on resize, font load, and body `ResizeObserver`.
2. Each marker gets a **dock scroll position**: `dockY = clamp(markerCenterY − viewportHeight × 0.42, 0, maxScroll)`; enforce strictly increasing.
3. Per frame (rAF loop): find the segment `[i, i+1]` containing `scrollY`; progress `u` = linear position in segment; ease with **easeInOutCubic**.
4. Target = lerp of position, size, color (per-channel RGB), and opacity between the two markers, **plus a horizontal arc**: `sin(eased·π) × 70px`, direction alternating per segment (ping-pong).
5. **Damped follow**: rendered values chase targets at `0.16` per frame — gives the dot a playful lag on fast scrolls.
6. **Squash & stretch**: vertical velocity stretches the dot up to 1.3× (`scaleY = √stretch`, `scaleX = 1/√stretch`).
7. Render: one fixed `div` (100px base, `border-radius: 50%`, `pointer-events: none`, `z-index: 40` — *below* the sticky header's 50, so it slips under the masthead), positioned via `transform: translate(...) scale(...)`, `will-change: transform`.

Docked state behaves naturally: the dot's document-position is constant, so it scrolls with the content as the page moves, reading as the heading's literal period.

### B. Ink pen-stroke trail
While the dot travels, it draws a fading fountain-pen line on a full-viewport fixed `<canvas>` (`z-index: 39`, pointer-events none):
- Stamp a path point each frame when dot speed > 1.2px/frame and points are ≥3px apart; store in **document space** so the stroke stays anchored to the paper while scrolling
- Stroke width = "pen pressure": base `clamp(3.5, dotSize × 0.24, 9)` × `max(0.45, 1.35 − speed × 0.02)` — slow strokes wide, fast flicks thin
- Color: dot's current RGB darkened (~×0.45–0.55) → dark blue ink
- Each segment fades over **1300ms**, width tapering to 20%, alpha from ~0.95 → 0; round caps/joins; skip segments longer than 90px (teleport guard); cap 120 points
- Canvas sized to viewport × devicePixelRatio, redrawn (clear + repaint) every frame

### C. Scroll reveals
Elements marked for reveal (section headers, paragraphs, cards, rows) animate in once via `IntersectionObserver` (threshold 0.12, rootMargin "0px 0px -5%"): from `opacity 0, translateY(26px)` → settled, `0.7s` ease / cubic-bezier(0.22,0.61,0.36,1), staggered 0–240ms within a group. Progressive enhancement: content must be visible if JS fails.

### D. Hover states (summary)
- Nav + heading links: underline, 5–7px offset
- Primary button: navy → denim bg; secondary: outline → solid ink inverse
- Project titles: 3px steel-blue underline; project images: −8px lift
- Contact links: steel-blue text/border

### E. Navigation
Anchor links + CSS `scroll-behavior: smooth`. No router needed.

## State Management
None beyond the animation internals (marker measurements, trail point array, damped dot state). No data fetching. All animation state lives outside React render (refs + direct style/canvas writes) — keep it that way to avoid re-render jank.

## Responsive Behavior
The reference is a desktop design (~1320px container; hero type scales via `clamp()`). Mobile was not designed — when implementing: stack hero/about/services/work grids to one column, let the marquee and header collapse gracefully, and **disable the travelling period + trail below ~900px** (keep a static period on "DD." and on headings instead).

## Assets (in `design-reference/assets/`)
- `portrait.png` — hero portrait, cropped from the user's collage artwork (620×1100)
- `skyline.png` — halftone city skyline, cropped from same artwork (185×445)
- `original-collage-reference.png` — the full mood-reference collage the theme derives from
- Halftone textures are pure CSS (radial-gradient) — no image assets
- Project images: drag-and-drop placeholder slots in the reference; use real `<img>` screenshots in production

## Placeholder content to confirm with Dennis before launch
- Email `hello@dennisdamalerio.com`; LinkedIn/Upwork/X URLs (currently `#`)
- Experience dates and employers; project names/descriptions (plausible fiction)
- The "FRIDAY 12 JUNE 2026" dateline (consider rendering current date)

## Files
- `design-reference/Dennis Portfolio.dc.html` — full design: all markup with exact inline styles, copy, and the complete animation source (travelling period, trail, reveals) in the `Component` class
- `design-reference/assets/` — images listed above
