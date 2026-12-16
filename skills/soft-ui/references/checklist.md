# Soft UI review checklist

Run before calling a screen done. Screenshot light + dark at
1440×900, 1024×768 and 390×844 and check against this list.

## Light & depth
- [ ] One light source: every shadow falls down-right with a highlight
      up-left; no single black drop shadows.
- [ ] Raised = pressable/floating, recessed = input/well/selected.
      Nothing important is flat with just a border.
- [ ] Depth ≤ 4 levels (canvas → panel → card → control).
- [ ] Edge gradients present (transparent border + padding/border-box),
      not flat 1px borders on cards/buttons.

## Color & type
- [ ] No pure white/black surfaces; canvas sage (light) / near-black
      blue-rimmed (dark).
- [ ] Accent ≤ ~10% of pixels: primary action, active states, focus.
- [ ] Semantic tones are tint+ink pairs; no saturated badge fills.
- [ ] Geist/system stack; UI text 11–14px; one big headline with tight
      tracking; numbers tabular.
- [ ] Muted text only for secondary info; body/labels are ink.

## Shape & layout
- [ ] Radius scale respected (panel > card > sheet > stat > control >
      input); not one radius everywhere.
- [ ] Floating panel with canvas margin on desktop; dock/rail geometry
      or a deliberate simplification of it.
- [ ] Gaps in the 8–18px family; card padding 20–22px; controls 40–43px.

## States & feedback
- [ ] Hover lifts shadow, press scales .97 and/or flips recessed,
      selected/pressed shown by depth + accent.
- [ ] Focus-visible ring on every interactive element (2px + glow).
- [ ] Loading skeleton, empty state, error state designed — in-system.
- [ ] Disabled = 45% opacity, no shadow, not-allowed affordance clear.

## Responsive & accessibility
- [ ] ≤650px: bottom dock or equivalent, single column, table scrolls
      in its shell, targets ≥40px, no horizontal page scroll.
- [ ] Dark theme checked as its own design (rims, accent, chart colors),
      not just inverted.
- [ ] `prefers-reduced-motion` disables press/popover/dialog motion.
- [ ] `forced-colors` keeps borders and selected state visible.
- [ ] Labels on all fields; aria-selected/current on nav & tabs;
      icon-only buttons have aria-labels; contrast of muted text on
      its surface ≥ 4.5:1 for body-size text.
