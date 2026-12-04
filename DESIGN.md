---
name: "niklasfauteck.de"
version: "1.0.0"

# ── Colors ──────────────────────────────────────────────────────────────────
# Two palette layers: "os" (dark, NiklasOS desktop) and "content" (light,
# shared.css — used by /full/, /blog/, and the root hub).

colors:
  # OS layer — accent
  os-accent:           "#52b788"
  os-accent-light:     "#74c69d"
  os-accent-dark:      "#2d6a4f"
  os-accent-dim:       "rgba(82, 183, 136, 0.15)"

  # OS layer — surfaces
  os-surface-desktop:  "#0c1218"
  os-surface-panel:    "rgba(10, 14, 22, 0.97)"
  os-surface-win-body: "#f7f8f6"
  os-win-tb-active:    "#1f3d2e"
  os-win-tb-idle:      "#182c21"
  os-win-border:       "rgba(82, 183, 136, 0.22)"

  # OS layer — text
  os-text-primary:     "#1a1f2c"
  os-text-secondary:   "#4a5568"
  os-text-muted:       "#5c6778"   # 4.7:1 auf #e8e9ec; #718096 kam auf 3.3:1
  os-text-dim:         "#8b949e"   # gedaempft auf dunklem Grund: 5.1:1 auf #232323, 6.3:1 auf #080e14
  os-text-titlebar:    "#d4ede2"

  # OS layer — terminal / semantic
  os-term-bg:          "#0d1117"
  os-term-text:        "#e6edf3"
  os-status-success:   "#52b788"
  os-status-error:     "#ff7b72"
  os-status-warning:   "#e3b341"
  os-status-info:      "#79c0ff"
  os-term-gray:        "#8b949e"

  # OS layer — traffic-light buttons
  os-btn-close:        "#ff6058"
  os-btn-min:          "#febc2e"
  os-btn-max:          "#28c840"

  # Content layer — accent
  # Same green family as the OS layer. accent-dark carries text and
  # white-label buttons (5.0:1 on white, AA); accent-focus is the focus ring.
  content-accent:       "#52b788"
  content-accent-dark:  "#2d7d55"
  content-accent-focus: "#2d6a4f"

  # Content layer — surfaces
  content-bg:          "#FFFFFF"
  content-bg-light:    "#F8F9FA"
  content-bg-alt:      "#FAFBFC"

  # Content layer — text & borders
  content-primary:     "#2C3E50"
  content-text-secondary: "#646d75"   # 5.0:1 auf content-bg-light; #6C757D kam nur auf 4.45:1
  content-border:      "#E5E7EB"

# ── Typography ───────────────────────────────────────────────────────────────
typography:
  fonts:
    ui:   "'IBM Plex Sans', system-ui, sans-serif"
    mono: "'JetBrains Mono', 'Courier New', monospace"

  # IBM Plex Sans is the workhorse UI font (loaded via fonts/fonts.css).
  # JetBrains Mono doubles as both terminal font and large display type
  # (headlines, clock, lock-screen counter) — the monospaced rhythm adds
  # a deliberate "tech terminal" aesthetic to oversized numbers.
  scale:
    xs:      { size: "10px", weight: 400 }
    sm:      { size: "11px", weight: 400, letter-spacing: "0.5px" }
    base:    { size: "13px", weight: 400, line-height: 1.5 }
    md:      { size: "14px", weight: 400, line-height: 1.6 }
    lg:      { size: "20px", weight: 500, letter-spacing: "0.5px" }
    xl:      { size: "24px", weight: 600, line-height: 1.3 }
    "2xl":   { size: "36px", weight: 300, letter-spacing: "2px", font: mono }
    "3xl":   { size: "48px", weight: 300, letter-spacing: "2px", font: mono }
    display: { size: "56px", weight: 300, letter-spacing: "2px", font: mono }

# ── Spacing ──────────────────────────────────────────────────────────────────
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "6": "24px"
  "8": "32px"
  "12": "48px"
  "15": "60px"

# ── Border radius ─────────────────────────────────────────────────────────────
rounded:
  none:   "0px"
  xs:     "2px"
  sm:     "4px"
  md:     "6px"
  lg:     "8px"
  xl:     "10px"
  "2xl":  "12px"
  "3xl":  "16px"   # Chat-Blasen, Karten im Mobil-Layer
  "4xl":  "20px"   # Geraeterahmen des simulierten Telefons
  "5xl":  "24px"   # Vollflaechige Panels im Mobil-Layer
  pill:   "9999px"
  # circle: border-radius 50 % (Avatare, Punkte). Kein Token, weil die design.md-Spec
  # nur px/rem/em erlaubt; im CSS steht 50% direkt.

