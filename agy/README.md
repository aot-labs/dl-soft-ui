# DL Soft UI for Antigravity

The Antigravity build of **DL Soft UI**: design skills distilled from
the DL SoftUI Dashboard template (original UI design by
[drakele.com](https://drakele.com)) — raised/recessed surfaces under one
upper-left light source, a floating panel with an icon dock, sage
palette, Geist typography, light/dark themes with slate/cyan/violet
accents.

## Install

```text
agy plugin install https://github.com/TanNhatCMS/dl-soft-ui
```

Or clone the repo and point Antigravity at this directory (`agy/`):

```text
git clone https://github.com/TanNhatCMS/dl-soft-ui
agy plugin install ./dl-soft-ui/agy
```

Validate with `agy plugin validate --strict` inside `agy/`.

## Skills

- `soft-ui` — the full system: tokens, components, patterns, checklist,
  starter page.
- `soft-ui-dashboard` — shell, overview, list/report pages, mobile.
- `soft-ui-components` — buttons, fields, tables, dialogs, toasts,
  login, settings.
- `soft-ui-theme` — tokens, dark mode, accents, Tailwind mapping.
- `soft-ui-review` — audit an existing screen against the system.

Plus the `soft-ui-designer` agent and always-on rules in
`rules/AGENTS.md`. The skills are generated copies of the repo-root
`skills/` (run `node scripts/sync-agy.mjs` after editing them) so all
three platforms share one source.

## License

MIT — see `LICENSE` in the repo root, and `NOTICE.md` for provenance.
