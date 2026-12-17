import React from 'react'
import {
  HEALTH_STATUS_META,
  SLIDE_KIND_META,
  deriveHealthStatus,
  type DeckDocument,
  type DeckSlide,
  type EscalationUrgency,
  type HealthStatus,
  type KpiTone,
  type KpiTrend,
  type MilestoneStatus,
  type PlanPriority,
  type RiskSeverity,
  type RiskStatus,
} from '@bimcc/fyra-deck-core'

export interface SlideEditorDrawerProps {
  deck: DeckDocument
  slide: DeckSlide
  onChangeDeck: (nextDeck: DeckDocument) => void
  onChangeSlide: (nextSlide: DeckSlide) => void
  onClose?: () => void
}

function makeItemId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
}

function StringListEditor({
  label,
  items,
  placeholder,
  onChange,
}: {
  label: string
  items: string[]
  placeholder: string
  onChange: (next: string[]) => void
}) {
  return (
    <div className="fd-editor-section">
      <div className="fd-editor-section-head">
        <span>{label}</span>
        <button
          type="button"
          className="fd-mini-btn"
          onClick={() => onChange([...items, placeholder])}
        >
          + 添加一条
        </button>
      </div>
      {items.map((text, idx) => (
        <div key={idx} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <input
            type="text"
            value={text}
            onChange={e => {
              const next = [...items]
              next[idx] = e.target.value
              onChange(next)
            }}
            style={{
              flex: 1,
              padding: '6px 9px',
              borderRadius: 7,
              border: '1px solid var(--fd-border)',
              background: 'var(--fd-bg)',
              color: 'var(--fd-text)',
              font: 'inherit',
              fontSize: 12.5,
            }}
          />
          <button
            type="button"
            className="fd-mini-btn is-danger"
            title="删除"
            onClick={() => onChange(items.filter((_, i) => i !== idx))}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

/**
 * Collapsible right-hand inspector allowing instant editing of the active slide
 * and document-level metadata with live 16:9 stage updates.
 */
export function SlideEditorDrawer({
  deck,
  slide,
  onChangeDeck,
  onChangeSlide,
  onClose,
}: SlideEditorDrawerProps) {
  const [tab, setTab] = React.useState<'slide' | 'deck'>('slide')

  const updateDeck = (patch: Partial<DeckDocument>) => {
    onChangeDeck({
      ...deck,
      ...patch,
      updatedAt: new Date().toISOString(),
    })
  }

  const renderSlideSpecific = () => {
    switch (slide.type) {
      case 'cover':
        return (
          <>
            <div className="fd-field">
              <label>周期徽标</label>
              <input
                type="text"
                value={slide.periodBadge}
                onChange={e => onChangeSlide({ ...slide, periodBadge: e.target.value })}
              />
            </div>
            <div className="fd-field-row">
              <div className="fd-field">
                <label>汇报单元 / 部门</label>
                <input
                  type="text"
                  value={slide.department}
                  onChange={e => onChangeSlide({ ...slide, department: e.target.value })}
                />
              </div>
              <div className="fd-field">
                <label>汇报人</label>
                <input
                  type="text"
                  value={slide.presenter}
                  onChange={e => onChangeSlide({ ...slide, presenter: e.target.value })}
                />
              </div>
            </div>
            <div className="fd-field-row">
              <div className="fd-field">
                <label>健康定调级别</label>
                <select
                  value={slide.verdictLevel}
                  onChange={e => {
                    const level = e.target.value as HealthStatus
                    onChangeSlide({
                      ...slide,
                      verdictLevel: level,
                      verdictLabel: HEALTH_STATUS_META[level].label,
                    })
                  }}
                >
                  <option value="healthy">健康 (healthy)</option>
                  <option value="attention">关注 (attention)</option>
                  <option value="critical">告警 (critical)</option>
                </select>
              </div>
              <div className="fd-field">
                <label>定调文案</label>
                <input
                  type="text"
                  value={slide.verdictLabel}
                  onChange={e => onChangeSlide({ ...slide, verdictLabel: e.target.value })}
                />
              </div>
            </div>
            <StringListEditor
              label="核心亮点（封面卡片）"
              items={slide.highlights}
              placeholder="新增一条本期亮点"
              onChange={highlights => onChangeSlide({ ...slide, highlights })}
            />
            <div className="fd-field">
              <label>数据来源说明</label>
              <textarea
                rows={2}
                value={slide.dataSourceNote}
                onChange={e => onChangeSlide({ ...slide, dataSourceNote: e.target.value })}
              />
            </div>
          </>
        )

      case 'kpi-grid':
        return (
          <>
            <div className="fd-field">
              <label>
                <span>健康度评分</span>
                <strong>{slide.score} / 100</strong>
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={slide.score}
                onChange={e => {
                  const score = Number(e.target.value)
                  onChangeSlide({ ...slide, score })
                }}
              />
            </div>
            <div className="fd-field">
              <label>评分标签</label>
              <input
                type="text"
                value={slide.scoreLabel}
                onChange={e => onChangeSlide({ ...slide, scoreLabel: e.target.value })}
              />
            </div>
            <div className="fd-field">
              <label>执行摘要</label>
              <textarea
                rows={2}
                value={slide.summary}
                onChange={e => onChangeSlide({ ...slide, summary: e.target.value })}
              />
            </div>
            <div className="fd-editor-section">
              <div className="fd-editor-section-head">
                <span>KPI 指标卡 ({slide.metrics.length})</span>
                <button
                  type="button"
                  className="fd-mini-btn"
                  onClick={() =>
                    onChangeSlide({
                      ...slide,
                      metrics: [
                        ...slide.metrics,
                        {
                          id: makeItemId('kpi'),
                          label: '新增指标',
                          value: '90',
                          unit: '%',
                          target: '目标 ≥ 85%',
                          delta: '持平',
                          trend: 'flat',
                          tone: 'primary',
                        },
                      ],
                    })
                  }
                >
                  + 添加指标
                </button>
              </div>
              {slide.metrics.map((m, idx) => (
                <div key={m.id} className="fd-editor-card">
                  <div className="fd-editor-card-top">
                    <span>指标 #{idx + 1}</span>
                    <button
                      type="button"
                      className="fd-mini-btn is-danger"
                      onClick={() =>
                        onChangeSlide({
                          ...slide,
                          metrics: slide.metrics.filter(item => item.id !== m.id),
                        })
                      }
                    >
                      删除
                    </button>
                  </div>
                  <div className="fd-field">
                    <label>名称</label>
                    <input
                      type="text"
                      value={m.label}
                      onChange={e => {
                        const next = [...slide.metrics]
                        next[idx] = { ...m, label: e.target.value }
                        onChangeSlide({ ...slide, metrics: next })
                      }}
                    />
                  </div>
                  <div className="fd-field-row">
                    <div className="fd-field">
                      <label>数值</label>
                      <input
                        type="text"
                        value={m.value}
                        onChange={e => {
                          const next = [...slide.metrics]
                          next[idx] = { ...m, value: e.target.value }
                          onChangeSlide({ ...slide, metrics: next })
                        }}
                      />
                    </div>
                    <div className="fd-field">
                      <label>单位</label>
                      <input
                        type="text"
                        value={m.unit ?? ''}
                        onChange={e => {
                          const next = [...slide.metrics]
                          next[idx] = { ...m, unit: e.target.value }
                          onChangeSlide({ ...slide, metrics: next })
                        }}
                      />
                    </div>
                  </div>
                  <div className="fd-field-row">
                    <div className="fd-field">
                      <label>目标基准</label>
                      <input
                        type="text"
                        value={m.target ?? ''}
                        onChange={e => {
                          const next = [...slide.metrics]
                          next[idx] = { ...m, target: e.target.value }
                          onChangeSlide({ ...slide, metrics: next })
                        }}
                      />
                    </div>
                    <div className="fd-field">
                      <label>变化说明</label>
                      <input
                        type="text"
                        value={m.delta ?? ''}
                        onChange={e => {
                          const next = [...slide.metrics]
                          next[idx] = { ...m, delta: e.target.value }
                          onChangeSlide({ ...slide, metrics: next })
                        }}
                      />
                    </div>
                  </div>
                  <div className="fd-field-row">
                    <div className="fd-field">
                      <label>趋势</label>
                      <select
                        value={m.trend}
                        onChange={e => {
                          const next = [...slide.metrics]
                          next[idx] = { ...m, trend: e.target.value as KpiTrend }
                          onChangeSlide({ ...slide, metrics: next })
                        }}
                      >
                        <option value="up">↑ 上升</option>
                        <option value="flat">→ 持平</option>
                        <option value="down">↓ 下降</option>
                      </select>
                    </div>
                    <div className="fd-field">
                      <label>语义色调</label>
                      <select
                        value={m.tone}
                        onChange={e => {
                          const next = [...slide.metrics]
                          next[idx] = { ...m, tone: e.target.value as KpiTone }
                          onChangeSlide({ ...slide, metrics: next })
                        }}
                      >
                        <option value="primary">主色</option>
                        <option value="success">健康绿</option>
                        <option value="warning">预警橙</option>
                        <option value="danger">告警红</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )

      case 'progress-timeline':
        return (
          <>
            <div className="fd-field">
              <label>
                <span>总体形象进度</span>
                <strong>{slide.overallPercent}%</strong>
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={slide.overallPercent}
                onChange={e =>
                  onChangeSlide({ ...slide, overallPercent: Number(e.target.value) })
                }
              />
            </div>

            <div className="fd-editor-section">
              <div className="fd-editor-section-head">
                <span>关键里程碑 ({slide.milestones.length})</span>
                <button
                  type="button"
                  className="fd-mini-btn"
                  onClick={() =>
                    onChangeSlide({
                      ...slide,
                      milestones: [
                        ...slide.milestones,
                        {
                          id: makeItemId('ms'),
                          name: '新里程碑节点',
                          owner: '工程部',
                          plannedPercent: 70,
                          actualPercent: 70,
                          dueDate: '本月末',
                          status: 'on-track',
                        },
                      ],
                    })
                  }
                >
                  + 添加节点
                </button>
              </div>
              {slide.milestones.map((ms, idx) => (
                <div key={ms.id} className="fd-editor-card">
                  <div className="fd-editor-card-top">
                    <span>节点 #{idx + 1}</span>
                    <button
                      type="button"
                      className="fd-mini-btn is-danger"
                      onClick={() =>
                        onChangeSlide({
                          ...slide,
                          milestones: slide.milestones.filter(item => item.id !== ms.id),
                        })
                      }
                    >
                      删除
                    </button>
                  </div>
                  <div className="fd-field">
                    <label>节点名称</label>
                    <input
                      type="text"
                      value={ms.name}
                      onChange={e => {
                        const next = [...slide.milestones]
                        next[idx] = { ...ms, name: e.target.value }
                        onChangeSlide({ ...slide, milestones: next })
                      }}
                    />
                  </div>
                  <div className="fd-field-row">
                    <div className="fd-field">
                      <label>责任人</label>
                      <input
                        type="text"
                        value={ms.owner}
                        onChange={e => {
                          const next = [...slide.milestones]
                          next[idx] = { ...ms, owner: e.target.value }
                          onChangeSlide({ ...slide, milestones: next })
                        }}
                      />
                    </div>
                    <div className="fd-field">
                      <label>截止日期</label>
                      <input
                        type="text"
                        value={ms.dueDate}
                        onChange={e => {
                          const next = [...slide.milestones]
                          next[idx] = { ...ms, dueDate: e.target.value }
                          onChangeSlide({ ...slide, milestones: next })
                        }}
                      />
                    </div>
                  </div>
                  <div className="fd-field-row">
                    <div className="fd-field">
                      <label>计划 %</label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={ms.plannedPercent}
                        onChange={e => {
                          const next = [...slide.milestones]
                          next[idx] = {
                            ...ms,
                            plannedPercent: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                          }
                          onChangeSlide({ ...slide, milestones: next })
                        }}
                      />
                    </div>
                    <div className="fd-field">
                      <label>实际 %</label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={ms.actualPercent}
                        onChange={e => {
                          const next = [...slide.milestones]
                          next[idx] = {
                            ...ms,
                            actualPercent: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                          }
                          onChangeSlide({ ...slide, milestones: next })
                        }}
                      />
                    </div>
                  </div>
                  <div className="fd-field-row">
                    <div className="fd-field">
                      <label>状态</label>
                      <select
                        value={ms.status}
                        onChange={e => {
                          const next = [...slide.milestones]
                          next[idx] = { ...ms, status: e.target.value as MilestoneStatus }
                          onChangeSlide({ ...slide, milestones: next })
                        }}
                      >
                        <option value="done">已完成</option>
                        <option value="on-track">按计划</option>
                        <option value="at-risk">有风险</option>
                        <option value="delayed">已滞后</option>
                      </select>
                    </div>
                    <div className="fd-field">
                      <label>说明</label>
                      <input
                        type="text"
                        value={ms.note ?? ''}
                        onChange={e => {
                          const next = [...slide.milestones]
                          next[idx] = { ...ms, note: e.target.value }
                          onChangeSlide({ ...slide, milestones: next })
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <StringListEditor
              label="本期完成亮点"
              items={slide.completedHighlights}
              placeholder="新增已完成成果"
              onChange={completedHighlights =>
                onChangeSlide({ ...slide, completedHighlights })
              }
            />
          </>
        )

      case 'risk-matrix':
        return (
          <div className="fd-editor-section" style={{ borderTop: 'none', paddingTop: 0 }}>
            <div className="fd-editor-section-head">
              <span>风险台账 ({slide.items.length})</span>
              <button
                type="button"
                className="fd-mini-btn"
                onClick={() =>
                  onChangeSlide({
                    ...slide,
                    items: [
                      ...slide.items,
                      {
                        id: makeItemId('risk'),
                        severity: 'P1',
                        domain: '进度',
                        title: '新识别风险事项',
                        impact: '请补充影响范围',
                        mitigation: '请补充处置措施',
                        owner: '待指派',
                        dueDate: '下周五',
                        status: 'open',
                      },
                    ],
                  })
                }
              >
                + 新增风险
              </button>
            </div>
            {slide.items.map((item, idx) => (
              <div key={item.id} className="fd-editor-card">
                <div className="fd-editor-card-top">
                  <span>
                    {item.severity} · {item.domain}
                  </span>
                  <button
                    type="button"
                    className="fd-mini-btn is-danger"
                    onClick={() =>
                      onChangeSlide({
                        ...slide,
                        items: slide.items.filter(r => r.id !== item.id),
                      })
                    }
                  >
                    删除
                  </button>
                </div>
                <div className="fd-field-row">
                  <div className="fd-field">
                    <label>等级</label>
                    <select
                      value={item.severity}
                      onChange={e => {
                        const next = [...slide.items]
                        next[idx] = { ...item, severity: e.target.value as RiskSeverity }
                        onChangeSlide({ ...slide, items: next })
                      }}
                    >
                      <option value="P0">P0 阻断</option>
                      <option value="P1">P1 关注</option>
                      <option value="P2">P2 常规</option>
                    </select>
                  </div>
                  <div className="fd-field">
                    <label>专业领域</label>
                    <input
                      type="text"
                      value={item.domain}
                      onChange={e => {
                        const next = [...slide.items]
                        next[idx] = { ...item, domain: e.target.value }
                        onChangeSlide({ ...slide, items: next })
                      }}
                    />
                  </div>
                </div>
                <div className="fd-field">
                  <label>风险标题</label>
                  <input
                    type="text"
                    value={item.title}
                    onChange={e => {
                      const next = [...slide.items]
                      next[idx] = { ...item, title: e.target.value }
                      onChangeSlide({ ...slide, items: next })
                    }}
                  />
                </div>
                <div className="fd-field">
                  <label>影响说明</label>
                  <input
                    type="text"
                    value={item.impact}
                    onChange={e => {
                      const next = [...slide.items]
                      next[idx] = { ...item, impact: e.target.value }
                      onChangeSlide({ ...slide, items: next })
                    }}
                  />
                </div>
                <div className="fd-field">
                  <label>缓解措施</label>
                  <input
                    type="text"
                    value={item.mitigation}
                    onChange={e => {
                      const next = [...slide.items]
                      next[idx] = { ...item, mitigation: e.target.value }
                      onChangeSlide({ ...slide, items: next })
                    }}
                  />
                </div>
                <div className="fd-field-row">
                  <div className="fd-field">
                    <label>责任人</label>
                    <input
                      type="text"
                      value={item.owner}
                      onChange={e => {
                        const next = [...slide.items]
                        next[idx] = { ...item, owner: e.target.value }
                        onChangeSlide({ ...slide, items: next })
                      }}
                    />
                  </div>
                  <div className="fd-field">
                    <label>截止日期</label>
                    <input
                      type="text"
                      value={item.dueDate}
                      onChange={e => {
                        const next = [...slide.items]
                        next[idx] = { ...item, dueDate: e.target.value }
                        onChangeSlide({ ...slide, items: next })
                      }}
                    />
                  </div>
                </div>
                <div className="fd-field">
                  <label>处置状态</label>
                  <select
                    value={item.status}
                    onChange={e => {
                      const next = [...slide.items]
                      next[idx] = { ...item, status: e.target.value as RiskStatus }
                      onChangeSlide({ ...slide, items: next })
                    }}
                  >
                    <option value="open">待处置</option>
                    <option value="mitigating">缓解中</option>
                    <option value="closed">已闭环</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )

      case 'next-week-plan':
        return (
          <>
            <div className="fd-editor-section" style={{ borderTop: 'none', paddingTop: 0 }}>
              <div className="fd-editor-section-head">
                <span>下周重点任务 ({slide.priorities.length})</span>
                <button
                  type="button"
                  className="fd-mini-btn"
                  onClick={() =>
                    onChangeSlide({
                      ...slide,
                      priorities: [
                        ...slide.priorities,
                        {
                          id: makeItemId('prio'),
                          priority: 'medium',
                          title: '新重点事项',
                          owner: '责任人',
                          targetDate: '下周五',
                          deliverable: '阶段交付成果',
                        },
                      ],
                    })
                  }
                >
                  + 添加任务
                </button>
              </div>
              {slide.priorities.map((p, idx) => (
                <div key={p.id} className="fd-editor-card">
                  <div className="fd-editor-card-top">
                    <span>任务 #{idx + 1}</span>
                    <button
                      type="button"
                      className="fd-mini-btn is-danger"
                      onClick={() =>
                        onChangeSlide({
                          ...slide,
                          priorities: slide.priorities.filter(item => item.id !== p.id),
                        })
                      }
                    >
                      删除
                    </button>
                  </div>
                  <div className="fd-field">
                    <label>事项标题</label>
                    <input
                      type="text"
                      value={p.title}
                      onChange={e => {
                        const next = [...slide.priorities]
                        next[idx] = { ...p, title: e.target.value }
                        onChangeSlide({ ...slide, priorities: next })
                      }}
                    />
                  </div>
                  <div className="fd-field-row">
                    <div className="fd-field">
                      <label>优先级</label>
                      <select
                        value={p.priority}
                        onChange={e => {
                          const next = [...slide.priorities]
                          next[idx] = { ...p, priority: e.target.value as PlanPriority }
                          onChangeSlide({ ...slide, priorities: next })
                        }}
                      >
                        <option value="high">高优</option>
                        <option value="medium">中优</option>
                        <option value="low">常规</option>
                      </select>
                    </div>
                    <div className="fd-field">
                      <label>目标日期</label>
                      <input
                        type="text"
                        value={p.targetDate}
                        onChange={e => {
                          const next = [...slide.priorities]
                          next[idx] = { ...p, targetDate: e.target.value }
                          onChangeSlide({ ...slide, priorities: next })
                        }}
                      />
                    </div>
                  </div>
                  <div className="fd-field-row">
                    <div className="fd-field">
                      <label>责任人</label>
                      <input
                        type="text"
                        value={p.owner}
                        onChange={e => {
                          const next = [...slide.priorities]
                          next[idx] = { ...p, owner: e.target.value }
                          onChangeSlide({ ...slide, priorities: next })
                        }}
                      />
                    </div>
                    <div className="fd-field">
                      <label>交付物</label>
                      <input
                        type="text"
                        value={p.deliverable}
                        onChange={e => {
                          const next = [...slide.priorities]
                          next[idx] = { ...p, deliverable: e.target.value }
                          onChangeSlide({ ...slide, priorities: next })
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="fd-editor-section">
              <div className="fd-editor-section-head">
                <span>需决策 / 协调事项 ({slide.escalations.length})</span>
                <button
                  type="button"
                  className="fd-mini-btn"
                  onClick={() =>
                    onChangeSlide({
                      ...slide,
                      escalations: [
                        ...slide.escalations,
                        {
                          id: makeItemId('esc'),
                          title: '新协调事项',
                          needFrom: '相关协作部门',
                          urgency: 'normal',
                          context: '请补充背景与期望拍板时间',
                        },
                      ],
                    })
                  }
                >
                  + 添加协调
                </button>
              </div>
              {slide.escalations.map((esc, idx) => (
                <div key={esc.id} className="fd-editor-card">
                  <div className="fd-editor-card-top">
                    <span>协调 #{idx + 1}</span>
                    <button
                      type="button"
                      className="fd-mini-btn is-danger"
                      onClick={() =>
                        onChangeSlide({
                          ...slide,
                          escalations: slide.escalations.filter(item => item.id !== esc.id),
                        })
                      }
                    >
                      删除
                    </button>
                  </div>
                  <div className="fd-field">
                    <label>协调标题</label>
                    <input
                      type="text"
                      value={esc.title}
                      onChange={e => {
                        const next = [...slide.escalations]
                        next[idx] = { ...esc, title: e.target.value }
                        onChangeSlide({ ...slide, escalations: next })
                      }}
                    />
                  </div>
                  <div className="fd-field-row">
                    <div className="fd-field">
                      <label>需配合方</label>
                      <input
                        type="text"
                        value={esc.needFrom}
                        onChange={e => {
                          const next = [...slide.escalations]
                          next[idx] = { ...esc, needFrom: e.target.value }
                          onChangeSlide({ ...slide, escalations: next })
                        }}
                      />
                    </div>
                    <div className="fd-field">
                      <label>紧急度</label>
                      <select
                        value={esc.urgency}
                        onChange={e => {
                          const next = [...slide.escalations]
                          next[idx] = { ...esc, urgency: e.target.value as EscalationUrgency }
                          onChangeSlide({ ...slide, escalations: next })
                        }}
                      >
                        <option value="urgent">紧急协调</option>
                        <option value="normal">常规协调</option>
                      </select>
                    </div>
                  </div>
                  <div className="fd-field">
                    <label>背景说明</label>
                    <textarea
                      rows={2}
                      value={esc.context}
                      onChange={e => {
                        const next = [...slide.escalations]
                        next[idx] = { ...esc, context: e.target.value }
                        onChangeSlide({ ...slide, escalations: next })
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </>
        )

      case 'summary-split':
        return (
          <>
            <div className="fd-field">
              <label>左栏标题</label>
              <input
                type="text"
                value={slide.leftTitle}
                onChange={e => onChangeSlide({ ...slide, leftTitle: e.target.value })}
              />
            </div>
            <StringListEditor
              label="左栏要点"
              items={slide.leftPoints}
              placeholder="新增左栏要点"
              onChange={leftPoints => onChangeSlide({ ...slide, leftPoints })}
            />
            <div className="fd-field">
              <label>右栏标题</label>
              <input
                type="text"
                value={slide.rightTitle}
                onChange={e => onChangeSlide({ ...slide, rightTitle: e.target.value })}
              />
            </div>
            <StringListEditor
              label="右栏要点"
              items={slide.rightPoints}
              placeholder="新增右栏要点"
              onChange={rightPoints => onChangeSlide({ ...slide, rightPoints })}
            />
            <div className="fd-field">
              <label>AI 哨兵洞察（可选）</label>
              <textarea
                rows={2}
                value={slide.aiObservation ?? ''}
                onChange={e => onChangeSlide({ ...slide, aiObservation: e.target.value })}
              />
            </div>
            <div className="fd-field">
              <label>底部提示横幅（可选）</label>
              <input
                type="text"
                value={slide.callout ?? ''}
                onChange={e => onChangeSlide({ ...slide, callout: e.target.value })}
              />
            </div>
          </>
        )
    }
  }

  return (
    <aside className="fd-editor" aria-label="幻灯片属性编辑器">
      <div className="fd-editor-head">
        <div className="fd-editor-tabs">
          <button
            type="button"
            className={tab === 'slide' ? 'is-active' : ''}
            onClick={() => setTab('slide')}
          >
            当前页 ({SLIDE_KIND_META[slide.type].shortLabel})
          </button>
          <button
            type="button"
            className={tab === 'deck' ? 'is-active' : ''}
            onClick={() => setTab('deck')}
          >
            全局属性
          </button>
        </div>
        {onClose ? (
          <button type="button" className="fd-mini-btn" onClick={onClose} title="收起编辑面板">
            收起
          </button>
        ) : null}
      </div>

      <div className="fd-editor-body">
        {tab === 'slide' ? (
          <>
            <div className="fd-field">
              <label>页面标题</label>
              <input
                type="text"
                value={slide.title}
                onChange={e => onChangeSlide({ ...slide, title: e.target.value })}
              />
            </div>
            <div className="fd-field">
              <label>副标题</label>
              <input
                type="text"
                value={slide.subtitle ?? ''}
                onChange={e => onChangeSlide({ ...slide, subtitle: e.target.value })}
              />
            </div>
            {renderSlideSpecific()}
            <div className="fd-editor-section">
              <div className="fd-field">
                <label>演讲者备注（放映时可按 N 查看）</label>
                <textarea
                  rows={3}
                  value={slide.notes ?? ''}
                  onChange={e => onChangeSlide({ ...slide, notes: e.target.value })}
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="fd-field">
              <label>汇报总标题</label>
              <input
                type="text"
                value={deck.title}
                onChange={e => updateDeck({ title: e.target.value })}
              />
            </div>
            <div className="fd-field">
              <label>汇报周期</label>
              <input
                type="text"
                value={deck.period}
                onChange={e => updateDeck({ period: e.target.value })}
              />
            </div>
            <div className="fd-field">
              <label>工作空间名称</label>
              <input
                type="text"
                value={deck.workspaceName}
                onChange={e => updateDeck({ workspaceName: e.target.value })}
              />
            </div>
            <div className="fd-field">
              <label>汇报人</label>
              <input
                type="text"
                value={deck.author}
                onChange={e => updateDeck({ author: e.target.value })}
              />
            </div>
            <div className="fd-field">
              <label>
                <span>全局健康度评分</span>
                <strong>{deck.healthScore} / 100</strong>
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={deck.healthScore}
                onChange={e => {
                  const score = Number(e.target.value)
                  updateDeck({
                    healthScore: score,
                    healthStatus: deriveHealthStatus(score),
                  })
                }}
              />
            </div>
            <div className="fd-field">
              <label>数据来源说明</label>
              <textarea
                rows={3}
                value={deck.provenance.note}
                onChange={e =>
                  updateDeck({
                    provenance: { ...deck.provenance, note: e.target.value },
                  })
                }
              />
            </div>
          </>
        )}
      </div>
    </aside>
  )
}
