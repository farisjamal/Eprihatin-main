# e-Prihatin × Earthon — Hybrid Redesign Spec

**Date:** 2026-07-19
**Status:** Approved, implementing

## Goal

Restyle the entire e-Prihatin UTHM welfare-donation app to follow the visual
language of the Earthon Framer template (`earthon.framer.website`) while keeping
all project content, structure, routing, data, and architecture unchanged. This
is a **visual reskin only** — no functional, route, or data-model changes.

## Decisions (locked — revised after visual review)

- **Palette:** Keep e-Prihatin institutional **blue `#0A2FA6`** as the accent
  everywhere the template uses yellow, and **deep navy `#0A1E5C`** for the dark
  sections where the template uses black. Grounds are white / light-gray
  (`#F5F4F1`). Gold kept only as a minor accent. No green, no template yellow.
- **Scope:** Everything — all public pages, admin dashboard, layouts, login,
  error pages.
- **Hero:** Faithful Earthon — **full-bleed campus photo**, floating pill nav on
  top, big rounded-geometric headline overlaid bottom-left, white pill CTA with
  a blue circular arrow, small caption bottom-right.
- **Type:** **Poppins** (rounded geometric, weight 600) for all display
  headings; Inter for body/UI. Playfair serif dropped.
- **Sections (template-faithful):** two-tone mission statement + circle-icon
  pillars + image tiles; gray service cards with blue icon tiles and rotating
  arrow; **dark navy process timeline**; stats band; testimonial cards; **pill
  FAQ accordion** (open item = navy card); photo CTA band; light footer with
  newsletter + link columns.
- **Motion:** Scroll-reveal (fade + lift) on every section via a reusable
  `Reveal` component (IntersectionObserver). The process timeline is
  **scroll-driven**: its connecting line fills and each step activates as it
  passes viewport centre. Respects `prefers-reduced-motion`.

## Design language

Earthon DNA applied: warm cream grounds, big bold sans headlines, very rounded
soft cards (24–32px), fully-rounded pill buttons, small icon "chip" eyebrows,
numbered process steps, generous whitespace, subtle warm borders + soft shadows.
Retire heavy glassmorphism on light sections (keep frosted glass only where it
still reads well, e.g. sticky nav).

## Strategy — token-first

Almost all styling flows from `src/styles/theme.css` (CSS variable tokens +
shared utility classes: `.glass-panel`, `.btn-*`, `.paper-bg`, `.ink-ground`,
badges) plus the two layout components. Reskin the design system first so most of
the 22 pages update automatically; then hand-restyle the high-visibility
surfaces and spot-fix any page that hardcodes the old serif/glass look.

### 1. Tokens & utilities (`theme.css`)

- `--paper` cream `#F7F4EE`; page ground warm off-white `#FBF9F5`; sections
  alternate cream / white.
- Remove `--font-serif` usage from `h1`, `h2`, `.font-display`. Headlines become
  Inter heavy (700–800), tracking `-0.02em`.
- `--radius` 12 → 20px. Cards use ~24px radius.
- New utilities: `.pill-btn` (fully rounded), `.chip-eyebrow` (rounded-full
  tinted badge with icon slot), `.soft-card` (white, 1px warm border, soft
  shadow) as the default light-section card in place of heavy glass.
- Keep blue `#0A2FA6` primary, gold `#F9A825` secondary throughout.

### 2. LandingPage

- Hero → light Earthon layout (see Decisions). Kill dark wash + zoom animation.
- Stats → clean warm stat row / bento (drop heavy glass ticker or lighten it).
- PTj tabs + product cards → soft-cards, pill tabs.
- "Cara Menderma" → Earthon numbered process (big 01–04 numerals).
- Testimonials + CTA → soft cards; keep one deep-blue "ink" CTA band for
  contrast anchor.

### 3. PublicLayout

- Nav: solid cream bar from the top (hero is light now — no transparent-over-
  photo state), blue wordmark, pill "Log Masuk".
- Footer: keep deep-blue ink ground as anchor, rounded tweaks.

### 4. AdminLayout + inner pages

- Sidebar / topbar: warm surface, softer cards, pill active states, less frost.
- Inner admin + public pages inherit new tokens/utilities automatically; spot-
  fix any that hardcode old serif/glass. No logic/route/data changes.

### 5. Motion

Light only (YAGNI): reuse existing `hero-fade-up` for hero items; add one subtle
fade-up-on-scroll utility for sections. No new libraries.

## Non-goals

- No routing, auth, data-model, or component-API changes.
- No new dependencies.
- No green palette / full Earthon color clone.
- No page decomposition or refactor beyond what the reskin needs.

## Success criteria

- App builds clean.
- Landing, public pages, admin, login, error pages all read as one warm
  Earthon-hybrid system: cream grounds, bold sans, rounded soft cards, pill
  buttons, blue+gold identity.
- No serif or heavy-glass holdouts on light surfaces.
- All existing flows still work (visual-only change).
