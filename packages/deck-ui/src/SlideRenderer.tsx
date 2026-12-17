import React from 'react'
import {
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
} from '@bimcc/fyra-deck-core'
import { useDeckStyles } from './styles.ts'

export interface SlideRendererProps {
  slide: DeckSlide
  theme: DeckTheme
  slideIndex: number
  totalSlides: number
  deck?: Pick<DeckDocument, 'period' | 'workspaceName' | 'provenance'>
  interactive?: boolean
  className?: string
}

const VIRTUAL_WIDTH = 960

function clampPct(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.max(0, Math.min(100, Math.round(value)))
}

function HealthRadialSvg({ score }: { score: number }) {
  const safe = clampPct(score)
  const r = 58
  const circumference = 2 * Math.PI * r
  const offset = circumference * (1 - safe / 100)
  const strokeVar =
    safe >= 80 ? 'var(--sc-success)' : safe >= 60 ? 'var(--sc-warning)' : 'var(--sc-danger)'

  return (
    <svg viewBox="0 0 152 152" width="148" height="148" role="img" aria-label={`健康度评分 ${safe} 分`}>
      <circle
        cx="76"
        cy="76"
        r={r + 9}
        fill="none"
        stroke="var(--sc-border)"
        strokeWidth="1"
        strokeDasharray="3 5"
        opacity="0.7"
      />
      <circle
        cx="76"
        cy="76"
        r={r}
        fill="none"
        stroke="var(--sc-border)"
        strokeWidth="11"
      />
      <circle
        cx="76"
        cy="76"
        r={r}
        fill="none"
        stroke={strokeVar}
        strokeWidth="11"
        strokeLinecap="round"
        strokeDasharray={circumference.toFixed(2)}
        strokeDashoffset={offset.toFixed(2)}
        transform="rotate(-90 76 76)"
        style={{ transition: 'stroke-dashoffset 420ms cubic-bezier(0.16, 1, 0.3, 1)' }}
      />
      <text
        x="76"
        y="74"
        textAnchor="middle"
        fill="var(--sc-ink)"
        fontSize="38"
        fontWeight="800"
        style={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {safe}
      </text>
      <text x="76" y="96" textAnchor="middle" fill="var(--sc-muted)" fontSize="11.5" fontWeight="500">
        / 100 分
      </text>
    </svg>
  )
}

function RiskDonutSvg({ items }: { items: RiskMatrixSlide['items'] }) {
  const p0 = items.filter(i => i.severity === 'P0').length
  const p1 = items.filter(i => i.severity === 'P1').length
  const p2 = items.filter(i => i.severity === 'P2').length
  const total = p0 + p1 + p2
  const r = 52
  const c = 2 * Math.PI * r

  const segments = [
    { key: 'P0', count: p0, color: 'var(--sc-danger)' },
    { key: 'P1', count: p1, color: 'var(--sc-warning)' },
    { key: 'P2', count: p2, color: 'var(--sc-accent)' },
  ].filter(seg => seg.count > 0)

  let acc = 0
  return (
    <svg viewBox="0 0 144 144" width="140" height="140" role="img" aria-label={`风险总数 ${total}`}>
      <circle cx="72" cy="72" r={r} fill="none" stroke="var(--sc-border)" strokeWidth="14" />
      {total === 0 ? (
        <circle
          cx="72"
          cy="72"
          r={r}
          fill="none"
          stroke="var(--sc-success)"
          strokeWidth="14"
          opacity="0.72"
        />
      ) : (
        segments.map(seg => {
          const len = (seg.count / total) * c
          const rotation = (acc / total) * 360 - 90
          acc += seg.count
          return (
            <circle
              key={seg.key}
              cx="72"
              cy="72"
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth="14"
              strokeDasharray={`${len.toFixed(2)} ${(c - len).toFixed(2)}`}
              transform={`rotate(${rotation.toFixed(2)} 72 72)`}
            />
          )
        })
      )}
      <text
        x="72"
        y="71"
        textAnchor="middle"
        fill="var(--sc-ink)"
        fontSize="32"
        fontWeight="800"
        style={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {total}
      </text>
      <text x="72" y="91" textAnchor="middle" fill="var(--sc-muted)" fontSize="11">
        {total === 0 ? '零告警' : '风险项'}
      </text>
    </svg>
  )
}

function CoverMeshSvg() {
  return (
    <svg className="fd-cover-mesh" viewBox="0 0 420 280" aria-hidden="true">
      <defs>
        <linearGradient id="fdMeshGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--sc-accent)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--sc-accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="330" cy="60" r="145" fill="url(#fdMeshGrad)" />
      <path
        d="M 180 28 L 392 28 L 392 210"
        fill="none"
        stroke="var(--sc-border)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <path d="M 378 28 L 392 28 L 392 42" fill="none" stroke="var(--sc-accent)" strokeWidth="2" />
      <circle cx="290" cy="96" r="52" fill="none" stroke="var(--sc-border)" strokeWidth="1" />
      <circle cx="290" cy="96" r="88" fill="none" stroke="var(--sc-border)" strokeWidth="1" opacity="0.55" />
    </svg>
  )
}

function CheckIconSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true">
      <circle cx="8" cy="8" r="7" fill="color-mix(in srgb, var(--sc-success) 20%, transparent)" />
      <path
        d="M5 8.2 L7.1 10.3 L11.2 5.8"
        fill="none"
        stroke="var(--sc-success)"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CoverSlideView({ slide }: { slide: CoverSlide }) {
  return (
    <div className="fd-cover">
      <div className="fd-cover-top">
        <span className="fd-pill is-accent">{slide.periodBadge}</span>
        <span className={`fd-pill is-${slide.verdictLevel}`}>
          <span className="fd-dot" />
          {slide.verdictLabel}
        </span>
      </div>

      <div className="fd-cover-hero">
        <h1>{slide.title}</h1>
        {slide.subtitle ? <p>{slide.subtitle}</p> : null}
      </div>

      <div className="fd-cover-meta">
        <div>
          <span className="fd-cover-meta-k">汇报单元 / 部门</span>
          <span className="fd-cover-meta-v">{slide.department || '项目管理团队'}</span>
        </div>
        <div>
          <span className="fd-cover-meta-k">主讲 / 汇报人</span>
          <span className="fd-cover-meta-v">{slide.presenter || '项目负责人'}</span>
        </div>
      </div>

      <div className="fd-cover-highlights">
        {slide.highlights.slice(0, 3).map((item, idx) => (
          <div key={idx} className="fd-cover-hl">
            <span className="fd-cover-hl-bar" />
            <span>{item}</span>
          </div>
        ))}
      </div>

      <div className="fd-cover-prov">{slide.dataSourceNote}</div>
    </div>
  )
}

function KpiGridSlideView({ slide }: { slide: KpiGridSlide }) {
  return (
    <div className="fd-kpi-layout">
      <div className="fd-kpi-hero">
        <HealthRadialSvg score={slide.score} />
        <div className="fd-kpi-score-title">{slide.scoreLabel}</div>
        <p className="fd-kpi-summary">{slide.summary}</p>
      </div>

      <div className="fd-kpi-cards">
        {slide.metrics.slice(0, 4).map(metric => {
          const arrow = metric.trend === 'up' ? '↑' : metric.trend === 'down' ? '↓' : '→'
          return (
            <div key={metric.id} className={`fd-kpi-card tone-${metric.tone}`}>
              <div className="fd-kpi-card-top">
                <span className="fd-kpi-label">{metric.label}</span>
                {metric.delta ? (
                  <span className="fd-kpi-delta">
                    {arrow} {metric.delta}
                  </span>
                ) : null}
              </div>
              <div className="fd-kpi-value">
                {metric.value}
                {metric.unit ? <span className="fd-kpi-unit">{metric.unit}</span> : null}
              </div>
              <div className="fd-kpi-target">{metric.target || '阶段执行追踪'}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ProgressTimelineSlideView({ slide }: { slide: ProgressTimelineSlide }) {
  const statusLabels: Record<string, string> = {
    done: '已完成',
    'on-track': '按计划',
    'at-risk': '有风险',
    delayed: '已滞后',
  }
  const overall = clampPct(slide.overallPercent)

  return (
    <div className="fd-prog-layout">
      <div className="fd-prog-main">
        <div className="fd-prog-overall">
          <span style={{ fontSize: 12.5, fontWeight: 600 }}>总体形象进度</span>
          <div className="fd-prog-overall-bar">
            <div className="fd-prog-overall-fill" style={{ width: `${overall}%` }} />
          </div>
          <strong style={{ fontSize: 18, color: 'var(--sc-accent)', fontVariantNumeric: 'tabular-nums' }}>
            {overall}%
          </strong>
        </div>

        <div className="fd-ms-list">
          {slide.milestones.slice(0, 4).map(ms => {
            const planned = clampPct(ms.plannedPercent)
            const actual = clampPct(ms.actualPercent)
            const delta = actual - planned
            const deltaStr = delta === 0 ? '持平' : `${delta > 0 ? '+' : ''}${delta}%`
            return (
              <div key={ms.id} className="fd-ms-row">
                <div className="fd-ms-head">
                  <span className="fd-ms-name">{ms.name}</span>
                  <span className="fd-ms-meta">
                    <span>{ms.owner}</span>
                    <span>·</span>
                    <span>{ms.dueDate}</span>
                    <span className={`fd-ms-chip st-${ms.status}`}>
                      {statusLabels[ms.status] ?? ms.status}
                    </span>
                  </span>
                </div>
                <div className="fd-ms-tracks">
                  <div className="fd-gantt">
                    <div className="fd-gantt-track" title={`计划进度 ${planned}%`}>
                      <div className="fd-gantt-planned" style={{ width: `${planned}%` }} />
                    </div>
                    <div className="fd-gantt-track" title={`实际进度 ${actual}%`}>
                      <div
                        className={`fd-gantt-actual st-${ms.status}`}
                        style={{ width: `${actual}%` }}
                      />
                    </div>
                  </div>
                  <div className="fd-ms-nums">
                    {actual}%<span>计划 {planned}% ({deltaStr})</span>
                  </div>
                </div>
                {ms.note ? <div className="fd-ms-note">{ms.note}</div> : null}
              </div>
            )
          })}
        </div>
      </div>

      <div className="fd-prog-side">
        <h3 className="fd-side-title">本期完成亮点</h3>
        <ul className="fd-check-list">
          {slide.completedHighlights.slice(0, 5).map((item, idx) => (
            <li key={idx}>
              <CheckIconSvg />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function RiskMatrixSlideView({ slide }: { slide: RiskMatrixSlide }) {
  const p0 = slide.items.filter(i => i.severity === 'P0').length
  const p1 = slide.items.filter(i => i.severity === 'P1').length
  const p2 = slide.items.filter(i => i.severity === 'P2').length
  const statusLabels: Record<string, string> = {
    open: '待处置',
    mitigating: '缓解中',
    closed: '已闭环',
  }

  return (
    <div className="fd-risk-layout">
      <div className="fd-risk-summary">
        <RiskDonutSvg items={slide.items} />
        <div className="fd-risk-legend">
          <div className="fd-risk-legend-row">
            <span>
              <span className="fd-risk-swatch" style={{ background: 'var(--sc-danger)' }} />
              P0 阻断
            </span>
            <strong>{p0}</strong>
          </div>
          <div className="fd-risk-legend-row">
            <span>
              <span className="fd-risk-swatch" style={{ background: 'var(--sc-warning)' }} />
              P1 关注
            </span>
            <strong>{p1}</strong>
          </div>
          <div className="fd-risk-legend-row">
            <span>
              <span className="fd-risk-swatch" style={{ background: 'var(--sc-accent)' }} />
              P2 常规
            </span>
            <strong>{p2}</strong>
          </div>
        </div>
      </div>

      <div className="fd-risk-cards">
        {slide.items.length === 0 ? (
          <div className="fd-risk-empty">
            <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
              <path
                d="M21 4 L35 10 V20 C35 29 29 35 21 38 C13 35 7 29 7 20 V10 Z"
                fill="color-mix(in srgb, var(--sc-success) 16%, transparent)"
                stroke="var(--sc-success)"
                strokeWidth="2"
              />
              <path
                d="M15 21.5 L19.2 25.7 L27.5 16.8"
                fill="none"
                stroke="var(--sc-success)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <strong style={{ fontSize: 15 }}>当前无未闭环风险项</strong>
            <span style={{ fontSize: 12, color: 'var(--sc-muted)' }}>
              所有工作台预警均已清零；如有线下风险，可在右侧编辑器添加。
            </span>
          </div>
        ) : (
          slide.items.slice(0, 4).map(item => (
            <div key={item.id} className={`fd-risk-card sev-${item.severity}`}>
              <div className="fd-risk-card-top">
                <span className={`fd-sev-pill sev-${item.severity}`}>{item.severity}</span>
                <span className="fd-tag">{item.domain}</span>
                <span className="fd-risk-title">{item.title}</span>
                <span className="fd-tag">{statusLabels[item.status] ?? item.status}</span>
              </div>
              <div className="fd-risk-detail">
                {item.impact ? (
                  <div>
                    <span>影响：</span>
                    {item.impact}
                  </div>
                ) : null}
                {item.mitigation ? (
                  <div>
                    <span>措施：</span>
                    {item.mitigation}
                  </div>
                ) : null}
              </div>
              <div className="fd-risk-foot">
                <span>责任人：{item.owner}</span>
                <span>目标闭环：{item.dueDate}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

function NextWeekPlanSlideView({ slide }: { slide: NextWeekPlanSlide }) {
  const prioMap: Record<string, string> = { high: '高优', medium: '中优', low: '常规' }

  return (
    <div className="fd-plan-layout">
      <div className="fd-plan-col">
        <h3 className="fd-side-title">下周重点推进事项</h3>
        {slide.priorities.length === 0 ? (
          <div className="fd-plan-meta">暂无排期任务，可在右侧编辑器添加。</div>
        ) : (
          slide.priorities.slice(0, 4).map(prio => (
            <div key={prio.id} className="fd-plan-item">
              <div className="fd-plan-item-top">
                <span className={`fd-prio-pill p-${prio.priority}`}>
                  {prioMap[prio.priority] ?? prio.priority}
                </span>
                <span>{prio.title}</span>
              </div>
              <div className="fd-plan-meta">
                交付物：{prio.deliverable} · {prio.owner} · {prio.targetDate}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="fd-esc-col">
        <h3 className="fd-side-title">需决策 / 协调事项</h3>
        {slide.escalations.length === 0 ? (
          <div className="fd-plan-meta">本期无跨部门升级协调事项。</div>
        ) : (
          slide.escalations.slice(0, 3).map(esc => (
            <div key={esc.id} className="fd-esc-item">
              <div className="fd-plan-item-top">
                <span className={`fd-prio-pill ${esc.urgency === 'urgent' ? 'p-high' : 'p-medium'}`}>
                  {esc.urgency === 'urgent' ? '紧急协调' : '常规协调'}
                </span>
                <span>{esc.title}</span>
              </div>
              <div className="fd-plan-meta">需配合方：{esc.needFrom}</div>
              {esc.context ? <div className="fd-plan-meta">{esc.context}</div> : null}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

function SummarySplitSlideView({ slide }: { slide: SummarySplitSlide }) {
  return (
    <div className="fd-summary-layout">
      <div className="fd-split-grid">
        <div className="fd-split-card">
          <h3 className="fd-side-title">{slide.leftTitle}</h3>
          <ul className="fd-split-list">
            {slide.leftPoints.slice(0, 4).map((point, idx) => (
              <li key={idx}>
                <span className="fd-split-num">{idx + 1}</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="fd-split-card">
          <h3 className="fd-side-title">{slide.rightTitle}</h3>
          <ul className="fd-split-list">
            {slide.rightPoints.slice(0, 4).map((point, idx) => (
              <li key={idx}>
                <span className="fd-split-num">{idx + 1}</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {slide.aiObservation ? (
        <div className="fd-ai-callout">
          <span className="fd-ai-badge">✦ AI 哨兵洞察</span>
          <span>{slide.aiObservation}</span>
        </div>
      ) : null}

      {slide.callout ? <div className="fd-callout-strip">{slide.callout}</div> : null}
    </div>
  )
}

/**
 * Crisp 16:9 slide renderer using canonical 960×540 virtual stage scaling so
 * filmstrip thumbnails, studio canvas, and fullscreen slides remain pixel-consistent.
 */
export function SlideRenderer({
  slide,
  theme,
  slideIndex,
  totalSlides,
  deck,
  interactive = true,
  className,
}: SlideRendererProps) {
  useDeckStyles()

  const wrapperRef = React.useRef<HTMLDivElement | null>(null)
  const [scale, setScale] = React.useState<number>(1)

  React.useEffect(() => {
    const el = wrapperRef.current
    if (!el) return

    const updateScale = () => {
      const width = el.clientWidth
      if (width > 0) {
        setScale(width / VIRTUAL_WIDTH)
      }
    }

    updateScale()

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateScale)
      observer.observe(el)
      return () => observer.disconnect()
    }
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [])

  let bodyNode: React.ReactNode = null
  switch (slide.type) {
    case 'cover':
      bodyNode = <CoverSlideView slide={slide} />
      break
    case 'kpi-grid':
      bodyNode = <KpiGridSlideView slide={slide} />
      break
    case 'progress-timeline':
      bodyNode = <ProgressTimelineSlideView slide={slide} />
      break
    case 'risk-matrix':
      bodyNode = <RiskMatrixSlideView slide={slide} />
      break
    case 'next-week-plan':
      bodyNode = <NextWeekPlanSlideView slide={slide} />
      break
    case 'summary-split':
      bodyNode = <SummarySplitSlideView slide={slide} />
      break
  }

  const provenanceLabel = deck ? PROVENANCE_MODE_META[deck.provenance.mode].shortLabel : 'FyraDeck'

  return (
    <div
      ref={wrapperRef}
      className={`fd-slide-scaler${interactive ? ' is-interactive' : ''}${className ? ` ${className}` : ''}`}
    >
      <div
        className="fd-slide-stage"
        data-deck-theme={theme}
        style={{ transform: `scale(${scale})` }}
      >
        {slide.type === 'cover' ? <CoverMeshSvg /> : null}

        {slide.type !== 'cover' ? (
          <header className="fd-sc-header">
            <div>
              <h2 className="fd-sc-title">{slide.title}</h2>
              {slide.subtitle ? <p className="fd-sc-sub">{slide.subtitle}</p> : null}
            </div>
            {deck?.period ? <span className="fd-sc-period">{deck.period}</span> : null}
          </header>
        ) : null}

        <div className="fd-sc-body">{bodyNode}</div>

        <footer className="fd-sc-footer">
          <span>
            {deck?.workspaceName ?? 'FyraX 工程协同'} · {provenanceLabel}
          </span>
          <span style={{ fontVariantNumeric: 'tabular-nums' }}>
            {slideIndex + 1} / {totalSlides}
          </span>
        </footer>
      </div>
    </div>
  )
}
