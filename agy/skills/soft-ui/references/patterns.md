# DL Soft UI — page patterns

Composition recipes from the template. Adapt the content, keep the
geometry and depth order.

## App shell (desktop)

```
┌ canvas (sage) ─────────────────────────────────────────────┐
│  ╭─dock─╮  ╭─ floating panel (radius ~40) ─────────────╮  │
│  │  ◉   │  │ title    ( search well ⌘K )   (account pill)│  │
│  │  ○   │  │ ╭─submenu rail─╮  Headline        [action] │  │
│  │  ○   │  │ │ ▸ current    │  caption · date           │  │
│  │  ○   │  │ │   item       │  ─────────────────────    │  │
│  │  ⚙   │  │ │   item       │  content                  │  │
│  │  ☀   │  │ ╰──────────────╯                           │  │
│  ╰──────╯  ╰────────────────────────────────────────────╯  │
└────────────────────────────────────────────────────────────┘
```

- The whole app is one **floating panel** inset from the viewport
  (`padding: max(20px,3vh) max(20px,3.8vw)`), surface color, huge radius,
  frame shadow. The canvas shows around it — that margin is the brand.
- **Icon dock**: a vertical pill floating left of/overlapping the panel
  edge. 46px circular nav buttons; the active one sits in a raised
  circular indicator that slides between positions, icon turns accent.
  Settings near the bottom, theme toggle last. Labels live in the
  submenu rail, not under dock icons (tooltip/`aria-label` on the dock).
- **Submenu rail**: a recessed well inside the panel's left edge listing
  the current section's pages; current item is a raised pill that slides.
  This replaces a conventional wide sidebar.
- **Top row inside the panel**: page/section title left (18px, 590, with
  small icon), a recessed **search well** center (pill, ⌘K kbd chip),
  a raised **account pill** right (avatar + "Welcome back" caption +
  name + chevron → popover menu).
- Simpler apps may drop the dock and keep panel + rail, or drop the rail
  and widen content — but keep the floating panel and recessed search.

## Overview / dashboard home

- Headline row: big title + caption (`Workspace · date`) left; period
  select (recessed) + primary action right. Hairline under.
- KPI band: one **hero dial** (concentric raised ring, recessed core,
  the single most important number) beside a stack of **stat rows**
  (icon socket + label left, big tabular value + caption right).
  Delta shown as a small tone badge + "vs prior period".
- Below: 2fr chart card + 1fr action/queue card (photo header optional,
  eyebrow, big count, caption, link). Chart card: title, caption,
  view toggle pills, recessed plot well, dashed gridlines, muted series.
- Queue/work links: rows with icon socket, title, meta, chevron; hover
  lifts shadow slightly.

## List / table page

- Toolbar: search field (recessed, grows), filter selects (recessed),
  view tabs (pill group), primary action right.
- Table inside a raised shell; header 48px 550-weight; rows separated by
  hairlines, hover `--hover`, selected `--selected`; person cell =
  avatar + name + email; status = tone badge; numbers right-aligned
  tabular; row actions are circular icon buttons at the end.
- Footer: page-count chip (recessed, tabular) + pagination pills.
  Keep the footer outside the scroll area on full-height lists.
- Always design the empty state (icon socket, strong line, caption,
  action) and the loading skeleton (recessed blocks) — not spinners
  on blank white.

## Form / editor page

- Two columns: form sheets left (18px radius, section head = recessed
  icon square + 14px/700 title + 11px caption), sticky summary sheet
  right (total in 34px tabular, breakdown rows, full-width primary).
- Fields recessed wells, 12px/650 labels above, hints 11px muted,
  errors in danger tint box. Two-column field grid, one column ≤650px.
- Line-item editors: each line separated by hairline, quantity stepper
  is a recessed well with ghost ± buttons, line total right-aligned.

## Login / auth

- Single raised card (~420px, radius 26) centered on bare canvas.
  Title 32px/620 tight tracking, workspace name caption, theme toggle
  as circular icon button top-right of the card.
- Recessed email/password wells, show/hide text button inside password
  field, remember-me switch row, full-width primary (44px).
- Error = danger tint box with `role="alert"`, announced via live region.

## Settings

- Stack of sheets; each row: strong 13px label + 11px caption left,
  control (switch/select/button) right, hairline between rows.
- Accent picker: three raised swatch pills (Slate/Cyan/Violet) with
  `aria-pressed`; theme: light/dark segmented pills.

## Mobile (≤650px)

- Panel fills the screen with smaller radius; dock becomes a **bottom
  pill bar** (circular buttons, active socket), submenu becomes an
  overlay sheet toggled from a circular menu button top-right.
- Search well full-width under the title row; headline 23–32px;
  KPI dial centered, stat rows stack; tables scroll horizontally
  inside their shell (never squeeze columns); touch targets ≥40px.
- Keep the depth language — mobile is the same system, re-flowed,
  not a flat fallback.

## Dialogs & feedback

- Native `<dialog>` styled as overlay surface, 20px radius, overlay
  shadow, scrim `--scrim`; emblem = recessed icon socket tinted by tone
  for destructive confirms; actions right-aligned, primary last.
- Toasts bottom-right, raised overlay pills, icon + one line, auto-expire;
  never toast what a badge/empty state can say in place.
