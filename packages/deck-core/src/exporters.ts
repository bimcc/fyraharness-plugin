/**
 * Standalone zero-CDN HTML (interactive 16:9 + A4 landscape print-PDF) and
 * executive Markdown exporters for `fyra.deck.v1`.
 *
 * Security: Every user-controlled string is strictly HTML-entity escaped.
 */

import {
  HEALTH_STATUS_META,
  PROVENANCE_MODE_META,
  type CoverSlide,
  type DeckDocument,
  type DeckSlide,
  type DeckTheme,
  type KpiGridSlide,
  type NextWeekPlanSlide,
  type ProgressTimelineSlide,
  type RiskMatrixSlide,
  type SummarySplitSlide,
} from './schema.ts'

const HTML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

/** Escape HTML special characters so untrusted user text cannot inject markup or scripts. */
export function escapeHtml(value: unknown): string {
  const str = typeof value === 'string' ? value : String(value ?? '')
  return str.replace(/[&<>"']/g, ch => HTML_ESCAPE_MAP[ch] ?? ch)
}

function escapeMdCell(value: string): string {
  return value.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ')
}

function clampPct(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.max(0, Math.min(100, Math.round(value)))
}

interface ThemePalette {
  bg: string
  bg2: string
  surface: string
  surfaceAlt: string
  border: string
  ink: string
  muted: string
  accent: string
  accentSoft: string
  success: string
  warning: string
  danger: string
  gridLine: string
  pageBackdrop: string
}

const THEME_PALETTES: Record<DeckTheme, ThemePalette> = {
  'executive-slate': {
    bg: '#0b1120',
    bg2: '#131d33',
    surface: 'rgba(255, 255, 255, 0.045)',
    surfaceAlt: 'rgba(255, 255, 255, 0.075)',
    border: 'rgba(148, 163, 184, 0.2)',
    ink: '#f8fafc',
    muted: '#94a3b8',
    accent: '#3b82f6',
    accentSoft: 'rgba(59, 130, 246, 0.16)',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    gridLine: 'rgba(148, 163, 184, 0.07)',
    pageBackdrop: '#050811',
  },
  'blueprint-blue': {
    bg: '#07182e',
    bg2: '#0d2647',
    surface: 'rgba(56, 189, 248, 0.07)',
    surfaceAlt: 'rgba(56, 189, 248, 0.12)',
    border: 'rgba(56, 189, 248, 0.24)',
    ink: '#f0f9ff',
    muted: '#93c5fd',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.18)',
    success: '#34d399',
    warning: '#fbbf24',
    danger: '#f87171',
    gridLine: 'rgba(56, 189, 248, 0.09)',
    pageBackdrop: '#040d1a',
  },
  'warm-paper': {
    bg: '#faf8f4',
    bg2: '#f2ede4',
    surface: '#ffffff',
    surfaceAlt: '#f6f2ea',
    border: 'rgba(24, 24, 27, 0.12)',
    ink: '#18181b',
    muted: '#52525b',
    accent: '#2563eb',
    accentSoft: 'rgba(37, 99, 235, 0.1)',
    success: '#059669',
    warning: '#d97706',
    danger: '#dc2626',
    gridLine: 'rgba(24, 24, 27, 0.05)',
    pageBackdrop: '#e7e2d9',
  },
}

function renderGaugeSvg(score: number, palette: ThemePalette): string {
  const safeScore = clampPct(score)
  const r = 56
  const c = 2 * Math.PI * r
  const offset = c * (1 - safeScore / 100)
  const stroke =
    safeScore >= 80 ? palette.success : safeScore >= 60 ? palette.warning : palette.danger
  return `<svg viewBox="0 0 144 144" width="144" height="144" aria-label="健康度 ${safeScore}">
    <circle cx="72" cy="72" r="${r}" fill="none" stroke="${palette.border}" stroke-width="11"/>
    <circle cx="72" cy="72" r="${r}" fill="none" stroke="${stroke}" stroke-width="11"
      stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
      transform="rotate(-90 72 72)"/>
    <text x="72" y="70" text-anchor="middle" fill="${palette.ink}" font-size="34" font-weight="700" font-family="ui-sans-serif, system-ui, sans-serif">${safeScore}</text>
    <text x="72" y="92" text-anchor="middle" fill="${palette.muted}" font-size="11" font-family="ui-sans-serif, system-ui, sans-serif">/ 100 分</text>
  </svg>`
}

function renderRiskDonutSvg(items: RiskMatrixSlide['items'], palette: ThemePalette): string {
  const p0 = items.filter(i => i.severity === 'P0').length
  const p1 = items.filter(i => i.severity === 'P1').length
  const p2 = items.filter(i => i.severity === 'P2').length
  const total = p0 + p1 + p2
  const r = 52
  const c = 2 * Math.PI * r

  const segments: Array<{ count: number; color: string }> = [
    { count: p0, color: palette.danger },
    { count: p1, color: palette.warning },
    { count: p2, color: palette.accent },
  ]

  let cumulative = 0
  const arcs =
    total === 0
      ? `<circle cx="70" cy="70" r="${r}" fill="none" stroke="${palette.success}" stroke-width="14" opacity="0.7"/>`
      : segments
          .filter(s => s.count > 0)
          .map(s => {
            const len = (s.count / total) * c
            const dash = `${len.toFixed(2)} ${(c - len).toFixed(2)}`
            const rot = (cumulative / total) * 360 - 90
            cumulative += s.count
            return `<circle cx="70" cy="70" r="${r}" fill="none" stroke="${s.color}" stroke-width="14" stroke-dasharray="${dash}" transform="rotate(${rot.toFixed(1)} 70 70)"/>`
          })
          .join('')

  return `<svg viewBox="0 0 140 140" width="140" height="140" aria-label="风险分布共 ${total} 项">
    <circle cx="70" cy="70" r="${r}" fill="none" stroke="${palette.border}" stroke-width="14"/>
    ${arcs}
    <text x="70" y="68" text-anchor="middle" fill="${palette.ink}" font-size="30" font-weight="700" font-family="ui-sans-serif, system-ui, sans-serif">${total}</text>
    <text x="70" y="88" text-anchor="middle" fill="${palette.muted}" font-size="11" font-family="ui-sans-serif, system-ui, sans-serif">活跃风险</text>
  </svg>`
}

function renderCoverSlideHtml(slide: CoverSlide): string {
  const highlights = slide.highlights
    .map(item => `<div class="cover-hl"><span class="hl-bar"></span><span>${escapeHtml(item)}</span></div>`)
    .join('')
  return `<div class="slide-body cover-layout">
    <div class="cover-top">
      <span class="pill accent">${escapeHtml(slide.periodBadge)}</span>
      <span class="pill verdict-${escapeHtml(slide.verdictLevel)}"><span class="dot"></span>${escapeHtml(slide.verdictLabel)}</span>
    </div>
    <div class="cover-hero">
      <h1>${escapeHtml(slide.title)}</h1>
      ${slide.subtitle ? `<p class="cover-sub">${escapeHtml(slide.subtitle)}</p>` : ''}
    </div>
    <div class="cover-meta">
      <div><span class="meta-k">汇报单元</span><strong>${escapeHtml(slide.department || '项目团队')}</strong></div>
      <div><span class="meta-k">汇报人</span><strong>${escapeHtml(slide.presenter || '项目负责人')}</strong></div>
    </div>
    <div class="cover-highlights">${highlights}</div>
    <div class="cover-foot">${escapeHtml(slide.dataSourceNote)}</div>
  </div>`
}

function renderKpiGridHtml(slide: KpiGridSlide, palette: ThemePalette): string {
  const cards = slide.metrics
    .map(m => {
      const trendGlyph = m.trend === 'up' ? '↑' : m.trend === 'down' ? '↓' : '→'
      return `<div class="kpi-card tone-${escapeHtml(m.tone)}">
        <div class="kpi-head">
          <span class="kpi-label">${escapeHtml(m.label)}</span>
          ${m.delta ? `<span class="kpi-delta">${trendGlyph} ${escapeHtml(m.delta)}</span>` : ''}
        </div>
        <div class="kpi-val">${escapeHtml(m.value)}${m.unit ? `<span class="kpi-unit">${escapeHtml(m.unit)}</span>` : ''}</div>
        ${m.target ? `<div class="kpi-target">${escapeHtml(m.target)}</div>` : ''}
      </div>`
    })
    .join('')

  return `<div class="slide-body kpi-layout">
    <div class="kpi-hero-box">
      ${renderGaugeSvg(slide.score, palette)}
      <div class="kpi-score-label">${escapeHtml(slide.scoreLabel)}</div>
      <p class="kpi-summary">${escapeHtml(slide.summary)}</p>
    </div>
    <div class="kpi-grid">${cards}</div>
  </div>`
}

function renderProgressHtml(slide: ProgressTimelineSlide): string {
  const statusLabels: Record<string, string> = {
    done: '已完成',
    'on-track': '正常推进',
    'at-risk': '存在风险',
    delayed: '已滞后',
  }
  const rows = slide.milestones
    .map(ms => {
      const planned = clampPct(ms.plannedPercent)
      const actual = clampPct(ms.actualPercent)
      const diff = actual - planned
      const diffText = diff === 0 ? '持平' : `${diff > 0 ? '+' : ''}${diff}%`
      return `<div class="ms-row">
        <div class="ms-top">
          <span class="ms-name">${escapeHtml(ms.name)}</span>
          <span class="ms-meta">${escapeHtml(ms.owner)} · ${escapeHtml(ms.dueDate)} · <span class="chip ms-${escapeHtml(ms.status)}">${escapeHtml(statusLabels[ms.status] ?? ms.status)}</span></span>
        </div>
        <div class="ms-bars">
          <div class="bar-track"><div class="bar-planned" style="width:${planned}%"></div><div class="bar-actual ms-bg-${escapeHtml(ms.status)}" style="width:${actual}%"></div></div>
          <span class="ms-pct">${actual}% <small>(计划 ${planned}% · ${diffText})</small></span>
        </div>
        ${ms.note ? `<div class="ms-note">${escapeHtml(ms.note)}</div>` : ''}
      </div>`
    })
    .join('')

  const highlights = slide.completedHighlights
    .map(item => `<li>${escapeHtml(item)}</li>`)
    .join('')

  return `<div class="slide-body progress-layout">
    <div class="progress-left">
      <div class="overall-strip">
        <span>总体形象进度</span>
        <strong>${clampPct(slide.overallPercent)}%</strong>
      </div>
      <div class="ms-list">${rows || '<div class="empty-tip">暂无里程碑条目</div>'}</div>
    </div>
    <div class="progress-right">
      <h3>本期完成亮点</h3>
      <ul class="check-list">${highlights}</ul>
    </div>
  </div>`
}

function renderRiskHtml(slide: RiskMatrixSlide, palette: ThemePalette): string {
  const p0 = slide.items.filter(i => i.severity === 'P0').length
  const p1 = slide.items.filter(i => i.severity === 'P1').length
  const p2 = slide.items.filter(i => i.severity === 'P2').length
  const statusMap: Record<string, string> = {
    open: '待处置',
    mitigating: '缓解中',
    closed: '已闭环',
  }
  const cards = slide.items
    .map(
      item => `<div class="risk-card sev-${escapeHtml(item.severity)}">
        <div class="risk-head">
          <span class="sev-pill sev-${escapeHtml(item.severity)}">${escapeHtml(item.severity)}</span>
          <span class="domain-tag">${escapeHtml(item.domain)}</span>
          <strong class="risk-title">${escapeHtml(item.title)}</strong>
          <span class="risk-st">${escapeHtml(statusMap[item.status] ?? item.status)}</span>
        </div>
        <div class="risk-body">
          ${item.impact ? `<div><span>影响：</span>${escapeHtml(item.impact)}</div>` : ''}
          ${item.mitigation ? `<div><span>措施：</span>${escapeHtml(item.mitigation)}</div>` : ''}
        </div>
        <div class="risk-foot">责任人：${escapeHtml(item.owner)} · 节点：${escapeHtml(item.dueDate)}</div>
      </div>`,
    )
    .join('')

  return `<div class="slide-body risk-layout">
    <div class="risk-summary">
      ${renderRiskDonutSvg(slide.items, palette)}
      <div class="risk-legend">
        <div><span class="sw danger"></span>P0 阻断 <strong>${p0}</strong></div>
        <div><span class="sw warning"></span>P1 关注 <strong>${p1}</strong></div>
        <div><span class="sw accent"></span>P2 常规 <strong>${p2}</strong></div>
      </div>
    </div>
    <div class="risk-list">${cards || '<div class="empty-tip">当前无活跃风险项，运行态势健康。</div>'}</div>
  </div>`
}

function renderNextWeekHtml(slide: NextWeekPlanSlide): string {
  const prioLabel: Record<string, string> = { high: '高优', medium: '中优', low: '常规' }
  const prios = slide.priorities
    .map(
      p => `<div class="plan-item">
        <div class="plan-head">
          <span class="prio-badge prio-${escapeHtml(p.priority)}">${escapeHtml(prioLabel[p.priority] ?? p.priority)}</span>
          <strong>${escapeHtml(p.title)}</strong>
        </div>
        <div class="plan-meta">交付物：${escapeHtml(p.deliverable)} · ${escapeHtml(p.owner)} · ${escapeHtml(p.targetDate)}</div>
      </div>`,
    )
    .join('')

  const escs = slide.escalations
    .map(
      e => `<div class="esc-item urg-${escapeHtml(e.urgency)}">
        <div class="esc-head">
          <span class="urg-pill">${e.urgency === 'urgent' ? '紧急协调' : '常规协调'}</span>
          <strong>${escapeHtml(e.title)}</strong>
        </div>
        <div class="esc-need">需配合方：${escapeHtml(e.needFrom)}</div>
        ${e.context ? `<p class="esc-ctx">${escapeHtml(e.context)}</p>` : ''}
      </div>`,
    )
    .join('')

  return `<div class="slide-body plan-layout">
    <div class="plan-col">
      <h3>下周重点推进事项</h3>
      <div class="plan-list">${prios || '<div class="empty-tip">暂无排期任务</div>'}</div>
    </div>
    <div class="esc-col">
      <h3>需决策 / 协调事项</h3>
      <div class="esc-list">${escs || '<div class="empty-tip">暂无升级协调事项</div>'}</div>
    </div>
  </div>`
}

function renderSummarySplitHtml(slide: SummarySplitSlide): string {
  const left = slide.leftPoints.map(p => `<li>${escapeHtml(p)}</li>`).join('')
  const right = slide.rightPoints.map(p => `<li>${escapeHtml(p)}</li>`).join('')
  return `<div class="slide-body summary-layout">
    <div class="split-cols">
      <div class="split-box">
        <h3>${escapeHtml(slide.leftTitle)}</h3>
        <ul>${left}</ul>
      </div>
      <div class="split-box">
        <h3>${escapeHtml(slide.rightTitle)}</h3>
        <ul>${right}</ul>
      </div>
    </div>
    ${
      slide.aiObservation
        ? `<div class="ai-box"><span class="ai-tag">✦ AI 洞察</span><p>${escapeHtml(slide.aiObservation)}</p></div>`
        : ''
    }
    ${slide.callout ? `<div class="callout-box">${escapeHtml(slide.callout)}</div>` : ''}
  </div>`
}

function renderSlideSectionHtml(
  slide: DeckSlide,
  index: number,
  total: number,
  deck: DeckDocument,
  palette: ThemePalette,
): string {
  let body = ''
  switch (slide.type) {
    case 'cover':
      body = renderCoverSlideHtml(slide)
      break
    case 'kpi-grid':
      body = renderKpiGridHtml(slide, palette)
      break
    case 'progress-timeline':
      body = renderProgressHtml(slide)
      break
    case 'risk-matrix':
      body = renderRiskHtml(slide, palette)
      break
    case 'next-week-plan':
      body = renderNextWeekHtml(slide)
      break
    case 'summary-split':
      body = renderSummarySplitHtml(slide)
      break
  }

  const header =
    slide.type === 'cover'
      ? ''
      : `<header class="slide-header">
          <div>
            <h2>${escapeHtml(slide.title)}</h2>
            ${slide.subtitle ? `<p>${escapeHtml(slide.subtitle)}</p>` : ''}
          </div>
          <span class="slide-badge">${escapeHtml(deck.period)}</span>
        </header>`

  return `<section class="slide-frame${index === 0 ? ' is-active' : ''}" data-index="${index}" data-notes="${escapeHtml(slide.notes ?? '')}">
    <div class="slide-canvas">
      ${header}
      ${body}
      <footer class="slide-footer">
        <span>${escapeHtml(deck.workspaceName)} · ${escapeHtml(PROVENANCE_MODE_META[deck.provenance.mode].shortLabel)}</span>
        <span>${index + 1} / ${total}</span>
      </footer>
    </div>
  </section>`
}

/**
 * Export a `fyra.deck.v1` deck to a self-contained, zero-CDN standalone HTML
 * slide presentation with keyboard controls, fullscreen mode, and A4 landscape PDF print layout.
 */
export function exportDeckToHtml(deck: DeckDocument): string {
  const palette = THEME_PALETTES[deck.theme] ?? THEME_PALETTES['executive-slate']
  const total = deck.slides.length
  const slidesHtml = deck.slides
    .map((slide, idx) => renderSlideSectionHtml(slide, idx, total, deck, palette))
    .join('\n')

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(deck.title)} - FyraDeck</title>
<style>
  :root {
    --bg: ${palette.bg};
    --bg2: ${palette.bg2};
    --surface: ${palette.surface};
    --surface-alt: ${palette.surfaceAlt};
    --border: ${palette.border};
    --ink: ${palette.ink};
    --muted: ${palette.muted};
    --accent: ${palette.accent};
    --accent-soft: ${palette.accentSoft};
    --success: ${palette.success};
    --warning: ${palette.warning};
    --danger: ${palette.danger};
    --grid: ${palette.gridLine};
    --backdrop: ${palette.pageBackdrop};
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    height: 100%;
    background: var(--backdrop);
    color: var(--ink);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .deck-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px 24px 72px;
  }
  .slide-frame {
    display: none;
    width: min(100%, 1180px, calc((100vh - 104px) * 16 / 9));
    aspect-ratio: 16 / 9;
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
    border: 1px solid var(--border);
  }
  .slide-frame.is-active { display: block; }
  :fullscreen .deck-shell {
    padding: 0;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
  }
  :fullscreen .slide-frame {
    width: 100vw;
    height: 100vh;
    max-width: none;
    aspect-ratio: auto;
    border-radius: 0;
    border: none;
    box-shadow: none;
  }
  :fullscreen .slide-canvas {
    padding: clamp(36px, 5.5vh, 72px) clamp(44px, 6vw, 96px) clamp(26px, 4vh, 48px);
  }
  :fullscreen .slide-header h2 { font-size: clamp(26px, 2.8vw, 42px); }
  :fullscreen .deck-controls { opacity: 0.32; transition: opacity 0.2s ease; }
  :fullscreen .deck-controls:hover { opacity: 1; }
  .slide-canvas {
    width: 100%;
    height: 100%;
    padding: 34px 42px 24px;
    display: flex;
    flex-direction: column;
    background:
      linear-gradient(var(--grid) 1px, transparent 1px),
      linear-gradient(90deg, var(--grid) 1px, transparent 1px),
      radial-gradient(circle at 88% 12%, var(--accent-soft), transparent 46%),
      linear-gradient(145deg, var(--bg), var(--bg2));
    background-size: 36px 36px, 36px 36px, 100% 100%, 100% 100%;
  }
  .slide-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 18px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--border);
  }
  .slide-header h2 { margin: 0; font-size: 24px; letter-spacing: -0.02em; }
  .slide-header p { margin: 4px 0 0; font-size: 13px; color: var(--muted); }
  .slide-badge {
    font-size: 12px; padding: 4px 10px; border-radius: 999px;
    background: var(--accent-soft); color: var(--accent); border: 1px solid var(--border); white-space: nowrap;
  }
  .slide-body { flex: 1; min-height: 0; overflow: hidden; }
  .slide-footer {
    margin-top: 12px;
    padding-top: 8px;
    border-top: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--muted);
  }
  .cover-layout { display: flex; flex-direction: column; justify-content: space-between; }
  .cover-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
  .pill { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; border: 1px solid var(--border); }
  .pill.accent { background: var(--accent-soft); color: var(--accent); }
  .pill .dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
  .verdict-healthy { color: var(--success); background: rgba(16, 185, 129, 0.14); }
  .verdict-attention { color: var(--warning); background: rgba(245, 158, 11, 0.14); }
  .verdict-critical { color: var(--danger); background: rgba(239, 68, 68, 0.16); }
  .cover-hero h1 { margin: 10px 0 8px; font-size: 36px; line-height: 1.18; letter-spacing: -0.03em; }
  .cover-sub { margin: 0; font-size: 15px; color: var(--muted); max-width: 78%; }
  .cover-meta { display: flex; gap: 36px; font-size: 13px; }
  .cover-meta .meta-k { display: block; font-size: 11px; color: var(--muted); margin-bottom: 2px; }
  .cover-highlights { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }
  .cover-hl { display: flex; gap: 10px; align-items: flex-start; padding: 10px 12px; border-radius: 10px; background: var(--surface); border: 1px solid var(--border); font-size: 12.5px; line-height: 1.45; }
  .hl-bar { width: 3px; align-self: stretch; border-radius: 3px; background: var(--accent); flex-shrink: 0; }
  .cover-foot { font-size: 11.5px; color: var(--muted); }
  .kpi-layout { display: grid; grid-template-columns: 270px 1fr; gap: 20px; align-items: stretch; }
  .kpi-hero-box { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 8px; }
  .kpi-score-label { font-size: 14px; font-weight: 600; }
  .kpi-summary { margin: 0; font-size: 12px; line-height: 1.55; color: var(--muted); }
  .kpi-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
  .kpi-card { background: var(--surface); border: 1px solid var(--border); border-top: 3px solid var(--accent); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; }
  .kpi-card.tone-success { border-top-color: var(--success); }
  .kpi-card.tone-warning { border-top-color: var(--warning); }
  .kpi-card.tone-danger { border-top-color: var(--danger); }
  .kpi-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12.5px; color: var(--muted); }
  .kpi-delta { font-size: 11px; padding: 2px 8px; border-radius: 999px; background: var(--surface-alt); color: var(--ink); }
  .kpi-val { font-size: 36px; font-weight: 700; letter-spacing: -0.03em; margin: 8px 0 4px; font-variant-numeric: tabular-nums; }
  .kpi-unit { font-size: 15px; font-weight: 500; color: var(--muted); margin-left: 3px; }
  .kpi-target { font-size: 12px; color: var(--muted); }
  .progress-layout { display: grid; grid-template-columns: 1.6fr 0.9fr; gap: 18px; }
  .overall-strip { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; border-radius: 10px; background: var(--accent-soft); border: 1px solid var(--border); margin-bottom: 10px; font-size: 13px; }
  .overall-strip strong { font-size: 20px; color: var(--accent); }
  .ms-list { display: flex; flex-direction: column; gap: 10px; }
  .ms-row { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; }
  .ms-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12.5px; margin-bottom: 6px; }
  .ms-name { font-weight: 600; }
  .ms-meta { font-size: 11.5px; color: var(--muted); }
  .ms-bars { display: flex; align-items: center; gap: 10px; }
  .bar-track { flex: 1; height: 10px; border-radius: 999px; background: var(--surface-alt); position: relative; overflow: hidden; }
  .bar-planned { position: absolute; inset: 0 auto 0 0; background: var(--border); }
  .bar-actual { position: absolute; inset: 2px auto 2px 0; border-radius: 999px; background: var(--accent); }
  .ms-bg-done { background: var(--success); }
  .ms-bg-at-risk { background: var(--warning); }
  .ms-bg-delayed { background: var(--danger); }
  .ms-pct { font-size: 12px; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .ms-pct small { font-weight: 400; color: var(--muted); }
  .ms-note { margin-top: 4px; font-size: 11px; color: var(--muted); }
  .chip { padding: 1px 7px; border-radius: 999px; font-size: 11px; }
  .ms-done { background: rgba(16, 185, 129, 0.16); color: var(--success); }
  .ms-on-track { background: var(--accent-soft); color: var(--accent); }
  .ms-at-risk { background: rgba(245, 158, 11, 0.16); color: var(--warning); }
  .ms-delayed { background: rgba(239, 68, 68, 0.16); color: var(--danger); }
  .progress-right { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; }
  .progress-right h3, .plan-col h3, .esc-col h3, .split-box h3 { margin: 0 0 10px; font-size: 14px; }
  .check-list, .split-box ul { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 8px; font-size: 12.5px; line-height: 1.5; }
  .risk-layout { display: grid; grid-template-columns: 210px 1fr; gap: 18px; }
  .risk-summary { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; }
  .risk-legend { width: 100%; display: flex; flex-direction: column; gap: 6px; font-size: 12px; }
  .risk-legend div { display: flex; align-items: center; justify-content: space-between; }
  .sw { display: inline-block; width: 9px; height: 9px; border-radius: 2px; margin-right: 6px; }
  .sw.danger { background: var(--danger); }
  .sw.warning { background: var(--warning); }
  .sw.accent { background: var(--accent); }
  .risk-list { display: flex; flex-direction: column; gap: 9px; }
  .risk-card { background: var(--surface); border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 10px; padding: 10px 12px; }
  .risk-card.sev-P0 { border-left-color: var(--danger); }
  .risk-card.sev-P1 { border-left-color: var(--warning); }
  .risk-head { display: flex; align-items: center; gap: 8px; margin-bottom: 5px; font-size: 13px; }
  .risk-title { flex: 1; }
  .sev-pill { font-size: 11px; font-weight: 700; padding: 1px 7px; border-radius: 6px; }
  .sev-pill.sev-P0 { background: rgba(239, 68, 68, 0.18); color: var(--danger); }
  .sev-pill.sev-P1 { background: rgba(245, 158, 11, 0.18); color: var(--warning); }
  .sev-pill.sev-P2 { background: var(--accent-soft); color: var(--accent); }
  .domain-tag, .risk-st { font-size: 11px; color: var(--muted); padding: 1px 6px; border-radius: 5px; background: var(--surface-alt); }
  .risk-body { font-size: 12px; line-height: 1.45; color: var(--ink); display: flex; flex-direction: column; gap: 2px; }
  .risk-body span { color: var(--muted); }
  .risk-foot { margin-top: 5px; font-size: 11px; color: var(--muted); }
  .plan-layout { display: grid; grid-template-columns: 1.35fr 0.95fr; gap: 18px; }
  .plan-col, .esc-col { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; display: flex; flex-direction: column; }
  .esc-col { background: var(--accent-soft); }
  .plan-list, .esc-list { display: flex; flex-direction: column; gap: 9px; }
  .plan-item, .esc-item { background: var(--surface-alt); border: 1px solid var(--border); border-radius: 9px; padding: 9px 11px; }
  .plan-head, .esc-head { display: flex; align-items: center; gap: 8px; font-size: 12.5px; margin-bottom: 4px; }
  .prio-badge, .urg-pill { font-size: 10.5px; font-weight: 700; padding: 2px 7px; border-radius: 999px; }
  .prio-high, .urg-urgent .urg-pill { background: rgba(239, 68, 68, 0.18); color: var(--danger); }
  .prio-medium, .urg-normal .urg-pill { background: rgba(245, 158, 11, 0.18); color: var(--warning); }
  .prio-low { background: var(--accent-soft); color: var(--accent); }
  .plan-meta, .esc-need, .esc-ctx { font-size: 11.5px; color: var(--muted); margin: 2px 0 0; }
  .summary-layout { display: flex; flex-direction: column; gap: 12px; }
  .split-cols { flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .split-box { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; }
  .ai-box { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; background: var(--accent-soft); border: 1px solid var(--border); font-size: 12.5px; }
  .ai-tag { font-weight: 700; color: var(--accent); white-space: nowrap; }
  .ai-box p { margin: 0; line-height: 1.45; }
  .callout-box { padding: 8px 14px; border-radius: 8px; background: var(--surface); border: 1px dashed var(--border); font-size: 11.5px; color: var(--muted); }
  .empty-tip { font-size: 12.5px; color: var(--muted); padding: 12px; text-align: center; }
  .hud {
    position: fixed; bottom: 16px; left: 50%; transform: translateX(-50%);
    display: flex; align-items: center; gap: 8px; padding: 6px 12px;
    border-radius: 999px; background: rgba(15, 23, 42, 0.88); color: #f8fafc;
    border: 1px solid rgba(148, 163, 184, 0.25); backdrop-filter: blur(10px); font-size: 12.5px; z-index: 20;
  }
  .hud button {
    border: 1px solid rgba(148, 163, 184, 0.3); background: transparent; color: #f8fafc;
    padding: 4px 10px; border-radius: 999px; cursor: pointer; font-size: 12px;
  }
  .hud button:hover { background: rgba(255, 255, 255, 0.14); }
  .notes-panel {
    position: fixed; bottom: 60px; left: 50%; transform: translateX(-50%);
    width: min(760px, 92vw); padding: 10px 16px; border-radius: 10px;
    background: rgba(15, 23, 42, 0.92); color: #e2e8f0; border: 1px solid rgba(148, 163, 184, 0.28);
    font-size: 12.5px; line-height: 1.5; display: none; z-index: 19;
  }
  .notes-panel.is-open { display: block; }
  .progress-bar { position: fixed; left: 0; bottom: 0; height: 3px; background: var(--accent); transition: width 180ms ease; z-index: 25; }
  @media print {
    @page { size: A4 landscape; margin: 0; }
    html, body { background: #fff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .deck-shell { display: block; padding: 0; min-height: 0; }
    .hud, .notes-panel, .progress-bar { display: none !important; }
    .slide-frame {
      display: block !important;
      width: 297mm !important;
      height: 210mm !important;
      max-width: none !important;
      border: none !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      break-after: page;
      page-break-after: always;
    }
    .slide-frame:last-child { break-after: auto; page-break-after: auto; }
  }
</style>
</head>
<body>
<main class="deck-shell">
${slidesHtml}
</main>
<div class="notes-panel" id="notesPanel"></div>
<div class="hud" role="toolbar" aria-label="幻灯片控制栏">
  <button type="button" id="prevBtn">← 上一页</button>
  <span id="counter">1 / ${total}</span>
  <button type="button" id="nextBtn">下一页 →</button>
  <button type="button" id="notesBtn">备注 (N)</button>
  <button type="button" id="fsBtn">全屏 (F)</button>
  <button type="button" id="printBtn">打印 PDF</button>
</div>
<div class="progress-bar" id="progressBar" style="width:${total > 0 ? (100 / total).toFixed(2) : 100}%"></div>
<script>
(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide-frame'));
  var counter = document.getElementById('counter');
  var progress = document.getElementById('progressBar');
  var notesPanel = document.getElementById('notesPanel');
  var idx = 0;
  function show(next) {
    if (!slides.length) return;
    idx = Math.max(0, Math.min(slides.length - 1, next));
    slides.forEach(function (el, i) { el.classList.toggle('is-active', i === idx); });
    if (counter) counter.textContent = (idx + 1) + ' / ' + slides.length;
    if (progress) progress.style.width = (((idx + 1) / slides.length) * 100).toFixed(2) + '%';
    if (notesPanel) {
      var text = slides[idx].getAttribute('data-notes') || '本页暂无演讲者备注。';
      notesPanel.textContent = '演讲者备注：' + text;
    }
  }
  function toggleFs() {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  }
  document.getElementById('prevBtn').addEventListener('click', function () { show(idx - 1); });
  document.getElementById('nextBtn').addEventListener('click', function () { show(idx + 1); });
  document.getElementById('notesBtn').addEventListener('click', function () { notesPanel.classList.toggle('is-open'); });
  document.getElementById('fsBtn').addEventListener('click', toggleFs);
  document.getElementById('printBtn').addEventListener('click', function () { window.print(); });
  window.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowRight' || ev.key === ' ' || ev.key === 'PageDown') { ev.preventDefault(); show(idx + 1); }
    else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') { ev.preventDefault(); show(idx - 1); }
    else if (ev.key === 'Home') { ev.preventDefault(); show(0); }
    else if (ev.key === 'End') { ev.preventDefault(); show(slides.length - 1); }
    else if (ev.key === 'f' || ev.key === 'F') { ev.preventDefault(); toggleFs(); }
    else if (ev.key === 'n' || ev.key === 'N') { ev.preventDefault(); notesPanel.classList.toggle('is-open'); }
  });
  show(0);
})();
</script>
</body>
</html>`
}

/**
 * Export a `fyra.deck.v1` deck to a clean executive Markdown briefing with speaker notes.
 */
export function exportDeckToMarkdown(deck: DeckDocument): string {
  const lines: string[] = [
    `# ${deck.title}`,
    '',
    deck.subtitle ? `> ${deck.subtitle}` : '',
    '',
    `- **汇报周期**：${deck.period}`,
    `- **工作空间**：${deck.workspaceName}`,
    `- **汇报人**：${deck.author}`,
    `- **健康度**：${deck.healthScore} / 100（${HEALTH_STATUS_META[deck.healthStatus].label}）`,
    `- **数据来源**：${PROVENANCE_MODE_META[deck.provenance.mode].label} — ${deck.provenance.note}`,
    `- **更新时间**：${deck.updatedAt}`,
    '',
    '---',
    '',
  ]

  deck.slides.forEach((slide, idx) => {
    lines.push(`## ${idx + 1}. ${slide.title}`)
    if (slide.subtitle) {
      lines.push(`*${slide.subtitle}*`)
    }
    lines.push('')

    switch (slide.type) {
      case 'cover':
        lines.push(`- 周期标识：${slide.periodBadge}`)
        lines.push(`- 汇报单元：${slide.department} / 汇报人：${slide.presenter}`)
        lines.push(`- 总体定调：${slide.verdictLabel}`)
        if (slide.highlights.length > 0) {
          lines.push('')
          lines.push('### 核心要点')
          slide.highlights.forEach(h => lines.push(`- ${h}`))
        }
        break

      case 'kpi-grid':
        lines.push(`- **${slide.scoreLabel}**：${slide.score} / 100`)
        if (slide.summary) lines.push(`- 摘要：${slide.summary}`)
        if (slide.metrics.length > 0) {
          lines.push('')
          lines.push('| 指标 | 数值 | 目标基准 | 变化 / 备注 |')
          lines.push('| --- | --- | --- | --- |')
          slide.metrics.forEach(m => {
            lines.push(
              `| ${escapeMdCell(m.label)} | ${escapeMdCell(`${m.value}${m.unit ?? ''}`)} | ${escapeMdCell(m.target ?? '-')} | ${escapeMdCell(m.delta ?? '-')} |`,
            )
          })
        }
        break

      case 'progress-timeline':
        lines.push(`- **总体进度**：${clampPct(slide.overallPercent)}%`)
        if (slide.milestones.length > 0) {
          lines.push('')
          lines.push('| 里程碑 | 责任人 | 计划 | 实际 | 节点 | 状态 |')
          lines.push('| --- | --- | --- | --- | --- | --- |')
          slide.milestones.forEach(ms => {
            lines.push(
              `| ${escapeMdCell(ms.name)} | ${escapeMdCell(ms.owner)} | ${ms.plannedPercent}% | ${ms.actualPercent}% | ${escapeMdCell(ms.dueDate)} | ${escapeMdCell(ms.status)} |`,
            )
          })
        }
        if (slide.completedHighlights.length > 0) {
          lines.push('')
          lines.push('### 本期已完成亮点')
          slide.completedHighlights.forEach(item => lines.push(`- ${item}`))
        }
        break

      case 'risk-matrix':
        if (slide.items.length === 0) {
          lines.push('- 当前无活跃风险项。')
        } else {
          lines.push('| 等级 | 专业 | 风险描述 | 缓解措施 | 责任人 | 截止 | 状态 |')
          lines.push('| --- | --- | --- | --- | --- | --- | --- |')
          slide.items.forEach(item => {
            lines.push(
              `| ${item.severity} | ${escapeMdCell(item.domain)} | ${escapeMdCell(item.title)} | ${escapeMdCell(item.mitigation)} | ${escapeMdCell(item.owner)} | ${escapeMdCell(item.dueDate)} | ${item.status} |`,
            )
          })
        }
        break

      case 'next-week-plan':
        lines.push('### 下周重点推进')
        if (slide.priorities.length === 0) {
          lines.push('- 暂无重点事项')
        } else {
          slide.priorities.forEach(p =>
            lines.push(`- [${p.priority.toUpperCase()}] **${p.title}** — 交付：${p.deliverable}（${p.owner} · ${p.targetDate}）`),
          )
        }
        lines.push('')
        lines.push('### 需决策 / 协调事项')
        if (slide.escalations.length === 0) {
          lines.push('- 暂无升级协调事项')
        } else {
          slide.escalations.forEach(e =>
            lines.push(`- (${e.urgency === 'urgent' ? '紧急' : '常规'}) **${e.title}** — 需配合：${e.needFrom}${e.context ? `；${e.context}` : ''}`),
          )
        }
        break

      case 'summary-split':
        lines.push(`### ${slide.leftTitle}`)
        slide.leftPoints.forEach(p => lines.push(`- ${p}`))
        lines.push('')
        lines.push(`### ${slide.rightTitle}`)
        slide.rightPoints.forEach(p => lines.push(`- ${p}`))
        if (slide.aiObservation) {
          lines.push('')
          lines.push(`> **AI 洞察**：${slide.aiObservation}`)
        }
        if (slide.callout) {
          lines.push('')
          lines.push(`> **提示**：${slide.callout}`)
        }
        break
    }

    if (slide.notes && slide.notes.trim().length > 0) {
      lines.push('')
      lines.push(`> **演讲者备注**：${slide.notes.trim()}`)
    }
    lines.push('')
  })

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n'
}
