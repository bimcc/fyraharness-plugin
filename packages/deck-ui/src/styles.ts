import React from 'react'

const STYLE_ELEMENT_ID = 'fyra-deck-ui-styles-v1'
let mountedConsumers = 0

export const DECK_UI_STYLES = `
/* ==========================================================================
   @bimcc/fyra-deck-ui — Keynote / Linear-grade PPT Deck Studio Styles
   Adapts automatically to DSH (--dsw-alias-*) dark & light host variables.
   ========================================================================== */

.fyra-deck-studio {
  --fd-bg: var(--dsw-alias-bg-primary, var(--dsw-alias-bg-module-platform, #0d121c));
  --fd-surface: var(--dsw-alias-bg-secondary, var(--dsw-alias-bg-layer-1, #141b29));
  --fd-elevated: var(--dsw-alias-bg-tertiary, var(--dsw-alias-bg-layer-2, #1b2436));
  --fd-hover: var(--dsw-alias-interactive-bg-hover, rgba(148, 163, 184, 0.12));
  --fd-active: var(--dsw-alias-interactive-bg-active, rgba(59, 130, 246, 0.18));
  --fd-text: var(--dsw-alias-text-primary, var(--dsw-alias-label-primary, #eef2f8));
  --fd-muted: var(--dsw-alias-text-secondary, var(--dsw-alias-label-secondary, #94a3b8));
  --fd-border: var(--dsw-alias-border-default, var(--dsw-alias-border-l2, rgba(148, 163, 184, 0.2)));
  --fd-accent: var(--dsw-alias-accent-primary, var(--dsw-alias-state-business-primary, #3b82f6));
  --fd-accent-fg: #ffffff;
  --fd-success: var(--dsw-alias-state-success-primary, #10b981);
  --fd-warning: var(--dsw-alias-state-warn-primary, #f59e0b);
  --fd-danger: var(--dsw-alias-state-error-primary, #ef4444);
  --fd-font: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif);

  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 540px;
  background: var(--fd-bg);
  color: var(--fd-text);
  font-family: var(--fd-font);
  overflow: hidden;
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}

.fyra-deck-studio *,
.fyra-deck-studio *::before,
.fyra-deck-studio *::after,
.fyra-deck-present *,
.fyra-deck-present *::before,
.fyra-deck-present *::after {
  box-sizing: border-box;
}

/* ---------- Top Command Bar ---------- */
.fd-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 14px;
  min-height: 50px;
  background: var(--fd-surface);
  border-bottom: 1px solid var(--fd-border);
  flex-shrink: 0;
  z-index: 20;
}

.fd-toolbar-group {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex-wrap: nowrap;
}

.fd-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 31px;
  padding: 0 10px;
  border-radius: 7px;
  border: 1px solid var(--fd-border);
  background: transparent;
  color: var(--fd-text);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease, transform 120ms ease;
}

.fd-btn:hover:not(:disabled) {
  background: var(--fd-hover);
  border-color: color-mix(in srgb, var(--fd-accent) 45%, var(--fd-border));
}

.fd-btn:active:not(:disabled) {
  transform: translateY(0.5px);
}

.fd-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.fd-btn.is-active {
  background: var(--fd-active);
  border-color: color-mix(in srgb, var(--fd-accent) 60%, transparent);
  color: var(--fd-accent);
}

.fd-btn.is-primary {
  background: var(--fd-accent);
  border-color: transparent;
  color: var(--fd-accent-fg);
  font-weight: 600;
  padding: 0 13px;
  box-shadow: 0 2px 10px color-mix(in srgb, var(--fd-accent) 32%, transparent);
}

.fd-btn.is-primary:hover:not(:disabled) {
  filter: brightness(1.08);
  background: var(--fd-accent);
}

.fd-btn.is-ai {
  background: color-mix(in srgb, var(--fd-accent) 12%, transparent);
  border-color: color-mix(in srgb, var(--fd-accent) 36%, transparent);
  color: var(--fd-accent);
}

.fd-btn.is-icon {
  width: 31px;
  padding: 0;
}

.fd-btn.is-danger:hover:not(:disabled) {
  color: var(--fd-danger);
  border-color: color-mix(in srgb, var(--fd-danger) 50%, transparent);
}

.fd-kbd {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.16);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.fd-divider {
  width: 1px;
  height: 18px;
  background: var(--fd-border);
  margin: 0 2px;
  flex-shrink: 0;
}

/* Segmented Theme Switcher */
.fd-segmented {
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 8px;
  background: var(--fd-bg);
  border: 1px solid var(--fd-border);
}

.fd-segmented button {
  height: 25px;
  padding: 0 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--fd-muted);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;
}

.fd-segmented button:hover {
  color: var(--fd-text);
}

.fd-segmented button.is-selected {
  background: var(--fd-elevated);
  color: var(--fd-text);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
}

/* Dropdown Popovers */
.fd-popover-wrap {
  position: relative;
}

.fd-popover {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 248px;
  max-width: 320px;
  padding: 6px;
  border-radius: 10px;
  background: var(--fd-surface);
  border: 1px solid var(--fd-border);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.36);
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.fd-popover.is-right {
  left: auto;
  right: 0;
}

.fd-popover.is-up {
  top: auto;
  bottom: calc(100% + 6px);
}

.fd-popover-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 7px 10px;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--fd-text);
  text-align: left;
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
}

.fd-popover-item:hover {
  background: var(--fd-hover);
}

.fd-popover-item.is-selected {
  background: var(--fd-active);
  color: var(--fd-accent);
}

.fd-popover-sub {
  display: block;
  font-size: 11px;
  color: var(--fd-muted);
  margin-top: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fd-deck-trigger {
  max-width: 230px;
}

.fd-deck-trigger-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---------- Main 3-Zone Workspace ---------- */
.fd-workspace {
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
}

/* Left Filmstrip */
.fd-filmstrip {
  width: 214px;
  flex-shrink: 0;
  background: var(--fd-surface);
  border-right: 1px solid var(--fd-border);
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.fd-filmstrip-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px 8px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--fd-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.fd-filmstrip-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fd-thumb-card {
  position: relative;
  border-radius: 9px;
  padding: 6px;
  border: 1.5px solid transparent;
  background: var(--fd-bg);
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease, transform 120ms ease;
}

.fd-thumb-card:hover {
  border-color: color-mix(in srgb, var(--fd-accent) 45%, var(--fd-border));
}

.fd-thumb-card.is-active {
  border-color: var(--fd-accent);
  background: color-mix(in srgb, var(--fd-accent) 10%, var(--fd-bg));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--fd-accent) 22%, transparent);
}

.fd-thumb-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  margin-bottom: 5px;
  font-size: 11px;
  color: var(--fd-muted);
}

.fd-thumb-num {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--fd-text);
}

.fd-thumb-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  opacity: 0;
  transition: opacity 140ms ease;
}

.fd-thumb-card:hover .fd-thumb-actions,
.fd-thumb-card.is-active .fd-thumb-actions {
  opacity: 1;
}

.fd-thumb-act {
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--fd-muted);
  font-size: 11px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.fd-thumb-act:hover:not(:disabled) {
  background: var(--fd-hover);
  color: var(--fd-text);
}

.fd-thumb-act:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.fd-thumb-preview {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 5px;
  overflow: hidden;
  pointer-events: none;
}

.fd-filmstrip-footer {
  padding: 8px 10px 10px;
  border-top: 1px solid var(--fd-border);
}

/* Center Stage Area */
.fd-stage-column {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--fd-accent) 6%, transparent), transparent 55%),
    var(--fd-bg);
}

.fd-stage-ribbon {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 18px;
  font-size: 12px;
  color: var(--fd-muted);
  border-bottom: 1px solid color-mix(in srgb, var(--fd-border) 60%, transparent);
  flex-shrink: 0;
}

.fd-prov-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  border: 1px solid var(--fd-border);
}

.fd-prov-chip.mode-synced-workbench {
  color: var(--fd-success);
  background: color-mix(in srgb, var(--fd-success) 14%, transparent);
  border-color: color-mix(in srgb, var(--fd-success) 35%, transparent);
}

.fd-prov-chip.mode-workspace-local {
  color: var(--fd-accent);
  background: color-mix(in srgb, var(--fd-accent) 14%, transparent);
  border-color: color-mix(in srgb, var(--fd-accent) 35%, transparent);
}

.fd-prov-chip.mode-template-draft {
  color: var(--fd-warning);
  background: color-mix(in srgb, var(--fd-warning) 14%, transparent);
  border-color: color-mix(in srgb, var(--fd-warning) 35%, transparent);
}

.fd-stage-viewport {
  flex: 1;
  min-height: 0;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 26px 56px;
  overflow: hidden;
}

.fd-stage-frame {
  width: 100%;
  max-width: 980px;
  max-height: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.38), 0 0 0 1px var(--fd-border);
  animation: fdSlideFadeIn 190ms cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fdSlideFadeIn {
  from { opacity: 0.45; transform: translateY(4px) scale(0.995); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.fd-stage-pill {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--fd-surface) 90%, transparent);
  backdrop-filter: blur(12px);
  border: 1px solid var(--fd-border);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  z-index: 10;
}

.fd-stage-pill button {
  height: 26px;
  padding: 0 9px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--fd-text);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}

.fd-stage-pill button:hover:not(:disabled) {
  background: var(--fd-hover);
}

.fd-stage-pill button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.fd-stage-pill button.is-on {
  background: var(--fd-active);
  color: var(--fd-accent);
}

.fd-stage-counter {
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  padding: 0 6px;
  color: var(--fd-muted);
}

/* Speaker Notes Bar */
.fd-notes-bar {
  flex-shrink: 0;
  border-top: 1px solid var(--fd-border);
  background: var(--fd-surface);
  padding: 8px 18px 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.fd-notes-bar-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--fd-muted);
}

.fd-notes-bar textarea {
  width: 100%;
  min-height: 48px;
  max-height: 96px;
  resize: vertical;
  padding: 6px 10px;
  border-radius: 7px;
  border: 1px solid var(--fd-border);
  background: var(--fd-bg);
  color: var(--fd-text);
  font: inherit;
  font-size: 12.5px;
  line-height: 1.5;
}

/* ---------- Right Slide Editor Drawer ---------- */
.fd-editor {
  width: 344px;
  flex-shrink: 0;
  background: var(--fd-surface);
  border-left: 1px solid var(--fd-border);
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.fd-editor-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border-bottom: 1px solid var(--fd-border);
  gap: 8px;
}

.fd-editor-tabs {
  display: inline-flex;
  gap: 4px;
  background: var(--fd-bg);
  padding: 2px;
  border-radius: 7px;
  border: 1px solid var(--fd-border);
}

.fd-editor-tabs button {
  border: none;
  border-radius: 5px;
  padding: 4px 10px;
  background: transparent;
  color: var(--fd-muted);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.fd-editor-tabs button.is-active {
  background: var(--fd-elevated);
  color: var(--fd-text);
}

.fd-editor-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 12px 14px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.fd-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fd-field label {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--fd-muted);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.fd-field input[type="text"],
.fd-field input[type="number"],
.fd-field select,
.fd-field textarea {
  width: 100%;
  padding: 6px 9px;
  border-radius: 7px;
  border: 1px solid var(--fd-border);
  background: var(--fd-bg);
  color: var(--fd-text);
  font: inherit;
  font-size: 12.5px;
  line-height: 1.4;
}

.fd-field input:focus,
.fd-field select:focus,
.fd-field textarea:focus {
  outline: none;
  border-color: var(--fd-accent);
}

.fd-field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.fd-editor-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--fd-border);
}

.fd-editor-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 700;
  color: var(--fd-text);
}

.fd-editor-card {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 9px;
  border-radius: 8px;
  background: var(--fd-bg);
  border: 1px solid var(--fd-border);
}

.fd-editor-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  font-weight: 600;
  color: var(--fd-muted);
}

.fd-mini-btn {
  padding: 2px 7px;
  border-radius: 5px;
  border: 1px solid var(--fd-border);
  background: transparent;
  color: var(--fd-muted);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}

.fd-mini-btn:hover {
  background: var(--fd-hover);
  color: var(--fd-text);
}

.fd-mini-btn.is-danger:hover {
  color: var(--fd-danger);
  border-color: color-mix(in srgb, var(--fd-danger) 50%, transparent);
}

/* ---------- Toast & Prompt Modal ---------- */
.fd-toast {
  position: absolute;
  top: 58px;
  right: 18px;
  padding: 8px 14px;
  border-radius: 8px;
  background: var(--fd-elevated);
  color: var(--fd-text);
  border: 1px solid var(--fd-border);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
  font-size: 12.5px;
  z-index: 80;
}

.fd-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(5, 8, 16, 0.68);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9500;
  padding: 20px;
}

.fd-modal {
  width: min(680px, 94vw);
  max-height: 82vh;
  background: var(--fd-surface, #141b29);
  color: var(--fd-text, #f8fafc);
  border: 1px solid var(--fd-border, rgba(148, 163, 184, 0.25));
  border-radius: 12px;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.fd-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid var(--fd-border, rgba(148, 163, 184, 0.25));
  font-weight: 600;
  font-size: 14px;
}

.fd-modal-body {
  padding: 14px 16px;
  overflow-y: auto;
  flex: 1;
}

.fd-modal-body pre {
  margin: 0;
  padding: 12px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.28);
  font-size: 12px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-word;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.fd-modal-foot {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 10px 16px;
  border-top: 1px solid var(--fd-border, rgba(148, 163, 184, 0.25));
}

/* ---------- Fullscreen Present Mode ---------- */
.fyra-deck-present {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: #05070c;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
}

.fd-present-stage {
  width: min(100vw, calc(100vh * 16 / 9));
  height: min(100vh, calc(100vw * 9 / 16));
  max-width: none;
  max-height: none;
  border-radius: 0;
  overflow: hidden;
  box-shadow: none;
}

.fd-present-hud {
  position: fixed;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.82);
  border: 1px solid rgba(148, 163, 184, 0.25);
  color: #f8fafc;
  backdrop-filter: blur(12px);
  font-size: 12.5px;
  opacity: 0.34;
  transition: opacity 180ms ease;
}

.fd-present-hud:hover {
  opacity: 1;
}

.fd-present-hud button {
  border: none;
  background: transparent;
  color: #f8fafc;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
  font: inherit;
  font-size: 12px;
}

.fd-present-hud button:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.14);
}

.fd-present-hud button:disabled {
  opacity: 0.35;
}

.fd-present-notes {
  position: fixed;
  bottom: 62px;
  left: 50%;
  transform: translateX(-50%);
  width: min(760px, 90vw);
  padding: 10px 16px;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.28);
  color: #e2e8f0;
  font-size: 13px;
  line-height: 1.55;
}

.fd-present-progress {
  position: fixed;
  left: 0;
  bottom: 0;
  height: 3px;
  background: linear-gradient(90deg, #38bdf8, #3b82f6);
  transition: width 220ms cubic-bezier(0.16, 1, 0.3, 1);
}

/* ==========================================================================
   Canonical 960x540 (16:9) Slide Canvas Renderer
   ========================================================================== */
.fd-slide-scaler {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  user-select: none;
}

.fd-slide-scaler.is-interactive {
  user-select: text;
}

.fd-slide-stage {
  position: absolute;
  top: 0;
  left: 0;
  width: 960px;
  height: 540px;
  transform-origin: top left;
  padding: 32px 40px 22px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
}

/* Theme 1: Executive Slate */
.fd-slide-stage[data-deck-theme="executive-slate"] {
  --sc-bg1: #0b1120;
  --sc-bg2: #121c33;
  --sc-surface: rgba(255, 255, 255, 0.045);
  --sc-surface-2: rgba(255, 255, 255, 0.075);
  --sc-border: rgba(148, 163, 184, 0.2);
  --sc-ink: #f8fafc;
  --sc-muted: #94a3b8;
  --sc-accent: #3b82f6;
  --sc-accent-soft: rgba(59, 130, 246, 0.16);
  --sc-success: #10b981;
  --sc-warning: #f59e0b;
  --sc-danger: #ef4444;
  --sc-grid: rgba(148, 163, 184, 0.065);
}

/* Theme 2: Blueprint Blue */
.fd-slide-stage[data-deck-theme="blueprint-blue"] {
  --sc-bg1: #071930;
  --sc-bg2: #0d284b;
  --sc-surface: rgba(56, 189, 248, 0.07);
  --sc-surface-2: rgba(56, 189, 248, 0.12);
  --sc-border: rgba(56, 189, 248, 0.25);
  --sc-ink: #f0f9ff;
  --sc-muted: #93c5fd;
  --sc-accent: #38bdf8;
  --sc-accent-soft: rgba(56, 189, 248, 0.19);
  --sc-success: #34d399;
  --sc-warning: #fbbf24;
  --sc-danger: #f87171;
  --sc-grid: rgba(56, 189, 248, 0.095);
}

/* Theme 3: Warm Paper */
.fd-slide-stage[data-deck-theme="warm-paper"] {
  --sc-bg1: #faf8f4;
  --sc-bg2: #f2ece2;
  --sc-surface: rgba(255, 255, 255, 0.88);
  --sc-surface-2: rgba(244, 239, 230, 0.9);
  --sc-border: rgba(24, 24, 27, 0.13);
  --sc-ink: #18181b;
  --sc-muted: #52525b;
  --sc-accent: #2563eb;
  --sc-accent-soft: rgba(37, 99, 235, 0.1);
  --sc-success: #059669;
  --sc-warning: #d97706;
  --sc-danger: #dc2626;
  --sc-grid: rgba(24, 24, 27, 0.045);
}

.fd-slide-stage {
  color: var(--sc-ink);
  background:
    linear-gradient(var(--sc-grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--sc-grid) 1px, transparent 1px),
    radial-gradient(circle at 88% 12%, var(--sc-accent-soft), transparent 48%),
    linear-gradient(145deg, var(--sc-bg1), var(--sc-bg2));
  background-size: 32px 32px, 32px 32px, 100% 100%, 100% 100%;
}

.fd-sc-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 12px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--sc-border);
  flex-shrink: 0;
}

.fd-sc-title {
  margin: 0;
  font-size: 23px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.2;
}

.fd-sc-sub {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: var(--sc-muted);
}

.fd-sc-period {
  font-size: 11.5px;
  font-weight: 600;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--sc-accent-soft);
  color: var(--sc-accent);
  border: 1px solid var(--sc-border);
  white-space: nowrap;
}

.fd-sc-body {
  flex: 1;
  min-height: 0;
  position: relative;
  z-index: 2;
}

.fd-sc-footer {
  margin-top: 12px;
  padding-top: 8px;
  border-top: 1px solid var(--sc-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: var(--sc-muted);
  flex-shrink: 0;
  z-index: 2;
}

/* Cover Layout */
.fd-cover-mesh {
  position: absolute;
  top: 0;
  right: 0;
  width: 420px;
  height: 280px;
  pointer-events: none;
  opacity: 0.72;
  z-index: 1;
}

.fd-cover {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
}

.fd-cover-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.fd-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid var(--sc-border);
}

.fd-pill.is-accent {
  background: var(--sc-accent-soft);
  color: var(--sc-accent);
}

.fd-pill.is-healthy {
  color: var(--sc-success);
  background: color-mix(in srgb, var(--sc-success) 15%, transparent);
  border-color: color-mix(in srgb, var(--sc-success) 38%, transparent);
}

.fd-pill.is-attention {
  color: var(--sc-warning);
  background: color-mix(in srgb, var(--sc-warning) 15%, transparent);
  border-color: color-mix(in srgb, var(--sc-warning) 38%, transparent);
}

.fd-pill.is-critical {
  color: var(--sc-danger);
  background: color-mix(in srgb, var(--sc-danger) 16%, transparent);
  border-color: color-mix(in srgb, var(--sc-danger) 42%, transparent);
}

.fd-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
}

.fd-cover-hero h1 {
  margin: 0;
  font-size: 36px;
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -0.03em;
  max-width: 86%;
}

.fd-cover-hero p {
  margin: 10px 0 0;
  font-size: 15px;
  color: var(--sc-muted);
  max-width: 78%;
  line-height: 1.5;
}

.fd-cover-meta {
  display: flex;
  align-items: center;
  gap: 40px;
}

.fd-cover-meta-k {
  display: block;
  font-size: 10.5px;
  color: var(--sc-muted);
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.fd-cover-meta-v {
  font-size: 14px;
  font-weight: 600;
}

.fd-cover-highlights {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.fd-cover-hl {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  font-size: 12px;
  line-height: 1.45;
}

.fd-cover-hl-bar {
  width: 3px;
  align-self: stretch;
  border-radius: 3px;
  background: var(--sc-accent);
  flex-shrink: 0;
}

.fd-cover-prov {
  font-size: 11px;
  color: var(--sc-muted);
  padding: 6px 10px;
  border-radius: 7px;
  background: var(--sc-surface);
  border: 1px dashed var(--sc-border);
}

/* KPI Grid Layout */
.fd-kpi-layout {
  height: 100%;
  display: grid;
  grid-template-columns: 270px 1fr;
  gap: 18px;
}

.fd-kpi-hero {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-radius: 12px;
  padding: 18px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 10px;
}

.fd-kpi-score-title {
  font-size: 14px;
  font-weight: 700;
}

.fd-kpi-summary {
  margin: 0;
  font-size: 12px;
  line-height: 1.55;
  color: var(--sc-muted);
}

.fd-kpi-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 14px;
}

.fd-kpi-card {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-top: 3px solid var(--sc-accent);
  border-radius: 12px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.fd-kpi-card.tone-success { border-top-color: var(--sc-success); }
.fd-kpi-card.tone-warning { border-top-color: var(--sc-warning); }
.fd-kpi-card.tone-danger { border-top-color: var(--sc-danger); }

.fd-kpi-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fd-kpi-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sc-muted);
}

.fd-kpi-delta {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--sc-surface-2);
  color: var(--sc-ink);
}

.fd-kpi-value {
  font-size: 38px;
  font-weight: 800;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}

.fd-kpi-unit {
  font-size: 15px;
  font-weight: 500;
  color: var(--sc-muted);
  margin-left: 4px;
}

.fd-kpi-target {
  font-size: 11.5px;
  color: var(--sc-muted);
}

/* Progress Timeline Layout */
.fd-prog-layout {
  height: 100%;
  display: grid;
  grid-template-columns: 1.65fr 0.88fr;
  gap: 16px;
}

.fd-prog-main {
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-height: 0;
}

.fd-prog-overall {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--sc-accent-soft);
  border: 1px solid var(--sc-border);
}

.fd-prog-overall-bar {
  flex: 1;
  height: 7px;
  border-radius: 999px;
  background: var(--sc-border);
  overflow: hidden;
}

.fd-prog-overall-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--sc-accent);
}

.fd-ms-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fd-ms-row {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-radius: 9px;
  padding: 9px 12px;
}

.fd-ms-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 12.5px;
}

.fd-ms-name {
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fd-ms-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--sc-muted);
  white-space: nowrap;
}

.fd-ms-chip {
  padding: 1px 7px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 10.5px;
}

.fd-ms-chip.st-done { color: var(--sc-success); background: color-mix(in srgb, var(--sc-success) 16%, transparent); }
.fd-ms-chip.st-on-track { color: var(--sc-accent); background: var(--sc-accent-soft); }
.fd-ms-chip.st-at-risk { color: var(--sc-warning); background: color-mix(in srgb, var(--sc-warning) 16%, transparent); }
.fd-ms-chip.st-delayed { color: var(--sc-danger); background: color-mix(in srgb, var(--sc-danger) 16%, transparent); }

.fd-ms-tracks {
  display: flex;
  align-items: center;
  gap: 10px;
}

.fd-gantt {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.fd-gantt-track {
  height: 6px;
  border-radius: 999px;
  background: var(--sc-surface-2);
  overflow: hidden;
}

.fd-gantt-planned {
  height: 100%;
  border-radius: 999px;
  background: var(--sc-border);
}

.fd-gantt-actual {
  height: 100%;
  border-radius: 999px;
  background: var(--sc-accent);
}

.fd-gantt-actual.st-done { background: var(--sc-success); }
.fd-gantt-actual.st-at-risk { background: var(--sc-warning); }
.fd-gantt-actual.st-delayed { background: var(--sc-danger); }

.fd-ms-nums {
  font-size: 11.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.fd-ms-nums span {
  font-weight: 400;
  color: var(--sc-muted);
  font-size: 10.5px;
  margin-left: 3px;
}

.fd-ms-note {
  margin-top: 4px;
  font-size: 11px;
  color: var(--sc-muted);
}

.fd-prog-side {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-radius: 12px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fd-side-title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 700;
}

.fd-check-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.fd-check-list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 12px;
  line-height: 1.48;
}

/* Risk Matrix Layout */
.fd-risk-layout {
  height: 100%;
  display: grid;
  grid-template-columns: 214px 1fr;
  gap: 16px;
}

.fd-risk-summary {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.fd-risk-legend {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 12px;
}

.fd-risk-legend-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.fd-risk-swatch {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 2px;
  margin-right: 7px;
}

.fd-risk-cards {
  display: flex;
  flex-direction: column;
  gap: 9px;
  overflow: hidden;
}

.fd-risk-card {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-left: 3.5px solid var(--sc-accent);
  border-radius: 10px;
  padding: 10px 13px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.fd-risk-card.sev-P0 { border-left-color: var(--sc-danger); }
.fd-risk-card.sev-P1 { border-left-color: var(--sc-warning); }

.fd-risk-card-top {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
}

.fd-sev-pill {
  font-size: 10.5px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 6px;
}

.fd-sev-pill.sev-P0 { color: var(--sc-danger); background: color-mix(in srgb, var(--sc-danger) 18%, transparent); }
.fd-sev-pill.sev-P1 { color: var(--sc-warning); background: color-mix(in srgb, var(--sc-warning) 18%, transparent); }
.fd-sev-pill.sev-P2 { color: var(--sc-accent); background: var(--sc-accent-soft); }

.fd-tag {
  font-size: 10.5px;
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--sc-surface-2);
  color: var(--sc-muted);
}

.fd-risk-title {
  flex: 1;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fd-risk-detail {
  font-size: 11.5px;
  line-height: 1.45;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.fd-risk-detail span {
  color: var(--sc-muted);
}

.fd-risk-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: var(--sc-muted);
}

.fd-risk-empty {
  height: 100%;
  border-radius: 12px;
  background: var(--sc-surface);
  border: 1px dashed var(--sc-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-align: center;
  padding: 24px;
}

/* Next Week Plan Layout */
.fd-plan-layout {
  height: 100%;
  display: grid;
  grid-template-columns: 1.38fr 0.92fr;
  gap: 16px;
}

.fd-plan-col,
.fd-esc-col {
  border-radius: 12px;
  padding: 14px 16px;
  border: 1px solid var(--sc-border);
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.fd-plan-col {
  background: var(--sc-surface);
}

.fd-esc-col {
  background: color-mix(in srgb, var(--sc-accent-soft) 75%, var(--sc-surface));
  border-color: color-mix(in srgb, var(--sc-accent) 34%, var(--sc-border));
}

.fd-plan-item,
.fd-esc-item {
  background: var(--sc-surface-2);
  border: 1px solid var(--sc-border);
  border-radius: 9px;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fd-plan-item-top {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  font-weight: 600;
}

.fd-prio-pill {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
  white-space: nowrap;
}

.fd-prio-pill.p-high { color: var(--sc-danger); background: color-mix(in srgb, var(--sc-danger) 18%, transparent); }
.fd-prio-pill.p-medium { color: var(--sc-warning); background: color-mix(in srgb, var(--sc-warning) 18%, transparent); }
.fd-prio-pill.p-low { color: var(--sc-accent); background: var(--sc-accent-soft); }

.fd-plan-meta {
  font-size: 11px;
  color: var(--sc-muted);
}

/* Summary Split Layout */
.fd-summary-layout {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.fd-split-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.fd-split-card {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-radius: 12px;
  padding: 15px 17px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fd-split-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.fd-split-list li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 12.5px;
  line-height: 1.5;
}

.fd-split-num {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  background: var(--sc-accent-soft);
  color: var(--sc-accent);
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.fd-ai-callout {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: 10px;
  background: var(--sc-accent-soft);
  border: 1px solid color-mix(in srgb, var(--sc-accent) 42%, transparent);
  font-size: 12.5px;
  line-height: 1.5;
}

.fd-ai-badge {
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--sc-accent);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}

.fd-callout-strip {
  padding: 8px 13px;
  border-radius: 8px;
  background: var(--sc-surface);
  border: 1px dashed var(--sc-border);
  font-size: 11.5px;
  color: var(--sc-muted);
}
`

/**
 * Idempotently inject scoped `@bimcc/fyra-deck-ui` styles into `<head>` with
 * reference-counted cleanup so Cordis plugin mount/unmount leaves zero residue.
 */
export function useDeckStyles(): void {
  React.useEffect(() => {
    if (typeof document === 'undefined') return
    mountedConsumers += 1
    let styleEl = document.getElementById(STYLE_ELEMENT_ID) as HTMLStyleElement | null
    if (!styleEl) {
      styleEl = document.createElement('style')
      styleEl.id = STYLE_ELEMENT_ID
      styleEl.setAttribute('data-fyra-deck-ui', '1')
      styleEl.textContent = DECK_UI_STYLES
      document.head.appendChild(styleEl)
    }
    return () => {
      mountedConsumers = Math.max(0, mountedConsumers - 1)
      if (mountedConsumers === 0) {
        const current = document.getElementById(STYLE_ELEMENT_ID)
        if (current && current.parentNode) {
          current.parentNode.removeChild(current)
        }
      }
    }
  }, [])
}
