---
name: soft-ui-theme
description: >-
  Apply and customize the DL Soft UI theme: design tokens, light and dark
  palettes, slate/cyan/violet accent variants, Geist typography, mapping
  tokens onto Tailwind CSS variables or an existing design-token layer,
  theme toggle with persistence and no flash of wrong theme. Use for
  "theme Soft UI", "dark mode kiểu Soft UI", "đổi màu accent", wiring
  Soft UI tokens into Tailwind/React/Vue. Token values live in the
  parent soft-ui skill's references/tokens.css.
---

# Soft UI theme

Single source of truth: `../soft-ui/references/tokens.css`. Components
reference variables; re-theming means editing variables, never hunting
hex values in components.

## Applying

1. Copy `tokens.css` into the project's global CSS (or import it before
   component styles). Set `body { background: var(--canvas); color:
   var(--ink); font-family: var(--font-ui) }`.
2. Dark mode = `data-theme="dark"` on `<html>`; accent =
   `data-accent="cyan" | "violet"` (default slate-teal, no attribute).
   Persist both in `localStorage`; set them in a tiny inline script in
   `<head>` before CSS paints to avoid a flash of wrong theme.
3. Theme toggle: circular icon button, sun/moon crossfade with a ±26°
   rotation; use the View Transition API when available
   (`document.startViewTransition`, ~260ms), fall back to instant swap.
   Respect `prefers-color-scheme` for the first visit only.
4. Geist: ship the variable font (OFL) via the project's font pipeline
   (`font-weight: 100 900`, `font-display: swap`) or keep the system
   fallback stack — do not load a lookalike from a random CDN.

## Tailwind mapping

Expose the variables, don't duplicate values:

```css
@import "tailwindcss"; /* v4 */
@theme inline {
  --color-canvas: var(--canvas);
  --color-surface: var(--surface);
  --color-ink: var(--ink);
  --color-muted: var(--muted);
  --color-accent: var(--accent);
  --radius-card: 20px;
  --radius-control: 12px;
  --shadow-button: var(--button-shadow);
  --shadow-workspace: var(--workspace-shadow);
}
```

Then `bg-canvas text-ink rounded-card shadow-workspace`, and keep the
raised/recessed recipes as component classes (`.btn`, `.card`, `.field`
from `components.css`) — gradient-edge backgrounds do not belong in
utility soup. Tailwind v3: same mapping under `theme.extend.colors`
with `var(--…)` values and `darkMode: ['selector', '[data-theme="dark"]']`.

## Customizing without breaking it

- **New accent**: pick a desaturated deep tone for light mode and a
  light pastel of the same hue for dark; set `--accent`,
  `--accent-hover`, `--focus-accent`, `--focus-glow` in both themes.
  Check primary-button text contrast (white on light accent, dark ink
  on dark-mode accent).
- **Warmer/cooler neutrals**: shift the whole sage family together
  (canvas, surface, card, faces, edges, shade tint) keeping the
  lightness steps; changing only the canvas breaks the light model.
- **Density**: scale control height/padding/gaps as a family
  (40–43px controls, 8–18px gaps); keep type at 11–14px.
- Never introduce pure white/black surfaces, saturated semantic fills,
  or a second shadow direction when customizing.
