---
name: engineering-weekly-report
description: Use when the user asks to view, create, summarize, or polish an engineering weekly report PPT deck (`fyra.deck.v1`) in FyraX / DeepSeek Harness using the `weekly_report_*` tools.
---

# Engineering Weekly Report PPT Workflow

Use the four local deck tools exposed by `@bimcc/fyra-plugin-weekly-report` to inspect, generate, and refine 6-slide executive engineering weekly reports.

## Available Tools

1. `weekly_report_list`: Discover saved weekly report decks (`id`, `title`, `period`, `healthScore`, `provenanceMode`, `slideCount`, `updatedAt`). Call first when the user references an existing report without an ID.
2. `weekly_report_read`: Fetch the full `fyra.deck.v1` JSON for a given `deck_id` (or omit `deck_id` to inspect the latest deck). Always read before editing a slide so existing fields and metrics are preserved.
3. `weekly_report_generate`: Create and save a fresh 6-slide deck locally from structured workspace inputs (`workspaceName`, `period`, `todos`, `notifications`, `recentItems`, `apps`, `projectMetrics`, `theme`).
4. `weekly_report_update_slide`: Patch a specific slide (`slide_id` or 0-based `slide_index`) with refined `title`, `subtitle`, `notes`, or structured `data` fields (`highlights`, `summary`, `metrics`, `milestones`, `items`, `priorities`, `escalations`, `leftPoints`, `rightPoints`, `aiObservation`, `callout`).

## Guardrails

- **Never fabricate telemetry**: Only populate percentages, counts, dates, and risks supplied by the user or retrieved from verified workspace context. If the source deck is `template-draft`, keep placeholder items clearly labeled until real facts are provided.
- **Local persistence scope only**: These tools write exclusively to the local profile deck store and never mutate external ERP, BIM, or FyraBase records (`canApply: false` for external systems).
- **Executive conciseness**: Lead each slide title with the conclusion, keep bullet points scannable (18–36 Chinese characters or one crisp sentence), and pair every P0/P1 risk with an owner and due date.

## Common Flows

- **Polish a specific slide** (e.g., "帮我润色第 3 页进度说明"):
  1. Call `weekly_report_read` (latest deck or specified `deck_id`).
  2. Refine the wording of slide index 2 (`slide-3-progress`) without inventing new completion numbers.
  3. Call `weekly_report_update_slide` with `deck_id`, `slide_id` (or `slide_index: 2`), and the updated `title`, `subtitle`, `notes`, and `data`.
- **Generate a new weekly report from notes**:
  1. Extract structured `todos`, `notifications` (P0/P1/P2 risks), `recentItems`, and `projectMetrics` from the user's message.
  2. Call `weekly_report_generate` and summarize the generated deck ID, health score, and key slides so the user can open the **工程周报** tab to present or export PDF/HTML.
