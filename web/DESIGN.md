# Wang Landing Page Design Direction

Reading this as: a single-page landing page for systems and CLI developers and coding-agent toolmakers, in an industrial-precision specification-sheet style, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

Dial: ENERGY 2 / RHYTHM 3 / MOTION 1

## Identity and concept

Wang is a compact, self-hosted systems compiler from Karawang. This page is composed like an engineering specification sheet for a precision instrument: a flat dark ground, hairline rules, tight typographic hierarchy, numbered sections, and sharp Karawang geometry.

The core motif comes from Wang's own 180-degree complement mark: an amber primary stroke paired with a small teal counterpoint. It becomes the page's "dual-speed" language:

- an official emblem and original horizontal lockup built from the real brand geometry;
- a two-tick rule (amber segment plus teal block) opening every section;
- a hero specification plate split into paired measurements;
- two benchmark series colors: amber for `wangc --release`, teal for `wang_arm64`.

The page does not borrow from Blood, Linear, Vercel, Stripe, or any SaaS template: no ink or displacement filters, no red/black mood, no stamps, no bento grid, no fake terminal window, no blueprint or dot wallpaper, no glass, no glow, and no pill-shaped controls.

## Brand assets

- Emblem: `assets/wang-icon.svg`, copied verbatim from the Wang repository. Used as favicon and as the large mark in the hero specification plate.
- Wordmark geometry: the `Wang` outline path from `assets/wang-logo.svg` (KarawangSans ExtraBold outlines).
- Original lockup: `assets/wang-lockup.svg`, a transparent horizontal lockup recomposed from the exact emblem polygons and exact wordmark path of the official files. The geometry is untouched; only the arrangement is new. It is used in the header, hero, and footer.
- Typeface: KarawangSans, the Karawang brand typeface behind the wordmark and its 45-degree industrial chamfers, self-hosted from local WOFF2 files under the SIL Open Font License 1.1 (`assets/fonts/OFL.txt`). No CDN or external font request is made.

## Theme decision (R-21 / R-34)

Intentionally dark, with no light mode toggle. Wang is a terminal-native compiler; its primary brand marks and palette are authored on `#090E0C` with amber and teal fills, and its memory model is explained through dark code surfaces. A toggle would fight the established brand mark and create a second theme without a product reason. The page therefore ships one verified dark theme rather than a deferred or unverified toggle. `color-scheme: dark` is declared.

## Palette

Every foreground/background pairing below was checked with `antislop-human/contrast-check.py`.

| Token | Hex | Role | Measured contrast |
|---|---|---|---|
| `--bg` | `#090E0C` | Base ground and sticky header ground | base |
| `--surface` | `#0D1411` | Raised specification and code panels | neutral shade of ground |
| `--surface-2` | `#101714` | Code insets, chart tracks, hover fills | neutral shade of ground |
| `--line` | `#1F2E27` | Structural hairlines and dividers only | 1.37:1 on bg; decorative, never an essential control boundary |
| `--control` / `--muted` | `#7B9487` | Supporting sage, control borders, secondary text | 5.95:1 on bg; 5.71:1 on surface; 5.57:1 on surface-2 |
| `--text` | `#E6ECE9` | Body copy and headings | 16.24:1 on bg; 15.59:1 on surface; 15.19:1 on surface-2 |
| `--amber` | `#E5B567` | Primary brand ink: lockup, primary CTA, code keywords, `wangc --release` bars | 10.31:1 on bg; 9.90:1 on surface; 9.65:1 on surface-2 |
| `--teal` | `#2DD4BF` | Deliberate accent: active indicators, focus ring, copy success, `wang_arm64` bars | 10.45:1 on bg; 10.03:1 on surface; 9.77:1 on surface-2 |

Additional verified pairs:

- `#090E0C` text on `#E5B567` (primary button): 10.31:1.
- `#090E0C` text on `#2DD4BF`: 10.45:1.
- `#2DD4BF` focus ring against bg, surface, and surface-2: 10.45:1, 10.03:1, 9.77:1.
- Chart bars (`#E5B567`, `#2DD4BF`, `#7B9487`) against the `#101714` track: 9.65:1, 9.77:1, 5.57:1. All clear the 3:1 neighbor requirement.

Palette count: 2 core colors (ground plus amber) with neutral light body/sage tones, plus 1 deliberate accent (teal). No extra hues are introduced; error feedback changes label text and border style instead of adding a red.

## Typography

