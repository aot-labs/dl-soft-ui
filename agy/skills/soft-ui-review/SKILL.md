---
name: soft-ui-review
description: >-
  Audit and polish an existing interface against the DL Soft UI system:
  check the one-light-source depth model, sage palette and accent budget,
  radius scale, Geist type scale, component states, dark mode, mobile
  reflow, reduced-motion and forced-colors, then fix drift. Use for
  "review giao diện Soft UI", "kiểm tra UI đã đúng style chưa", design
  QA or polishing a screen that should look Soft UI. Criteria are in
  the parent soft-ui skill's references/checklist.md.
---

# Soft UI review

Judge the screen as rendered, not as coded. Screenshot (or ask for
screenshots) light + dark at 1440×900 and 390×844, then work through
`../soft-ui/references/checklist.md` section by section.

## Fast drift scan

Run the parent skill's checker on the project's styles:

```bash
node ../soft-ui/scripts/check-soft-ui.mjs <project-path>
```

It flags pure white/black surfaces, hard-coded palette hexes outside a
token file, single-direction black shadows, and missing
focus-visible / reduced-motion / forced-colors handling. Treat output
as leads, verify each in context — a `#fff` on primary-button text is
correct; a `#fff` card is drift.

## The five usual failures

1. **Flat cards** — white fill + grey border instead of raised gradient
   edge + paired shadow. Fix: `--raised-background` +
   `--workspace-shadow`, transparent border.
2. **Accent flood** — accent sidebar/header/large fills. Fix: neutrals
   carry the screen; accent returns to action/active/focus only.
3. **One radius** — panel, card and button all 12px (or all 24px).
   Fix: radius scale panel > card > sheet > stat > control > input.
4. **Inputs raised, buttons flat** — affordance depth inverted.
   Fix: typeable = recessed well, pressable = raised, pressed flips.
5. **Dark mode as inversion** — pure black panel, white shadows,
   unreadable muted text. Fix: use the dark token set wholesale
   (blue-grey rims, lighter accent, glow highlight).

Also check: chart palette muted, numbers tabular, icon style uniform
18px line, empty/loading/error states exist and are in-system, mobile
is a reflow (bottom dock, stacked stats, scrolling table) not a
squeezed desktop.

## Reporting

Report findings grouped by checklist section, each with the element,
what's off-system, and the token/recipe that fixes it. If asked to
fix, apply the smallest change that restores the system (tokens first,
then component recipes, then layout) and re-screenshot to confirm.
