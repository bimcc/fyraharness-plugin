# BIMCC Official FyraHarness Plugin Marketplace

[中文说明](./README.zh.md) · [Authoring Scenario Plugins](./docs/authoring-scenario-plugins.md)

Official Git Plugin Marketplace monorepo and shared PPT Deck engine (`fyra.deck.v1`) for **DeepSeek Harness (`DSH 0.3.0-rc.2`)** and **FyraX Desktop/Web**.

## Marketplace Index URLs (Dual Mirror)

Add either mirror in DeepSeek Harness / FyraX **Settings → Plugin Market**:

| Region / Mirror | DSH Git Market Index Address | Direct Raw Index |
| --- | --- | --- |
| **Global (GitHub Primary)** | `git+https://github.com/bimcc/fyraharness-plugin.git` | `index.json` |
| **China (BIMCC GitLab Mirror)** | `git+https://git.bimcc.com/fyraopen/fyraharness-plugin.git?path=index.cn.json` | `index.cn.json` |

Every installable version is pinned to an immutable lowercase 40-hex Git commit SHA with prebuilt `index.js` (ESM) and `client.js` (`window.__ModuleLoader__.load`) bundles committed in-tree — **zero `postinstall` scripts** and **zero runtime build requirements** on user machines.

## Repository Architecture

```text
fyraharness-plugin/
├── market.config.json               # Bilingual (en/zh) catalog metadata & dual-mirror config
├── index.json                       # DSH Format-1 index (GitHub primary)
├── index.cn.json                    # DSH Format-1 index (BIMCC China GitLab mirror)
├── packages/
│   ├── deck-core/                   # @bimcc/fyra-deck-core: fyra.deck.v1 schema, builders, AI prompt, HTML/MD exporters
│   └── deck-ui/                     # @bimcc/fyra-deck-ui: Keynote/Linear-grade React 19 PPT Deck Studio & SVG slides
├── plugins/                         # Installable DSH bundle plugins (each with prebuilt index.js, client.js, cordis.patch.yml)
├── scripts/
│   ├── build-plugins.mjs            # esbuild compiler (ESM host + classic JSX ModuleLoader client)
│   ├── build-index.mjs              # Dual-mirror Format-1 index generator with inline base64 SVG icons (<= 32 KiB)
│   └── verify-index.mjs             # Fail-closed Format-1, manifest, JSX-runtime & zero-secret validator
├── docs/
│   └── authoring-scenario-plugins.md
└── tests/
    ├── deck-core.test.mjs
    └── market-scripts.test.mjs
```

## Shared PPT Deck Engine (`fyra.deck.v1`)

- **`@bimcc/fyra-deck-core`**:
  - Strongly typed 6-slide presentation schema (`cover`, `kpi-grid`, `progress-timeline`, `risk-matrix`, `next-week-plan`, `summary-split`) with runtime `validateDeck`, `normalizeDeck`, and `createEmptySlide`.
  - Honest workbench builders (`buildWeeklyReportFromWorkbench`, `buildMorningBriefFromWorkbench`) that compute real counts from synced data and explicitly mark un-synced drafts as `template-draft` — zero fabricated telemetry.
  - Token-budgeted, secret-scrubbed `buildAiPolishPrompt`.
  - XSS-safe standalone zero-CDN `exportDeckToHtml` (interactive 16:9 keyboard viewer + `@page { size: A4 landscape }` PDF print rules) and `exportDeckToMarkdown`.
- **`@bimcc/fyra-deck-ui`**:
  - 3-zone Keynote/Linear-grade React 19 `DeckStudio` with collapsible filmstrip, canonical `960×540` scaled 16:9 `SlideRenderer`, live `SlideEditorDrawer`, speaker notes bar, and immersive Fullscreen Present Mode (`F` / `Esc`).
  - Zero external chart libraries — pure semantic inline SVG gauges, dual-track Gantt progress bars, and P0/P1/P2 risk donuts.
  - Adapts seamlessly to DSH `--dsw-alias-*` light/dark host variables plus 3 slide themes (`executive-slate`, `blueprint-blue`, `warm-paper`).

## Development Commands

Requires **Node.js >= 22** (tested on Node `v24.15.0`) and **pnpm 11**.

```bash
pnpm install
pnpm run typecheck
pnpm run build:plugins
pnpm run build:index -- --commit <40-hex-commit-sha>
pnpm run verify:index
pnpm test
pnpm run check
```

## Security & DSH 0.3.0-rc.2 Compliance

- **Format-1 compliance**: Enforces `format: 1`, `en` on all `LocalizedText`, descending SemVer ordering, canonical `https://` Git URLs without credentials/query/fragment, and inline base64 icons `<= 32 KiB`.
- **Zero install hooks**: Rejects any `preinstall`, `install`, `postinstall`, or `prepare` scripts in published plugins.
- **Classic React 19 JSX in `client.js`**: Compiles client bundles with `React.createElement` and externalizes `react`, strictly prohibiting `require("react/jsx-runtime")` inside DSH's `__ModuleLoader__`.
- **Fail-closed secret scanning**: Rejects embedded API keys, GitHub/GitLab tokens, JWTs, PEM keys, or `workspace:*` references in published manifests and indexes.

## License

See [LICENSE](./LICENSE).
