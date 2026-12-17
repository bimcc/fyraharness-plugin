---
name: daily-morning-brief
description: Use when the user asks to prepare, inspect, or generate a 3-slide daily engineering morning brief / standup PPT (`fyra.deck.v1`) in FyraX / DeepSeek Harness using the `morning_brief_*` tools.
---

# Daily Morning Brief Workflow

Use the three local deck tools exposed by `@bimcc/fyra-plugin-morning-brief` to prepare fast, focused 3-slide morning standup briefings.

## Available Tools

1. `morning_brief_list`: List locally saved morning brief decks (`id`, `title`, `period`, `healthScore`, `provenanceMode`, `slideCount`, `updatedAt`).
2. `morning_brief_read`: Read the full `fyra.deck.v1` JSON of a saved morning brief by `deck_id` (or omit `deck_id` for the latest).
3. `morning_brief_generate`: Generate and locally save a 3-slide morning brief (`cover`, `kpi-grid`, `risk-matrix`) from today's structured `todos`, `notifications`, `recentItems`, and `apps`.

## Guardrails

- **3-minute standup focus**: Keep every highlight concise and actionable; prioritize P0/P1 blockers with named owners and same-day cutoff times.
- **No fabricated numbers**: Only report counts, statuses, and blockers explicitly supplied by the user or workspace context; preserve `template-draft` labeling when live telemetry is absent.
- **Local storage only**: Tools mutate only the local profile brief store and never touch external business systems (`canApply: false` for external systems).
