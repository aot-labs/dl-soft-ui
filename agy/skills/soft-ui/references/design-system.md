# DL Soft UI — design system

Distilled from the DL SoftUI Dashboard template (sales dashboard: overview,
orders, catalog/inventory, customers, administration, login). Original UI
design by drakele.com (https://drakele.com). This file is
the *why*; `tokens.css` is the values, `components.css` is the recipes,
`patterns.md` is page composition.

## The one idea: one light source

Every surface is lit from the **upper-left**. That single decision generates
the whole look:

- **Raised** surfaces (cards, buttons, pills, the floating panel) have a
  light face (`--face-light` → `--face-shade` at 148°), a bright edge on the
  top-left fading to a shaded edge bottom-right, and a paired shadow:
  soft shade down-right + white highlight up-left.
- **Recessed** surfaces (inputs, search, wells, toggle tracks, the active
  nav socket) invert it: shaded face, dark edge top-left, inset shadow.
- The edge is a 1px transparent border carrying a gradient
  (`padding-box` face over `border-box` edge). A flat `border: 1px solid`
  kills the effect; a heavy border + heavy shadow looks like a sticker.

Rules that follow:

1. Pressable things are raised; typeable things are recessed. A pressed /
   selected control flips to recessed (nav socket, `aria-pressed`, switch
   track) — state is shown by *depth*, not just color.
2. Depth budget per screen: canvas → floating panel → card → control.
   Four levels max. If everything floats, nothing does.
3. Shadows are always paired (shade + highlight) and tinted with the
   surface hue (`--shade` is green-grey, not black). Never a single
   black drop shadow.
4. No pure white or pure black surfaces in light mode; no pure black panel
   in dark mode. The canvas is sage-grey `#e1e5e2`, surfaces step lighter
   toward the user.

## Color

- **Sage-grey neutrals** carry 90% of the screen. Ink `#232b28`, muted
  `#52605a` for secondary text only (labels, captions, placeholders).
- **Accent** is a desaturated slate-teal `#38586b` (variants: cyan
  `#32646c`, violet `#5c4e78`). It appears on the primary action, active
  nav, focus, links and chart main series — small areas only. A screen
  where accent covers >10% is off-system.
- **Semantic tones** are tint + deep ink pairs (info/success/warning/
  danger/violet), used for badges and notices. Never saturated fills with
  white text except the primary action.
- **Dark mode** is not an inversion: canvas `#111110`, blue-grey rims
  (`--edge-light: #4a637c`) so edges read as cool light, accent lightens
  to `#77a9ea` and primary-button ink flips dark. Highlights become a
  faint blue glow instead of white.
- Charts use the muted `--chart-*` palette; gridlines are `--line` dashed,
  axis labels 11px muted, area fill is the series color fading to
  transparent.

## Typography

- Geist variable (weights 100–900); fall back to the system stack. The
  fine weight steps are part of the look: **550** for labels/nav,
  **590** for panel title, **620–650** for headings/badges, **400** body.
  Avoid jumping straight to 700/800 everywhere.
- UI text is small and dense: 11–12px captions, 13px controls/secondary,
  14px body/table. Page headline is the one big thing:
  `clamp(32px, 5vw, 42px)`, weight ~600, letter-spacing ≈ -0.04em.
- Display numbers: weight 540–620, letter-spacing -0.04…-0.06em,
  `font-variant-numeric: tabular-nums` so values don't jitter.
- Eyebrow labels: 10–11px, weight 650, letter-spacing .06em, uppercase,
  muted — used sparingly (card kickers like "FULFILLMENT").

## Shape & spacing

- Radius grows with surface size: panel `clamp(22px,2.6vw,40px)`, card
  20, form sheet 18, stat row 14, button/search 12, input 11, small
  control 10, badge/pill full, nav/avatar/icon-socket circle.
- Gaps cluster at 8/10/12/16/18px; card padding 20–22px; control height
  40–43px (32px small). Density is *calm-dense*: lots of data, but every
  group sits on its own raised surface with air around it.
- Hairlines (`--line`) separate rows inside a surface; surfaces themselves
  are separated by shadow, not borders.

## Iconography

- 18px line icons, ~1.5px stroke, rounded caps, single color: muted at
  rest, ink on hover, accent when active, action-ink on primary.
  Use the project's icon set (Lucide-style) with `currentColor`; do not
  mix filled and outline icons, and never emoji as UI icons.
- Icon sockets (metric icon, form-section icon, nav button) are circles
  or 11px-radius squares with recessed background.

## Motion

- Fast and physical: press scale .97 in 160ms, popovers 230ms
  (fade + translateY(-5px) + scale .965, origin at the trigger corner),
  dialog/toast 260ms. Easing `cubic-bezier(.2,.8,.2,1)` throughout.
- Signature moves worth keeping: the active nav indicator is a raised
  circle that *slides* along the dock; the submenu active pill slides
  between items; theme toggle icon rotates ±26° through a view
  transition; numbers may roll digit-by-digit on change.
- Everything honors `prefers-reduced-motion` and a manual reduced-motion
  setting; `forced-colors` gets real borders (CanvasText/Highlight).

## What breaks it (anti-patterns)

- Glassmorphism blur panels, saturated gradients, neon accents.
- Flat white cards on grey with a 1px grey border (generic admin look).
- Same radius on panel, card and button.
- Accent-colored sidebar / header band.
- Black shadows, or shadow only on one side.
- Bold 700+ body text, large 16–18px UI text, loose marketing spacing
  inside a data screen.
- Emoji or filled-color icons; chart palettes from a default library
  theme (bright blue/orange/green).