# ── Elevation / shadows ───────────────────────────────────────────────────────
elevation:
  # OS-Layer (dunkel): reines Schwarz. Auf #0c1218 traegt eine Toenung nichts
  # bei — der Grund ist bereits fast schwarz.
  "1": "0 1px 3px rgba(0,0,0,0.06)"
  "2": "0 4px 12px rgba(0,0,0,0.40)"
  "3": "0 8px 32px rgba(0,0,0,0.50)"
  "4": "0 16px 56px rgba(0,0,0,0.55), 0 0 0 1px rgba(82,183,136,0.22)"
  "5": "0 24px 72px rgba(0,0,0,0.65), 0 0 0 1.5px #52b788"
  modal: "0 24px 64px rgba(0,0,0,0.60)"

  # Content-Layer (hell): ins Gruen getoent. Auf weissem Grund liest sich ein
  # reiner Grauschatten fremd; #092e1e ist os-accent-dark weiter abgedunkelt.
  content-1: "0 1px 8px rgba(9,46,30,0.06)"
  content-2: "0 2px 8px rgba(9,46,30,0.16)"
  content-3: "0 4px 12px rgba(9,46,30,0.22)"
  content-modal: "0 20px 60px rgba(9,46,30,0.20)"

  # Fokus-Ring je Layer — ein Wert reicht nicht, siehe "Fokus-Ring" unten.
  # Als outline, nicht als box-shadow: elf OS-Komponenten setzen einen eigenen
  # box-shadow, den ein Schatten-Ring bei gleicher Spezifitaet verdraengen wuerde.
  focus-ring-content: "outline: 3px solid #2d6a4f; outline-offset: 2px"
  focus-ring-os:      "outline: 3px solid #74c69d; outline-offset: 2px"
  focus-ring-os-window: "outline-color: #368d63"   # in .win-body/#mob-win-body: 3:1 auf hellen und dunklen App-Flaechen

# ── Z-index scale ─────────────────────────────────────────────────────────────
z-index:
  base:       0
  elevated:   10
  app:        200
  drawer:     500
  modal:      800
  panel:      1000
  overlay:    5000
  lockscreen: 8000
  shutdown:   9900   # Herunterfahren-Schirm — unter Login/Lock, ueber allem sonst
  system:     9999   # Login- und Sperrbildschirm
  onboarding: 10000  # Ersteinstiegs-Fuehrung, liegt ueber dem Sperrbildschirm
  toast:      10100  # Achievement-Einblendung
  skip-link:  10200  # muss ueber allem liegen, sonst ist er nicht erreichbar

# ── Motion ───────────────────────────────────────────────────────────────────
animation:
  duration:
    instant:      "100ms"
    fast:         "120ms"
    normal:       "150ms"
    slow:         "200ms"
    slower:       "300ms"
    slowest:      "400ms"
    window-open:  "220ms"
    window-close: "150ms"
    progress:     "1200ms"
  easing:
    linear:   "linear"
    default:  "ease"
    snap:     "cubic-bezier(0.34, 1.56, 0.64, 1)"
    material: "cubic-bezier(0.4, 0, 0.2, 1)"
    scroll:   "cubic-bezier(0.25, 0.46, 0.45, 0.94)"

# ── Breakpoints ───────────────────────────────────────────────────────────────
breakpoints:
  mobile:  "max-width: 767px"
  desktop: "min-width: 768px"

# ── Components ────────────────────────────────────────────────────────────────
components:
  window:
    description: "Draggable, resizable application window with traffic-light buttons"
    radius:         "rounded.xl"
    shadow-idle:    "elevation.4"
    shadow-active:  "elevation.5"
    titlebar-height: "34px"
    border:         "kein border — der 1-px-Ring steckt in elevation.4 (os-win-border)"
    animation-open: "animation.duration.window-open animation.easing.snap"
    animation-close: "animation.duration.window-close animation.easing.default"

  panel:
    description: "Fixed taskbar anchored to the bottom of the desktop"
    height:      "44px"
    background:  "colors.os-surface-panel"
    z-index:     "z-index.panel"

  desktop-icon:
    description: "App launcher tile on the desktop surface"
    size:        "80px breit (.desktop-icon)"
    icon-size:   "52px (.icon-wrap), Glyphe 26px"
    radius:      "rounded.lg (Kachel), rounded.2xl (.icon-wrap)"
    shadow:      "elevation.2"
    shadow-hover: "0 8px 20px rgba(0,0,0,0.5) plus translateY(-2px)"

  terminal:
    description: "Full-featured terminal emulator running inside a Window"
    background:  "colors.os-term-bg"
    text:        "colors.os-term-text"
    font:        "typography.fonts.mono"
    font-size:   "typography.scale.base.size"
    radius:      "keiner — das Fenster schneidet ab (overflow: hidden)"

  context-menu:
    description: "Right-click popup with action items"
    background:  "#131d15 (eigener gruengetoenter Grund, nicht os-surface-panel)"
    radius:      "rounded.lg"
    shadow:      "elevation.3"
    border:      "1px solid rgba(82,183,136,0.18)"
    item-transition: "background animation.duration.instant"

  button:
    description: "OS-Button in Fensterinhalten (.btn-primary / .btn-ghost)"
    radius:      "rounded.md"
    padding:     "8px 18px"
    transition:  "background animation.duration.normal, transform animation.duration.instant"

  badge:
    description: "Inline status label or tag"
    radius:      "rounded.pill"
    font-size:   "typography.scale.xs.size"
    padding:     "2px 8px"

  nav:
    description: "Fixed top navigation bar (content layer — shared.css)"
    background:  "colors.content-bg"
    border-bottom: "1px solid colors.content-border"
    shadow:      "elevation.content-1"
    z-index:     "z-index.panel"
