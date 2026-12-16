---
description: Design or restyle an interface in the DL Soft UI style (dashboard, components, theme, or review)
argument-hint: <what to build or restyle> | review <screen/path>
allowed-tools: Read, Write, Edit, Bash, Glob, Grep
---

# /soft-ui

Entry point for the DL Soft UI design system. Load the **soft-ui**
skill and follow it. Route by the argument:

- `/soft-ui <task>` — build or restyle the described screen. Use
  `soft-ui-dashboard` for shell/overview/list pages,
  `soft-ui-components` for forms/dialogs/tables, `soft-ui-theme`
  when tokens/dark mode/accent are the work.
- `/soft-ui review <screen or path>` — audit against the system with
  the `soft-ui-review` skill; fix only if the user asks.

Always: inspect the project's stack and existing components first,
land tokens before components, design loading/empty/error states,
and verify with screenshots (light + dark, desktop + mobile) against
the soft-ui checklist before reporting done.
