# Engineering Weekly Report (PPT Studio) (`@bimcc/fyra-plugin-weekly-report`)

Executive Keynote/PPT-style 16:9 Engineering Weekly Report workspace for **FyraX** and **DeepSeek Harness (DSH `>=0.3.0-rc.2`)**. Sync workspace KPIs, milestones, and risk alerts, edit inline, polish with FyraX AI, present fullscreen, and export standalone HTML or A4 landscape PDF.

## Features

- **6-Slide Executive Engineering Structure (`fyra.deck.v1`)**
  1. **Cover**: reporting period, overall health verdict, executive highlights, and provenance note.
  2. **KPI & Health Grid**: radial health score gauge + 4 trended KPI cards.
  3. **Progress Timeline**: dual-track planned vs. actual milestone bars and completed highlights.
  4. **Risk Matrix**: P0 / P1 / P2 severity distribution chart and accountable mitigation table.
  5. **Next-Week Plan**: prioritized deliverables paired with management escalations.
  6. **Summary & AI Insights**: two-column retrospective, AI observation, and callout banner.
- **Honest Provenance & Offline Resilience**
  - Pulls workspace and presenter identity from `window.fyraxAccount` and gracefully reads workbench summary/todos/notifications when available.
  - Marks decks transparently as `synced-workbench`, `workspace-local`, or `template-draft` — never fabricates live telemetry.
  - Persists atomically inside the active DSH profile directory (`.fyrax/plugins/weekly-report/decks.json`) with seamless `localStorage` fallback so users never hit a blank screen.
- **Themes & Presentation Shortcuts**
  - Instant switching between **Executive Slate**, **Blueprint Blue**, and **Warm Paper** themes.
  - Keyboard controls: `←` / `→` / `Space` to navigate slides, `Home` / `End` to jump, `F` to toggle fullscreen presentation, `N` to toggle speaker notes, `Esc` to exit.
- **Zero-Dependency Exports**
  - Standalone self-contained HTML presentation bundle (pure inline SVG + keyboard deck navigation).
  - Print-ready A4 landscape PDF layout.
  - Structured Markdown briefing copy with speaker notes.

## DSH AI Agent Tools

All 4 tools operate strictly on the local profile deck store (`canApply: false` for external business systems):

| Tool | Purpose |
| --- | --- |
| `weekly_report_list` | List saved weekly report decks with ID, title, period, health score, slide count, and updated timestamp. |
| `weekly_report_read` | Read the full `fyra.deck.v1` JSON of a deck by `deck_id` (or the latest deck). |
| `weekly_report_generate` | Generate and locally save a fresh 6-slide weekly report deck from structured progress, todo, and risk inputs. |
| `weekly_report_update_slide` | Update the title, subtitle, speaker notes, or slide-specific fields on one slide by `slide_id` or `slide_index`. |

Click **✦ AI Polish** in the studio toolbar to send a token-budgeted, secret-scrubbed polish prompt directly to the FyraX AI Assistant (with automatic clipboard fallback).

## License

Apache-2.0 — BIMCC FyraX Platform Team