---

# niklasfauteck.de Design System

> **In short:** Two layers: a dark “NiklasOS” desktop simulator and light reading pages, one green accent (darkened for text), IBM Plex Sans with JetBrains Mono for display figures, pill-shaped contact buttons.

## Overview

**niklasfauteck.de** is the personal portfolio of Niklas Fauteck — project
manager, digital transformation coach, and AI-assisted developer. The design
philosophy: *a portfolio that is itself the best application piece.*

The site is engineered to demonstrate craft rather than merely describe it.
Every interaction is intentional: the desktop simulator shows systems
thinking, the terminal proves technical depth, the mini-games prove patience.

**Primary audiences:** recruiters and HR professionals, potential coaching
clients looking for a credible digital-transformation partner.

### Abweichungen vom geteilten Fauteck-Design-System

Das geteilte System (Wiki „Fauteck Design-System (geteilt)") beschreibt die
Apps der Familie. Diese Seite ist keine App und weicht bewusst ab; die
Begründung je Punkt ist im Wiki noch offen.

| Geteilt | Hier | Wo im Code |
|---|---|---|
| Inter als Hausschrift | IBM Plex Sans, dazu JetBrains Mono für Display-Ziffern | `--font-sans` (`shared.css`), `--font-ui` (`style.css`) |
| Marken-Blau | Grün: `--accent` `#52b788` als Fläche/Rand, `--accent-dark` `#2d7d55` für Text und Buttons | `shared.css` `:root` |
| Button-Radius 8 px | Pill (`9999px`) für die Kontaktknöpfe, 8 px nur im Bestätigungsdialog | `.contact-btn` (`index.html`), `.confirm-btn` |
| Flache Schatten ohne Hover-Lift | Karten heben sich beim Hover an (`translateY(-2px)` u. a.) | `.card`, `.post-item`, `.expertise-card`, `.project-card` |
| Card-Radius 12 px | 12 px auf der Startseite, 10 px in Blog und CV | `.card` vs. `.post-item`, `.project-card` |
| Breakpoints 992 / 768 / 576 px | Content-Layer vor allem 968 / 600 px, OS-Layer 768 px | siehe *Responsive Behavior* |
| Seitenleiste, untere Navigation, FAB | gibt es nicht — obere Navigation, mobil als Klappmenü | `components.js`, `shared.css` |

---

## Colors

The palette is split across two rendering layers that never coexist on screen.

### NiklasOS layer (dark)
The OS layer targets `≥ 768 px` viewports. Deep near-black surfaces
(`#0c1218`) create a focused, immersive workspace. The single accent
`#52b788` (forest green) is used for focus rings, active window borders,
terminal prompt, and progress indicators — enough to guide the eye without
decorating.

Terminal semantics reuse the accent as `success`, supplemented by
`#ff7b72` (error), `#e3b341` (warning), and `#79c0ff` (info) — a palette
intentionally close to GitHub's dark-mode syntax colors so developers feel
at home.

Muted text has one token per ground: `os-text-muted` (`#5c6778`) on the
light window bodies, `os-text-dim` (`#8b949e`) on dark grounds (boot screen,
games, dark app surfaces). White text on dark grounds goes no lower than
`rgba(255,255,255,0.5)` (0.6 on the lighter panels); the old 0.3–0.4
reached only 2.2–3.8:1.

On a green surface (`#52b788`: badges, the active taskbar tile) text and
icons are dark (`os-text-primary`, 6.7:1), never white (2.5:1).

Traffic-light window buttons (`#ff6058` / `#febc2e` / `#28c840`) follow the
macOS convention; they are purely decorative on this Linux-themed UI, which
is part of the joke.

### Content layer (light)
The content layer (`shared.css`) serves `/full/`, `/blog/`, and the root hub
on all viewports that load those pages. White surfaces with `#F8F9FA`
alternates keep the CV readable in ambient light. The accent stays in the
brand green of the OS layer (`#52b788`). On white it only works as a surface
or border: text and buttons with white labels use `content-accent-dark`
(`#2d7d55`, 5.0:1), focus rings use `content-accent-focus` (`#2d6a4f`).
On the green tint `rgba(82,183,136,0.12)` (project results in `/full/`)
`#2d7d55` drops to 4.3:1 — text there uses `content-accent-focus` (5.5:1).
Icons on a `#52b788` tile are dark (`content-primary`), not white.

### Semantic color roles
| Token | Hex | Role |
|-------|-----|------|
| `os-status-success` | `#52b788` | Confirmation, completion |
| `os-status-error` | `#ff7b72` | Failures, destructive actions |
| `os-status-warning` | `#e3b341` | Degraded state, caution |
| `os-status-info` | `#79c0ff` | Neutral information, links |

---

## Typography

Two typefaces cover every use case:

**IBM Plex Sans** — humanist sans-serif, used for all UI chrome, labels, body
copy, and navigation. Friendly but precise; works at 10 px captions and 24 px
headings without adjustment.

**JetBrains Mono** — monospaced, used for the terminal, code snippets, and
— deliberately — for all large display numbers (clock, lock-screen countdown,
loading counter). The monospaced rhythm makes oversized numerals feel like
system readouts rather than decorative headings.

Display sizes (`2xl`, `3xl`, `display`) always use `weight: 300` (light) to
counteract the visual mass at large sizes. Tight `letter-spacing: 2px` adds a
broadcast-style cadence.

---

## Layout

A simple 8-point base grid. The panel height (44 px) and the primary spacing
steps (8, 16, 24, 32, 48 px) all land on multiples of 4. Exceptions (`12 px`
gap, `60 px` section padding) are used sparingly for optical corrections.

**Breakpoints:** the OS layer has a single split at `768 px`. Below that
threshold the desktop UI is hidden entirely and the mobile interface renders
instead — these are two separate UIs, not a responsive adaptation of one. The
content layer is responsive in the usual sense and switches at other widths;
see *Responsive Behavior*.

---

## Elevation & Depth

Five shadow levels create a clear hierarchy. Levels 1–3 are general-purpose;
levels 4–5 are exclusive to the window manager.

| Level | Use case |
|-------|---------|
| 1 | Small OS surfaces (the content layer uses `content-1`–`content-3`, see below) |
| 2 | Desktop icons, tooltips |
| 3 | Context menus, dropdowns |
| 4 | Inactive window |
| 5 | Active (focused) window — accent border replaces neutral |
| `modal` | Full-screen overlays (login, lock screen) |

The accent-colored border on level 5 (`0 0 0 1.5px #52b788`) is the only
place the accent color appears on a shadow — it doubles as a focus indicator
for the window system.

**Two shadow families, not one.** The `1`–`5` levels are black
(`rgba(0,0,0,…)`) because the OS layer sits on `#0c1218` — on a near-black
ground a tinted shadow is invisible, and a hue would only fight the surface.
The content layer is white, and there a neutral grey shadow reads as foreign
next to a green-accented page. Its `content-*` levels therefore use
`rgba(9,46,30,…)` — `os-accent-dark` pushed further down. Same geometry,
different hue; pick the family that matches the layer, never a bare
`rgba(0,0,0,…)` in `shared.css`.

Pure `#000` remains correct in exactly three places, all in the OS layer:
the lock screen, the screen-off state, and the Pong canvas. There black is
the statement, not a default.

---

## Shapes

Corner radii follow the perceived size of the element: small controls get
`sm` (4 px) or `md` (6 px), application windows get `xl` (10 px), badges get
`pill` (9999 px). The consistent use of `circle` (50 %) for avatars and
status dots signals "person or live data" across both layers.

**The scale is closed.** There is no 3 px and no 5 px — at these sizes the
difference to 4 px or 6 px is not perceivable, so an off-scale value buys
nothing and costs the scale its meaning. `scripts/guard.mjs` enforces this;
a new radius value fails the build rather than quietly widening the set.

The three large steps (`3xl`–`5xl`) were added rather than snapped away. The
audit counted only 3 px and 5 px as off-scale, but the CSS also carried 7, 9,
13, 14, 15, 18, 20 and 24 px. The small ones snapped to their neighbours — a
1–2 px move nobody can see. The large ones are real: the simulated phone
frame, its chat bubbles and its full-bleed panels need radii above 12 px, and
a scale that stops there forces every one of them off it. A scale you cannot
follow does not get followed.

---

## Motion

Motion is used functionally, not decoratively. Three principles:

1. **Instant feedback** (100–150 ms): button states, menu highlights,
   icon hover lifts. The user should never wait for a UI response.
2. **Contextual transitions** (200–300 ms): sidebar widths, panel reveals,
   progress bars. Long enough to communicate change, short enough not to
   feel sluggish.
3. **Expressive entrances** (220 ms, `snap` easing): window open animation
   uses `cubic-bezier(0.34, 1.56, 0.64, 1)` — a subtle overshoot that
   mimics a physical object landing. Used only for the window open; the
   close is a plain `ease` fade to avoid the bounce feeling when dismissing.

4. **Slow fades** (400 ms, `slowest`): screen-level opacity changes —
   login and lock screen appearing, achievement toasts sliding in. The only
   tier where the user is meant to notice the transition itself.

`prefers-reduced-motion` must disable all transitions and animations.

`slowest` was added to the scale rather than retiming the CSS: 400 ms was
already the most-used duration outside the scale, in six places, and all six
are screen-level fades. A duration that is used deliberately and repeatedly
belongs in the scale — the scale describing four tiers it does not have was
the actual error. `scripts/guard.mjs` enforces the closed set.

---

## Components

### Window
The core UI primitive of NiklasOS. Windows are draggable and resizable.
The active window receives `elevation.5` (accent border) and a stronger
drop shadow. The titlebar uses green-tinted dark surfaces to tie back to
the accent without painting every pixel green.

### Terminal
Hosted inside a Window. Font is `JetBrains Mono` at 13 px, background is
the deepest surface color (`#0d1117`) to distinguish it from window body.
Command output uses semantic colors: prompts in `os-accent`, paths in
`os-status-info`, errors in `os-status-error`.

### Panel / Taskbar
44 px tall, near-opaque dark glass (`rgba(10,14,22,0.97)`), pinned to the
viewport bottom at `z-index.panel` (1000). No blur effect — performance on
low-end devices matters more than the glassmorphism aesthetic.

### Desktop icons
80 px wide tiles (`lg` radius) with a centered 52×52 px icon plate
(`.icon-wrap`, `2xl` radius, `elevation.2`). A `translateY(-2px)` lift on the
plate plus a larger shadow on hover gives tactile feedback without animation
complexity. Keyboard focus tints the tile and shows `focus-ring-os`.

### Context menu
Its own green-tinted near-black (`#131d15`), a step lighter than the panel so
it separates from the desktop. `border-radius: lg` (8 px) and a green-tinted
border tie it to the OS accent. Items transition
background in `instant` (100 ms) to feel snappy.

### Focus & interaction states

#### Focus ring

WCAG 2.2, SC 1.4.11 (Non-text Contrast) requires a focus indicator to reach
**3:1** against its background. One value cannot serve both layers, so there
are two:

| Token | Value | On | Contrast |
|---|---|---|---|
| `focus-ring-content` | `3px solid #2d6a4f`, offset 2 px | white (`content-bg`) | 6.4:1 |
| `focus-ring-os` | `3px solid #74c69d`, offset 2 px | `#0c1218` | 9.2:1 |
| `focus-ring-os-window` | `#74c69d` → `#368d63` inside window bodies | white / `#e0e0e0` / `#0d1117` / `#2b2b4f` | 4.1 / 3.1 / 4.6 / 3.3:1 |

Inside app windows the ground flips between light and dark from app to app;
`#74c69d` dropped to 1.9:1 on the light bodies. `--focus-ring-win` is the
one green that holds 3:1 on both sides. The Home Assistant header and sidebar
(brand blue) use a white ring (5.8:1).

Hover never lightens a dark button behind white text: `--accent` there drops
to 2.5:1. Hover darkens instead (`color-mix(in srgb, var(--accent-dark) 80%, #000)`).

Both are `outline`, not `box-shadow`. Eleven components in `style.css` set
their own `box-shadow`, and a shadow-based ring at equal specificity either
loses to them or replaces the component's shadow while focused. `outline`
occupies a property nothing else uses, so the ring cannot be clobbered — and
it no longer needs the `border-radius: inherit` workaround the shadow ring
required.

The obvious candidate — the brand green `#52b788` at full opacity — reaches
only **2.5:1** on white and fails; on the dark OS ground the same green
reaches 7.6:1 and would pass. The previous single value
`rgba(82,183,136,0.25)` reached 1.2:1 on white and 1.6:1 on the desktop:
it failed on both. Both replacements are existing palette tokens
(`os-accent-dark`, `os-accent-light`) — no new color enters the system.

`outline: none` is only permissible where a `:focus-visible` rule in the
same file replaces the ring. In `style.css` the global rule at the top of
the file provides it; a component that removes the outline without offering
a substitute is a defect, not a style.

#### Press feedback

Every interactive element gives a press response — on touch there is no
hover, so without `:active` a tap has no feedback at all. The gesture is
`transform: translateY(1px)` over `instant` (100 ms), in both layers.

`scale()` was considered and rejected: on wide buttons it visibly frays the
edge, and the amount of movement depends on the element's width, so the same
gesture feels different in different places. A 1 px drop reads the same
everywhere.

#### Numerals

Anything that updates in place — clock, counters, percentages, progress
readouts — sets `font-variant-numeric: tabular-nums`. Proportional digits
change width between `1` and `8`, so an updating number visibly jitters.

---

## Responsive Behavior

Zwei Schichten, zwei Arten von „responsive": Der Content-Layer passt **ein**
Layout an, der OS-Layer **tauscht** die Oberfläche bei 768 px komplett aus.

### Content-Layer (`shared.css`, `blog/blog.css`, Seiten-`<style>`)

| Breite | Wo | Verhalten |
|---|---|---|
| > 968 px | `shared.css` | Navigation als Zeile (`nav ul`, `gap: 3rem`), Inhalt in `.nav-inner` bis 1200 px |
| ≤ 968 px | `shared.css` | `nav ul` verschwindet, `.mobile-toggle` (echter `<button>`, 44 × 44 px, `aria-expanded`) klappt die Liste als Spalte unter der Leiste auf |
| ≤ 968 px | `full/index.html` | Projektkarten einspaltig, kleineres Kopf-Foto |
| ≤ 768 px | `blog/blog.css` | `.blog-layout` verliert die 220-px-Seitenleiste, eine Spalte |
| ≤ 700 px | `blog/blog.css` | Vor/Zurück-Navigation unter Beiträgen einspaltig |
| ≤ 640 px | `full/index.html` | engere Abschnitts-Innenabstände |
| ≤ 600 px | `shared.css`, `index.html`, `kontakt.html`, `impressum.html`, `blog/blog.css` | Navigation mit 1,5 rem Rand; Kartenraster und Kontaktknöpfe einspaltig; kleinere Überschrift |
| ≤ 560 px | `blog/blog.css` | Bildergalerie einspaltig, Lightbox-Pfeile nach unten |

- Lesebreite: `.container` mit `max-width: 820px` (Startseite, CV), im Blog 740 px unter 768 px.
- **Touch-Ziele mindestens 44 px**: `.mobile-toggle`, `.contact-btn`, `.contact-link` setzen das ausdrücklich. Eine neue Schaltfläche tut es auch.
- Es gibt **keine** Seitenleiste, keine untere Navigation und keinen FAB — die App-Anatomie des geteilten Systems gilt hier nicht.
- Druck: `@media print` in `shared.css` blendet Navigation, Footer und Overlays aus und klappt eingeklappte CV-Abschnitte auf.
- Die Werte sind gewachsen, nicht gesetzt: 968 / 768 / 700 / 640 / 600 / 560 px. Wer einen neuen Umbruch braucht, nimmt **968 oder 600**, die beiden, die `shared.css` vorgibt.

### OS-Layer (`style.css`, `script.js`)

| Breite | Verhalten |
|---|---|
| ≥ 768 px | Desktop: `#desktop`, `#windows-layer`, `#taskbar`, Anmeldebildschirm |
| < 768 px | Telefon-Simulation: `#mobile-home`, `#mobile-window`, Sperrbildschirm; Desktop, Fenster und Taskleiste sind `display: none` |

- Die CSS schaltet per Media-Query (`max-width: 767px` / `min-width: 768px`), einzelne Apps entscheiden in `script.js` beim Aufbau selbst (`window.innerWidth < 768`) und haben eine eigene `build…Mobile`-Fassung.
- Eingabefelder im mobilen Fenster haben 16 px Schrift (`#mob-win-body .term-input`), damit iOS beim Fokus nicht zoomt.
- Die Grenze steht im YAML-Kopf (`breakpoints`) und gilt nur für diese Schicht.

---

## Do's and Don'ts

**Do** use `os-accent` exclusively for interactive affordances in the OS
layer (focus rings, active borders, progress fills). Avoid using it purely
decoratively — every green pixel should answer the question "can I interact
with this?"

**Do** keep the OS layer completely dark. No light surfaces inside `os/`.

**Don't** reference OS-layer variables (`style.css`) from content-layer pages
or vice versa. Content pages use the `--accent*` variables from `shared.css`.
Both layers share the brand green, so values may match — the variables stay
separate so either layer can change without touching the other.

**Don't** animate elements that are off-screen or hidden. Respect
`prefers-reduced-motion` with one media query block per CSS file
(`shared.css`, `style.css`, `blog/blog.css` each have exactly one).

**Do** use `JetBrains Mono` only for terminal output, code, and display
numerals. Body copy in a mono font degrades readability.

**Don't** add new z-index values ad hoc. Use the defined scale; if a new
layer is genuinely needed, add it to `z-index` in this file first.

**Do** expect literal hex values inside the OS layer's simulated apps.
`style.css` carries roughly 640 hex literals against 260 `var()` uses, and
that ratio is deliberate, not drift: the layer contains some fifty simulated
applications — a terminal, a file manager, a Confluence clone, two games —
and each one imitates the palette of the thing it imitates. Forcing them
onto the site's 30 tokens would erase the joke. The tokens in `:root` govern
the desktop itself: surfaces, panel, window chrome, accent, focus. Anything
inside an app window is that app's costume.

The boundary is testable: a hex literal in `shared.css` is a defect, because
the content layer has no costumes. `scripts/guard.mjs` checks that file, not
`style.css`.

**Don't** let a costume excuse low contrast. An app may imitate the look of
Outlook or Teams, but its text still needs 4.5:1: pick the darker step of the
same hue (`#106ebe` instead of `#0078d4` on light grey, `-700` instead of
`-500` for coloured status text, `-600`/`-700` behind white avatar
initials). Exempt are only logotypes (the Google Photos wordmark), emoji,
disabled controls and purely decorative graphics next to a text label.

**Do** keep the showcase pages in `design/` free of copied values.
`os-kit.html` and `mobile-kit.html` load `style.css` and map their
`--os-*` names onto its tokens; `form-states.html` and `blog-post.html` load
`shared.css`. A new kit does the same.

---

## Agent Prompt Guide

Kurzfassung für Coding-Agenten. Die Werte stehen im YAML-Kopf oben und im
`:root` von `shared.css` (Content-Layer) bzw. `style.css` (OS-Layer); hier
steht nur, **welchen Baustein** man nimmt. Zuerst klären, welche Schicht
betroffen ist: Seiten unter `/`, `/full/`, `/blog/` sind Content-Layer,
`/os/` ist der OS-Layer. Die beiden teilen keine Variablen.

### Bausteine statt eigener Optik

| Wenn du … baust | nimm | nicht |
|---|---|---|
| eine neue Content-Seite | das Gerüst von `kontakt.html`: `fonts/fonts.css` + `shared.css`, Skip-Link `.sr-only.sr-only-focusable`, Platzhalter `#shared-nav`, `#shared-footer` (mit statischer Fassung), `#shared-overlays`, dann `components.js` **vor** `shared.js` | eigene Navigation oder eigenen Footer im Markup; `aria-current` von Hand (setzt `components.js`) |
| eine Textfarbe | `--text`, `--text-secondary`, für Grün `--accent-dark` (auf grüner Tönung `--accent-focus`) | `--accent` als Textfarbe (2,5:1 auf Weiß); Hex in `shared.css` (`guard: farbe`) |
| ein Icon | `currentColor` mit `--accent-dark`; auf einer `--accent`-Kachel dunkel (`--primary`) | Weiß oder `--accent` als Strich auf Weiß bzw. Grün (2,4–2,5:1) |
| eine grüne Fläche oder einen Rand | `--accent` | `--accent-dark` als Fläche hinter grünem Text |
| einen Schatten im Content-Layer | `--shadow-1` … `--shadow-3`, `--shadow-modal` | `rgba(0,0,0,…)` (`guard: schatten`) |
| einen Knopf | die Klasse der Seite: `.contact-btn` + `.contact-primary`/`.contact-secondary` (`index.html`), `.btn.btn-primary` (`kontakt.html`); im Dialog `.confirm-btn-ok`/`.confirm-btn-cancel` (`shared.css`) | eine weitere Kopie in einer neuen Seite — dann den Knopf erst nach `shared.css` heben |
| eine Karte | `.card` (Startseite, 12 px) oder `.post-item` (Blog, 10 px) | `div` mit eigenem Schatten und eigenem Radius |
| einen Link zu OS oder Academy | `data-overlay="os"` bzw. `data-overlay="academy"` — `shared.js` öffnet den Bestätigungsdialog | ein eigenes Modal |
| Tastaturfokus | nichts: `:focus-visible` in `shared.css` bzw. am Ende von `style.css` | `outline: none` ohne Ersatz; ein eigenes `outline` auf `:focus` (schlägt den Ring per Spezifität) |
| Druck-Rückmeldung | `transform: var(--press-shift)` über `instant`, Selektor in die Liste in `shared.css` aufnehmen | `scale()` |
| Ziffern, die sich ändern | `.tabular`, `<time>`, `<output>` (`tabular-nums`) | proportionale Ziffern |
| Inhalt eines OS-Fensters | `.btn-primary` / `.btn-ghost`, `--text-primary` / `--text-secondary` / `--text-muted` auf `--win-body`; gedämpft auf dunklem Grund `--text-dim` | OS-Variablen in Content-Seiten oder umgekehrt; `#666`/`#6b7280` oder Weiß unter 0,5 Deckkraft auf Dunkel |
| eine neue Ebene, einen Radius, eine Dauer | zuerst im YAML-Kopf (`z-index`, `rounded`, `animation`), dann in der CSS | einen Wert außerhalb der Skala (`guard: z-index`, `radien`, `motion`) |
| einen Blogbeitrag | `blog/<slug>.md` + `node scripts/build.mjs` | die abgeleiteten Dateien von Hand (`posts.json`, `feed.xml`, `sitemap.xml`, `blog/<slug>.html`) |

### Regeln in einem Satz

1. **Erst die Schicht bestimmen:** Content-Layer arbeitet mit `shared.css`, OS-Layer mit `style.css` — keine Variable wandert über die Grenze.
2. **Grün hat zwei Rollen:** `#52b788` nur als Fläche oder Rand, Text und Buttons mit weißer Schrift in `--accent-dark` (5,0:1). **Weiß nie auf `#52b788`** (2,5:1) — weder Text noch Icon; auf der grünen Fläche ist die Schrift dunkel.
3. **Kontrast nachrechnen, nicht schätzen:** Text 4,5:1 gegen die Fläche, auf der er steht (Seitengrund ist `--bg-light`, nicht Weiß), Grafik und Fokus-Ring 3:1.
4. **Keine Hex-Werte im Content-Layer** außerhalb von `:root`; im OS-Layer sind sie nur im „Kostüm" einer simulierten App erlaubt.
5. **Radien, Dauern und Ebenen nur aus der Skala** im YAML-Kopf; `npm run check` prüft das.
6. **Der Fokus-Ring ist global** und ein `outline` — keine Komponente setzt ihn neu oder entfernt ihn ohne Ersatz.
7. **Touch-Ziele mindestens 44 px**, Umbrüche im Content-Layer bei 968 oder 600 px, der OS-Layer tauscht bei 768 px die Oberfläche.
8. **Bewegung nur über die Dauer-Skala**, und jede CSS-Datei hat genau einen `prefers-reduced-motion`-Block.

### Prompt-Bausteine

> *„Neue Content-Seite nach dem Gerüst von `kontakt.html`: Navigation, Footer und Overlays über `components.js`, Farben nur über die Variablen aus `shared.css`, Kontrast gegen `--bg-light` prüfen; danach `npm run check`."*

> *„Im OS-Layer: Inhalt des Fensters mit `.btn-primary`/`.btn-ghost` und den `--text-*`-Variablen auf `--win-body`; keine Content-Variablen, kein eigener Fokus-Stil."*

> *„Neuer Radius, neue Dauer oder neue Ebene? Erst im YAML-Kopf von DESIGN.md eintragen und begründen, dann in der CSS verwenden — nie umgekehrt."*

### Sichtprüfung

`npm run vorschau` (oder `node scripts/design-vorschau.mjs`) schreibt die
Vorschau nach `.vorschau/` und liefert sie unter
`http://127.0.0.1:4321/.vorschau/` aus: links der Content-Layer (hell), rechts
der OS-Layer (dunkel). Farben samt Kontrast gegen die Flächen der Schicht,
Schatten, Radien und die übrigen `:root`-Tokens werden zur Laufzeit aus der
echten CSS gelesen; Knöpfe, Karten, Beitragszeile, Desktop-Icon und
Kontextmenü sind aus den echten Seiten ausgeschnitten. Einen Dunkelmodus hat
der Content-Layer nicht. Der Ordner `.vorschau/` steht in `.gitignore` und
wird deshalb von GitHub Pages nie veröffentlicht; `--nur-schreiben` erzeugt
die Dateien ohne Server, `PORT=…` wählt einen anderen Port.
