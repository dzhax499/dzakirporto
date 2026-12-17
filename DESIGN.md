# DESIGN.md: Dzakir Tsabit Portfolio

## Design Read
Reading this as: personal developer portfolio for recruiters, clients, and collaborators, in a monochrome Swiss-Japanese editorial vertical typography language, dial ENERGY 3 / RHYTHM 3 / MOTION 3.

## Identity & Mood
- **Identity motif**: Side-by-side interactive vertical typography blades (`00 PORTFOLIO`, `01 PROJEK`, `02 PROFIL`, `03 KONTAK` set in `writing-mode: vertical-rl`, rotated 180 degrees) that stand together like monograph spines on initial load and expand horizontally into full editorial spreads when clicked.
- **Voice**: Direct, factual, bilingual (Bahasa Indonesia and English), stripped of motivational slogans, filler quotes, and marketing buzzwords.
- **Dial**: ENERGY 3 / RHYTHM 3 / MOTION 3.

## Color System (R-01, R-21, R-25, R-29, R-34)
Two neutral core surfaces plus one vermilion stamp accent, verified with WCAG AA contrast ratios across both light and dark themes.

### Light Theme (Default Archival Paper)
- `--bg`: `#F3F2EE` (warm archival paper base so the layout avoids a sterile pure-white default)
- `--surface`: `#FFFFFF` (elevated sheet for featured spreads, portrait frame, and dialog)
- `--surface-alt`: `#EAE8E1` (tonal contrast block for secondary bands)
- `--ink`: `#121212` (16.72:1 on `--bg`, 18.73:1 on `--surface`)
- `--muted`: `#4A4A46` (7.95:1 on `--bg`, 7.26:1 on `--surface-alt`)
- `--line`: `#C8C5BA` (structural grid hairlines)
- `--border-strong`: `#6E6D68` (4.63:1 on `--bg`, 5.18:1 on `--surface`, exceeding 3:1 non-text contrast for interactive controls)
- `--accent`: `#9E2A22` (vermilion stamp ink: 6.68:1 on `--bg`, 7.48:1 against `#FFFFFF`)
- `--status-ok`: `#1F6B3B` (5.81:1 on `--bg`, 6.51:1 on `--surface`)
- `--status-work`: `#7A5200` (6.92:1 on `--surface`)

### Dark Theme (User-Toggleable Ink Edition)
- `--bg`: `#111110`
- `--surface`: `#1A1A18`
- `--surface-alt`: `#22221F`
- `--ink`: `#F2F0EA` (16.58:1 on `--bg`, 15.29:1 on `--surface`)
- `--muted`: `#B5B3AB` (9.00:1 on `--bg`, 7.60:1 on `--surface-alt`)
- `--line`: `#2F2F2B`
- `--border-strong`: `#8A8880` (5.32:1 on `--bg`, 4.91:1 on `--surface`)
- `--accent`: `#FF7A70` (7.44:1 on `--bg`, 6.86:1 on `--surface`, 7.44:1 against `#111110` fill text)
- `--status-ok`: `#6EE7A0` (11.29:1 on `--surface`)
- `--status-work`: `#F5C451` (10.70:1 on `--surface`)

## Typography (R-06)
- **Display (`Syne`, 700)**: Geometric display proportions keep vertical rotated section spines (`PORTFOLIO`, `DZAKIR`, `PROJEK`, `PROFIL`, `KONTAK`) and primary section headings architectural and legible without horizontal glyph distortion.
- **Body & Card Headings (`DM Sans`, 400/500/700)**: Open counters maintain crisp readability for project titles, compact bilingual descriptions, and technical tags.
- **Arabic Display (`Noto Kufi Arabic`, 700/800)**: Geometric Kufic strokes match the straight grid lines of the vertical spine for the personal motto `مَنْ جَدَّ وَجَدَ`.

## One-Line Decision Log (R-31)
- **Color**: Warm archival paper (`#F3F2EE`) and deep ink (`#121212`) keep focus on project screenshots while a single vermilion accent (`#9E2A22` / `#FF7A70`) marks the primary CTA and active section numerals.
- **Theme toggle (R-21)**: Because a personal portfolio serves readers in both bright and low-light environments, a persistent header toggle switches cleanly between light paper and dark ink themes.
- **Layout & Rhythm (R-05, RHYTHM 3)**: On initial load, all four sections appear side-by-side as full-height vertical typography blades; expanding each blade reveals a distinct internal composition (3-zone poster hero, flagship horizontal spreads + 2-column archive ledger, split bio + borderless stack table, and direct contact colophon).
- **Motion (R-19, MOTION 3)**: Clicking a vertical blade choreographs a smooth horizontal flex-basis expansion (`0.55s cubic-bezier(0.22, 1, 0.36, 1)`) paired with a staggered content slide-in (`opacity` + `translateX`) to reveal the chosen section while keeping neighboring blades docked as vertical navigation tabs; all transitions disable under `prefers-reduced-motion: reduce`, with zero endless loops.
- **Project hierarchy (R-14)**: The three production/client automation projects appear as full-width horizontal spreads, while the remaining six coursework and game projects use a compact 2-column ledger so visual weight reflects real project depth.
- **Spacing**: Asymmetric structural grid columns (`clamp(64px, 8vw, 112px)` vertical spine + fluid content tracks) use exposed rules and varied vertical padding (`clamp(48px, 6vw, 96px)`) instead of uniform floating cards.
- **Border radius (R-11)**: Sharp architectural corners (`0px` on grid cells, `2px` on tags, `4px` on interactive buttons and dialog) reinforce the print-monograph identity and avoid uniform pill shapes.
- **Glassmorphism & Shadow (R-10, R-12)**: Backdrop blur appears solely on the sticky header (`1` element) to keep scroll context readable, and elevation shadow appears solely on the modal dialog (`1` elevated layer).
- **Icons & Badges (R-04, R-09)**: Decorative star overlays and eyebrow pills are removed; icons appear only on the theme button and social/contact channels paired with visible text labels, and project status labels mark real completion/client/WIP states without pulsing loops.
- **Conflict resolution (R-02, R-37)**: Owner approved replacing all legacy em dashes with colons or periods across titles and copy.
