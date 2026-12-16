---
name: soft-ui-components
description: >-
  Build Soft UI components and flows: raised buttons and icon buttons,
  recessed inputs/selects/search wells, switches, tone badges, view
  tabs, data tables with person cells and pagination, form sheets with
  sticky summary, dialogs, popovers, toasts, empty states and skeletons,
  login cards and settings rows — in the DL Soft UI raised/recessed
  style. Use when adding or restyling components, forms, modals or
  tables "kiểu Soft UI". Tokens and recipes are in the parent soft-ui
  skill's references.
---

# Soft UI components

Recipes: `../soft-ui/references/components.css` (copy or adapt into the
project's component layer). Rules that make them read as Soft UI:

## Depth by affordance

- **Raised** (`--raised-background` + `--button-shadow`): buttons,
  icon buttons, cards, badges, pills, popovers, toasts.
- **Recessed** (`--recessed-background` + `--inset-shadow`): inputs,
  selects, textareas, search wells, switch tracks, quantity steppers,
  selected nav/tab sockets, skeleton blocks.
- Press flips depth: `:active` scales .97 and swaps to inset shadow;
  `aria-pressed="true"` stays recessed with accent icon.

## Component notes

- **Buttons**: 40px, radius 12, 550 weight; primary is the accent
  gradient face with light/shade edge, 600 weight; danger is danger
  tint + danger ink (not a red fill); ghost is transparent until hover.
  Small = 32px/radius 10. Disabled = 45% opacity, no shadow.
- **Fields**: label 12px/650 above, recessed well 43px radius 11,
  13px text, muted placeholder; focus = accent border + 2px glow ring
  over the inset shadow; invalid = danger rim (`:user-invalid`);
  hint 11px muted; error = danger tint box, `role="alert"`.
- **Selects**: recessed like inputs, custom chevron, never the native
  chrome on a flat box. Long option lists get a popover menu instead.
- **Switch**: recessed track, raised thumb; on = accent face, thumb
  slides 16px. Always paired with a text label.
- **Badges**: pill, 11.5px/630, tone tint + deep ink
  (info/success/warning/danger/violet). Status text, not decoration.
- **Tabs**: quiet muted pills; selected = raised pill + accent text.
- **Table**: raised shell, 48px header, hairline rows, hover/selected
  tints, avatar+name+email person cell, tone badge status, tabular
  right-aligned numbers, circular row-action icon buttons, footer
  page-count chip + pagination. Empty/loading states inside the shell.
- **Form sheets**: 18px radius, section head (recessed icon square +
  14px title + 11px caption), 2-col field grid; sticky summary sheet
  with 34px tabular total and full-width primary for checkout-like flows.
- **Dialog**: native `<dialog>`, overlay surface, 20px radius, scrim,
  tone emblem socket for destructive confirms, actions right, primary
  last. **Popover**: overlay surface, 14px radius, origin-aware
  230ms entrance. **Toast**: bottom-right overlay pill, one line.
- **Login card**: raised ~420px, radius ~26, recessed wells,
  show/hide password, remember switch, 44px full-width primary,
  circular theme toggle in the card corner.
- **Settings rows**: label + caption left, control right, hairlines;
  accent/theme pickers as raised pills with `aria-pressed`.

## Accessibility floor

Focus-visible ring on everything interactive; labels on fields;
`aria-selected`/`aria-current`/`aria-pressed` carry state (depth is
never the only signal); icon-only buttons get `aria-label`; coarse
pointers get ≥40px targets; reduced-motion and forced-colors handled
in the recipes — keep those blocks when adapting.
