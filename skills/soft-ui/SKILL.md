---
name: soft-ui
description: >-
  Design and build interfaces in the DL Soft UI style — soft neumorphic
  surfaces lit from one upper-left light source, raised cards and recessed
  input wells on a sage-grey canvas, a floating panel with an icon dock,
  Geist typography, light/dark themes with muted slate/cyan/violet accents.
  Use when the user asks for a Soft UI / soft-ui / neumorphism interface,
  a dashboard, admin panel, CRM, settings or login screen in this style,
  or says "giao diện Soft UI", "thiết kế UI mềm", "làm dashboard kiểu
  DL SoftUI", "áp style Soft UI". Covers new pages, restyling existing
  screens, and adapting the system to React/Vue/Svelte/Tailwind/plain CSS.
---

# Soft UI

Build interfaces that look like the DL SoftUI Dashboard (original UI
design by drakele.com): calm, dense,
softly sculpted. The whole system follows from one idea — **one
upper-left light source** — so raised things catch light on their
top-left edge and cast a paired shade/highlight shadow, while recessed
things (inputs, wells, selected sockets) invert that.

## Read first

- `references/design-system.md` — the rules and anti-patterns.
- `references/tokens.css` — copy into the project (or map onto its token
  layer). Never hard-code the hex values in components.
- `references/components.css` — core component recipes (buttons, fields,
  badges, tables, dialog, toast, dial, stat rows).
- `references/patterns.md` — shell, overview, list, form, login,
  settings and mobile composition.
- `references/checklist.md` — run before calling a screen done.
- `assets/starter/` — a working shell page (dock + panel + KPI + chart +
  table) to start from or compare against.

Sibling skills: `soft-ui-dashboard` (shell/overview/list pages),
`soft-ui-components` (forms, dialogs, tables, feedback),
`soft-ui-theme` (tokens, dark mode, accent, Tailwind mapping),
`soft-ui-review` (audit an existing screen against the system).

## Workflow

1. **Inspect the project first.** Stack, existing tokens/components,
   icon set, font loading. Reuse its primitives and re-skin them;
   do not paste a parallel component library next to an existing one.
2. **Land the tokens.** Add `tokens.css` variables (or map them onto
   the project's variables / Tailwind theme — see `soft-ui-theme`).
   Components reference variables only.
3. **Build the shell, then the page** following `patterns.md`: floating
   panel, icon dock, submenu rail, recessed search, account pill —
   simplified deliberately if the app is small, never accidentally.
4. **Compose from components**, keeping the depth budget:
   canvas → panel → card → control. Pressable = raised,
   typeable/selected = recessed.
5. **Design every state**: hover (shadow lift), press (scale .97),
   focus-visible ring, disabled, loading skeleton, empty, error.
6. **Verify visually.** Screenshot light + dark at 1440×900 and
   390×844 (dev server + browser tooling if available) and run
   `references/checklist.md`. Fix depth/color/radius drift before
   reporting done. `scripts/check-soft-ui.mjs <path>` flags common
   drift (pure white/black surfaces, missing focus/reduced-motion).

## Non-negotiables

- No pure white/black surfaces; sage canvas, surfaces step lighter.
- Accent (slate-teal) on small areas only: primary action, active
  state, focus. Never an accent sidebar/header band.
- Radius grows with surface size (panel ~40 → card 20 → control 12 →
  input 11). One radius everywhere reads as generic admin.
- Paired shadows (shade down-right + highlight up-left), tinted, soft.
  Edge = gradient border trick, not a flat 1px border.
- UI text 11–14px, fine Geist weights (550/590/650), one big tight-
  tracked headline, tabular numbers.
- Line icons 18px muted → ink on hover → accent active. No emoji icons.
- Dark mode is its own palette (blue-grey rims, lighter accent), and
  `prefers-reduced-motion` + `forced-colors` are handled, not skipped.

Reply in the user's language; keep code identifiers in English.
