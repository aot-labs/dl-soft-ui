---
name: soft-ui-dashboard
description: >-
  Build dashboard, admin, CRM and analytics pages in the DL Soft UI style:
  floating panel shell with icon dock and submenu rail, recessed global
  search, account pill, hero KPI dial with stat rows, muted chart cards,
  toolbar + data table + pagination, queue/work-link cards, and the
  mobile bottom-dock reflow. Use for "dashboard Soft UI", "trang quản
  trị", "admin panel mềm", overview/list/report screens in this style.
  Load the parent soft-ui skill's references for tokens and components.
---

# Soft UI dashboard

Page composition for data screens. Tokens, components and the light
model live in the `soft-ui` skill (`references/`); this skill is about
arranging them. Read `../soft-ui/references/patterns.md` first.

## Shell

- Floating panel inset from the viewport with canvas showing around it;
  radius `clamp(22px, 2.6vw, 40px)`, frame shadow.
- Icon dock: vertical pill, 46px circular buttons, active item in a
  raised circular indicator that slides; settings + theme toggle at
  the bottom. `aria-label` + tooltip per button, `aria-selected` state.
- Submenu rail: recessed well inside the panel listing the section's
  pages; current page is a raised pill (`aria-current="page"`).
- Top row: section title (18px/590 + icon), recessed search well with
  ⌘K chip, raised account pill opening a popover menu.
- Small apps: drop the rail or the dock — keep panel + search + depth.

## Overview page

1. Headline row: `clamp(32px,5vw,42px)` title, caption
   (`Workspace · date`), period select + one primary action, hairline.
2. KPI band: hero dial (concentric raised ring, recessed core) for the
   one number that matters + stack of stat rows (icon socket, label,
   tabular value, caption). Delta = tone badge + "vs prior period".
3. Chart card (2fr) + queue/action card (1fr). Chart: recessed plot
   well, dashed `--line` gridlines, muted `--chart-*` series, area
   fade, 11px axis labels, view-toggle pills. Never a default
   chart-library palette.
4. Work links / activity rows: icon socket, title, meta, chevron.

## List / report page

- Toolbar: growing recessed search, recessed filter selects, view
  tabs, primary action. Table in a raised shell (see
  `soft-ui-components` for the table recipe), footer with recessed
  page-count chip + pagination outside the scroll area.
- Filters that change the dataset belong in the toolbar; bulk actions
  appear as a raised bar when rows are selected (`--selected` rows).

## Mobile

≤650px: panel near-full-bleed, dock becomes a bottom pill bar,
submenu becomes an overlay sheet from a circular menu button, search
full-width, KPI dial centered, stat rows stack, tables scroll inside
their shell. Same depth language, targets ≥40px.

## Verify

Screenshot 1440×900 + 390×844, light + dark; run the parent skill's
`references/checklist.md`. The usual failures: flat white cards,
accent overuse, chart palette drift, dock labels crammed under icons.