- Display and headings: KarawangSans ExtraBold (800), tight tracking (-0.02em), fluid `clamp()` scale. Reason: it is the actual Karawang brand face and its chamfered letterforms match the emblem's angular geometry, so the page reads as Wang, not as a default type pairing.
- UI, labels, subheads: KarawangSans SemiBold (600). Reason: keeps hierarchy in one family without adding weight bloat.
- Body: KarawangSans Regular (400), 16px base with 17px hero and section ledes from 640px up, line-height 1.6 / 1.55. Reason: readable long-form spec copy and clear I/l/1 forms.
- Monospace: system monospace stack, reserved strictly for real `.wg` and C code, CLI commands, JSON output, code identifiers/flags, and numeric benchmark columns. It is never used for headings, eyebrows, or decorative labels.
- No wide-tracked uppercase labels. Section markers are numerals in KarawangSans; technical names stay in their real casing (`Wang`, `MAP_JIT`, `WgStr`).

## Spacing, grid, radii, elevation

- Spacing scale (4px base): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section padding varies deliberately between 96px and 128px on desktop and halves on mobile.
- Content width: 1120px maximum with a fluid gutter `clamp(20px, 5vw, 64px)`. Mobile-first CSS defines the narrow phone composition first, then adds wider layouts only where content demands them: 480px, 560px, 620px, 700px, 820px, 900px, 960px, 980px, and a hero split at 1080px.
- Radii: controls and code tokens use 2px; panels use 4px; hairlines and rules are square. No pill shapes. The official app icon keeps its own rounded-square asset geometry because it is an unmodified brand asset.
- Elevation: none. The page is flat like a printed specification sheet: hierarchy comes from surface shade shifts, 1px borders, and rules, never from floating shadows. The sticky header is a flat ground bar with a hairline. The open mobile menu is a solid surface panel.

## Motion

MOTION 1: state feedback only.

- 120ms color and border transitions on hover and focus.
- Benchmark bars and tab panels update immediately when the user changes a selection, with no animated width or scroll effects.
- No scroll reveals, no keyframe animations, no looping pulses, no parallax.
- `prefers-reduced-motion: reduce` disables every transition.

## Section rhythm (RHYTHM 3)

1. Header: compact sticky ground bar, official lockup left, real section links, labeled `Menu` toggle below 900px.
2. Hero: asymmetric 7/5 split. Official lockup and H1 statement left, actions and pre-1.0 status note below. Right is a bordered specification plate with the official emblem, `16 KB` and `~300 KB` measurements, and a dual-tick rule. No eyebrow badge, no fake terminal.
3. `#memory` (01): prose left (5 columns) and an annotated `.wg` specimen with a compiler-insertion rail right (7 columns), then a two-row fit/poor-fit trade-off ledger.
4. `#dual` (02): one full-width workbench panel with an accessible tablist (JIT, REPL, Zero-cc ARM64, Release), each panel pairing a command field and copy button with a mode description and a backend spec ledger. A closing workbench line notes that all four modes ship in the same ~300 KB compiler.
5. `#bench` (03): split header, full-width workload selector rail, horizontal bar ledger with labels and explicit `min` / `median` numbers, a methodology band, and a full dataset inside a disclosure table.
6. `#ai` (04): 6/6 split between a six-row command manifest and a JSON specimen panel for `wangc check --json`.
7. `#ecosystem` (05): two full-width press-sheet entries with large verification tallies (`40/40`, `38/38`), followed by one concise batteries sentence.
8. `#install` (06) and footer: split heading and lede, then a full-width install console with `Agent` and `Terminal` tabs (Terminal active by default), a wide dark command block with the Copy button at its right edge, and a real-destinations row (`Source on GitHub`, `llms.txt`, `LICENSE`) beside the build requirements. A single-row compact footer follows with only real destinations.

## Levers

- One focal point per screen: hero lockup and statement, code specimen in 01, active command in 02, bars in 03, JSON specimen in 04, project tallies in 05, install sheet in 06.
- Hierarchical contrast: oversized ExtraBold display, medium SemiBold section titles, quiet Regular body, small sage captions. Size, weight, and color are assigned by role.
- Whitespace as structure: wide editorial gutters and asymmetric negative space separate sections; density increases in data sections and opens again at install.
- One deliberate accent: teal marks active state (`aria-selected`, checked selector, focus ring), copy success, and the `wang_arm64` series. Amber carries the brand mark and primary CTA. Teal never becomes a background wash.
- Identity motif: two-tick dual rule (amber bar plus teal block), 45-degree chamfered bar ends, official emblem geometry, and numbered specification sections.

## Decision log (R-31)

