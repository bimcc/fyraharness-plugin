# Daily Morning Brief (1-Page PPT) (`@bimcc/fyra-plugin-morning-brief`)

Crisp 3-slide daily standup presentation studio for **FyraX** and **DeepSeek Harness (DSH `>=0.3.0-rc.2`)** — align today's top priorities, overdue alerts, and cross-team blockers in 3 minutes.

## Features

- **3-Slide Standup Structure (`fyra.deck.v1`)**
  1. **Cover**: today's standup date, readiness status, and top 3 alignment highlights.
  2. **Readiness & KPI Snapshot**: radial readiness gauge + open tasks, active alerts, online apps, and recent outputs.
  3. **Blockers & Alerts Matrix**: `P0 → P1 → P2` prioritized blockers with clear owners and same-day deadlines.
- **Honest Data Provenance & Zero Blank Screens**
  - Reads signed-in workspace & user identity from `window.fyraxAccount` and gracefully pulls live workbench todos/notifications when reachable.
  - Persists atomically to `.fyrax/plugins/morning-brief/decks.json` with automatic `localStorage` fallback.
  - Never fabricates metrics; unlinked runs are clearly labeled `template-draft`.
- **Fast Present & Export**
  - Defaults to the **Blueprint Blue** engineering theme with instant switching to Executive Slate or Warm Paper.
  - Press `F` to present fullscreen, or export standalone HTML, A4 landscape PDF, or Markdown standup notes.

## DSH AI Agent Tools

All 3 tools operate strictly on the local profile store (`canApply: false` for external systems):

| Tool | Purpose |
| --- | --- |
| `morning_brief_list` | List locally saved morning brief decks. |
| `morning_brief_read` | Read the full `fyra.deck.v1` JSON of a morning brief by `deck_id` (or latest). |
| `morning_brief_generate` | Generate and locally save a fresh 3-slide morning brief from today's tasks and alerts. |

## License

Apache-2.0 — BIMCC FyraX Platform Team
