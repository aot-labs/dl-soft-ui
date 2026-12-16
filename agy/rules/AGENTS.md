# DL Soft UI — always-on rules

These rules apply whenever this plugin is enabled and the work touches
user-interface design or front-end styling. They do not override a
project's own established design system unless the user asks for
Soft UI.

- One upper-left light source: raised surfaces catch light top-left
  with a paired shade/highlight shadow; recessed surfaces (inputs,
  wells, selected sockets) invert it. No single black drop shadows.
- Pressable = raised, typeable/selected = recessed. Depth budget:
  canvas → panel → card → control.
- Sage-grey neutrals carry the screen; no pure white/black surfaces.
  Accent (slate-teal, or cyan/violet variant) only on the primary
  action, active states and focus — never large background areas.
- Radius grows with surface size: panel ~40, card 20, sheet 18,
  stat 14, button 12, input 11, pills full, nav/avatar circular.
- Geist or system stack; UI text 11–14px, fine weights (550/590/650),
  one big tight-tracked headline, tabular numbers.
- 18px line icons, muted → ink on hover → accent active. No emoji
  as UI icons.
- Every interactive element: hover, press (scale .97), focus-visible
  ring, disabled state. Every data view: loading skeleton, empty
  state, error state — in-system.
- Dark mode uses its own token set (blue-grey rims, lighter accent);
  honor `prefers-reduced-motion` and `forced-colors`.
- Load the `soft-ui` skill for the full system before building;
  verify with light/dark, desktop/mobile screenshots against its
  checklist before calling a screen done.