- Dark ground: Wang's official marks are authored on `#090E0C` and its audience lives in terminals; the theme is brand-native, not a tech default.
- No theme toggle: one verified dark theme fits the brand; a second mode would add risk without product meaning.
- Amber as primary ink: it is the emblem and wordmark color, so the page's primary CTA and emphasis inherit the mark.
- Teal only as state and second-series accent: the emblem uses teal as a tiny counterpoint; repeating that dose keeps the accent meaningful.
- KarawangSans self-hosted: the brand typeface carries industrial 45-degree chamfers and avoids both default AI pairings and CDN dependency.
- Monospace limited to code, commands, JSON, and benchmark numbers: keeps terminal aesthetics tied to real executable content.
- Flat surfaces and hairline rules: a specification sheet communicates with structure and typography, not floating shadows.
- 2px control radius and 4px panel radius: sharp enough to match the emblem; distinct enough to separate controls from surfaces without pills.
- No cards grid: each section's content has a different shape, so a repeated card template would flatten real hierarchy.
- Tabbed workbench for backends: four execution paths share structure (command, copy, behavior, spec ledger), so a tablist exposes one focal screen without scrolling four blocks.
- Bar colors by backend: amber and teal map the two Wang backends from the dual-speed motif; sage marks C and Rust controls without introducing another accent.
- Explicit `not run` and missing median text: verified dataset gaps stay visible instead of hiding cells or inventing values.
- Methodology note inside the benchmark section: places the `snprintf` / `format!` caveat next to the numbers it qualifies.
- Two large project tallies instead of testimonial cards: real test counts are the available evidence; no invented quotes or customers.
- Agent / Terminal install console: the Terminal tab holds the exact build sequence in one copyable block, the Agent tab holds a copyable prompt built only from real repository URLs and those same commands, and the Copy button sits at the command block's right edge as a familiar terminal action strip. Defaulting to Terminal gets users to a working shell path first.
- Real-destinations row under the console: `Source on GitHub`, `llms.txt`, and `LICENSE` are the three next steps a reader needs; no star count, Discord, or Editors claim is invented.
- Install console structure: the `Agent` / `Terminal` tabs, wide command block, and right-edge copy action adapt the user's reference layout into Wang's flat palette and type system; no Blood red, ink filter, stamp link, or fabricated GitHub count is carried over.
- Single-row footer: the project only has five real destinations plus its mark, so a four-column template would be empty decoration.
- Motion limited to state feedback: supports precision-tool calm and avoids animation competing with technical reading.

## Interaction and accessibility commitments

- Semantic landmarks, one H1, ordered H2 sections, skip link, visible `:focus-visible` teal ring on every control.
- Minimum 44px tap targets for links, tabs, copy buttons, menu toggle, workload options, and footer links, with spacing between adjacent controls.
- Tablist supports click, `ArrowLeft`, `ArrowRight`, `Home`, `End`, `Enter`, and `Space`, with roving `tabindex`, `aria-selected`, and `aria-controls`. The backend workbench and install console share this behavior; install opens on Terminal commands.
- Workload selector uses native radio inputs in a fieldset so keyboard behavior is built in; the chart updates from the embedded verified dataset. The selected option gets a thicker effective border and extra-bold identifier as non-color cues alongside teal and amber.
- Copy buttons show `Copying...`, `Copied`, or `Copy failed` feedback plus a live region; clipboard failure falls back to `execCommand`, and manual selection is exposed when both fail.
- Mobile navigation is a labeled `Menu` toggle with `aria-expanded`, closes on `Escape`, link click, or desktop resize, and never covers content while closed.
- Without JavaScript, all four backend panels and both install panels render stacked, the default benchmark chart and full data table remain readable, and JavaScript-only controls stay hidden rather than shipping dead controls.
- Benchmark chart exposes empty and error states if the dataset is missing or malformed; default chart markup is server-rendered in HTML.

## Content provenance

- All product facts and benchmark figures come from `karawangdev/wang` at commit `e42bf83` and the brief, including the 7-run macOS ARM64 dataset and the exact `W0303` JSON sample.
- The arena `.wg` snippet (`join_labels`, using `base + i64_to_str(i)`) was checked and compiled with `./wangc check`, `./wangc emit-c`, and `./wangc run` at `e42bf83`; the emitted C99 places `wg_arena_mark()` at iteration top and `wg_arena_reset(_wg_am)` at iteration end.
- The install console's Terminal tab keeps the verified `git clone`, `cd wang`, `make`, and `make install` sequence from the brief; the Agent tab is a copyable instruction assembled from the real repository URL, those commands, and the real `llms.txt` URL, not a claimed official agent installer.
- No testimonials, user counts, enterprise claims, roadmap dates, or missing benchmark cells were invented.
