/**
 * Workbench-to-Deck builders & AI polish prompt generator for `fyra.deck.v1`.
 *
 * Integrity rule: NEVER fabricate false live telemetry. Compute exact figures
 * whenever real workbench arrays/metrics are supplied; otherwise mark
 * `provenance.mode = 'template-draft'` and label baseline templates honestly.
 */

import {
  DECK_SCHEMA_VERSION,
  HEALTH_STATUS_META,
  deriveHealthStatus,
  type CoverSlide,
  type DeckDocument,
  type DeckProvenance,
  type DeckTheme,
  type KpiGridSlide,
  type KpiMetricItem,
  type MilestoneStatus,
  type NextWeekEscalationItem,
  type NextWeekPlanSlide,
  type NextWeekPriorityItem,
  type ProgressMilestoneItem,
  type ProgressTimelineSlide,
  type RiskMatrixItem,
  type RiskMatrixSlide,
  type RiskSeverity,
  type SummarySplitSlide,
} from './schema.ts'

export interface WorkbenchTodoItem {
  id: string
  title: string
  status?: 'pending' | 'in_progress' | 'done' | 'blocked' | 'overdue' | (string & {})
  priority?: 'P0' | 'P1' | 'P2' | 'high' | 'medium' | 'low' | (string & {})
  owner?: string
  dueDate?: string
  domain?: string
  category?: string
  plannedPercent?: number
  actualPercent?: number
  deliverable?: string
  note?: string
}

export interface WorkbenchNotificationItem {
  id: string
  title: string
  body?: string
  level?: 'critical' | 'warning' | 'info' | 'P0' | 'P1' | 'P2' | (string & {})
  domain?: string
  owner?: string
  dueDate?: string
  createdAt?: string
  read?: boolean
}

export interface WorkbenchRecentItem {
  id: string
  title: string
  kind?: string
  updatedAt?: string
  owner?: string
  appName?: string
  summary?: string
}

export interface WorkbenchAppItem {
  id: string
  name: string
  status?: 'active' | 'available' | 'degraded' | 'offline' | (string & {})
  category?: string
}

export interface WorkbenchProjectMetrics {
  overallProgressPercent?: number
  plannedProgressPercent?: number
  safetyIncidents?: number
  qualityPassRate?: number
  costVariancePercent?: number
  activeMilestones?: number
  completedMilestones?: number
}

export interface WorkbenchSummaryInput {
  id?: string
  pluginId?: string
  workspaceName?: string
  department?: string
  userName?: string
  period?: string
  syncedAt?: string
  todos?: readonly WorkbenchTodoItem[]
  notifications?: readonly WorkbenchNotificationItem[]
  recentItems?: readonly WorkbenchRecentItem[]
  apps?: readonly WorkbenchAppItem[]
  projectMetrics?: WorkbenchProjectMetrics
  theme?: DeckTheme
  title?: string
  subtitle?: string
}

function formatCurrentWeekPeriod(date = new Date()): string {
  const utc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  const dayNum = utc.getUTCDay() || 7
  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1))
  const weekNo = Math.ceil(((utc.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7)
  return `${utc.getUTCFullYear()} 年第 ${String(weekNo).padStart(2, '0')} 周`
}

function formatTodayPeriod(date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d} 晨会`
}

function clampPct(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.max(0, Math.min(100, Math.round(value)))
}

function isDoneStatus(status?: string): boolean {
  const s = (status ?? '').toLowerCase()
  return s === 'done' || s === 'completed' || s === 'closed' || s === 'resolved'
}

function isBlockedOrOverdue(status?: string): boolean {
  const s = (status ?? '').toLowerCase()
  return s === 'blocked' || s === 'overdue' || s === 'delayed' || s === 'at-risk'
}

function classifyNotificationSeverity(level?: string): RiskSeverity | null {
  const l = (level ?? '').toLowerCase()
  if (l === 'p0' || l === 'critical' || l === 'error' || l === 'urgent') return 'P0'
  if (l === 'p1' || l === 'warning' || l === 'warn' || l === 'high') return 'P1'
  if (l === 'p2' || l === 'medium' || l === 'notice') return 'P2'
  return null
}

function classifyTodoPriority(priority?: string): 'high' | 'medium' | 'low' {
  const p = (priority ?? '').toLowerCase()
  if (p === 'p0' || p === 'high' || p === 'urgent') return 'high'
  if (p === 'p2' || p === 'low') return 'low'
  return 'medium'
}

function inferDomain(text: string, fallback?: string): string {
  if (fallback && fallback.trim().length > 0) return fallback.trim()
  if (/安全|隐患|防护|脚手架|消防|动火|高空/.test(text)) return '安全'
  if (/质量|验收|检测|混凝土|钢筋|试块|整改|BIM|碰撞/.test(text)) return '质量'
  if (/进度|延期|滞后|节点|工期|里程碑|封顶|交付/.test(text)) return '进度'
  if (/造价|成本|计量|产值|签证|预算|结算|合同/.test(text)) return '造价'
  return '协同'
}

function hasRealWorkbenchData(input: WorkbenchSummaryInput): boolean {
  const todosCount = input.todos?.length ?? 0
  const notifCount = input.notifications?.length ?? 0
  const recentCount = input.recentItems?.length ?? 0
  const appsCount = input.apps?.length ?? 0
  const pm = input.projectMetrics
  const hasMetrics =
    pm !== undefined &&
    (pm.overallProgressPercent !== undefined ||
      pm.plannedProgressPercent !== undefined ||
      pm.safetyIncidents !== undefined ||
      pm.qualityPassRate !== undefined ||
      pm.costVariancePercent !== undefined ||
      pm.activeMilestones !== undefined ||
      pm.completedMilestones !== undefined)
  return todosCount > 0 || notifCount > 0 || recentCount > 0 || appsCount > 0 || hasMetrics
}

function resolveProvenance(input: WorkbenchSummaryInput, synced: boolean): DeckProvenance {
  if (!synced) {
    return {
      mode: 'template-draft',
      note: '当前为可编辑工程模板草稿（尚未同步工作台实绩）；点击“同步工作台”或在右侧编辑器中替换为项目真实数据。',
    }
  }
  const counts: string[] = []
  if ((input.todos?.length ?? 0) > 0) counts.push(`${input.todos!.length} 项待办`)
  if ((input.notifications?.length ?? 0) > 0) counts.push(`${input.notifications!.length} 条预警/通知`)
  if ((input.recentItems?.length ?? 0) > 0) counts.push(`${input.recentItems!.length} 条近期动态`)
  if ((input.apps?.length ?? 0) > 0) counts.push(`${input.apps!.length} 个工作台应用`)
  if (input.projectMetrics) counts.push('项目度量指标')

  if (input.syncedAt) {
    return {
      mode: 'synced-workbench',
      syncedAt: input.syncedAt,
      note: `基于工作台实时汇总（${counts.join('、')}），同步时间 ${input.syncedAt}；未同步维度可在编辑器中补充。`,
    }
  }
  return {
    mode: 'workspace-local',
    note: `基于本地工作区数据生成（${counts.join('、')}）；未接入维度保持标注，可随时手动微调。`,
  }
}

interface ComputedSignals {
  totalTodos: number
  doneTodos: number
  openTodos: WorkbenchTodoItem[]
  blockedTodos: WorkbenchTodoItem[]
  completionRate: number
  riskItems: RiskMatrixItem[]
  p0Count: number
  p1Count: number
  activeApps: number
  totalApps: number
  degradedApps: WorkbenchAppItem[]
  overallProgress: number
  healthScore: number
}

function computeWorkbenchSignals(input: WorkbenchSummaryInput): ComputedSignals {
  const todos = [...(input.todos ?? [])]
  const notifications = [...(input.notifications ?? [])]
  const apps = [...(input.apps ?? [])]
  const pm = input.projectMetrics

  const totalTodos = todos.length
  const doneTodos = todos.filter(t => isDoneStatus(t.status)).length
  const openTodos = todos.filter(t => !isDoneStatus(t.status))
  const blockedTodos = openTodos.filter(t => isBlockedOrOverdue(t.status))
  const completionRate = totalTodos > 0 ? clampPct((doneTodos / totalTodos) * 100) : 0

  const riskItems: RiskMatrixItem[] = []
  for (const notif of notifications) {
    const severity = classifyNotificationSeverity(notif.level)
    if (!severity) continue
    riskItems.push({
      id: `risk-notif-${notif.id}`,
      severity,
      domain: inferDomain(`${notif.title} ${notif.body ?? ''}`, notif.domain),
      title: notif.title,
      impact: notif.body && notif.body.trim().length > 0 ? notif.body.trim() : '来自工作台告警通知，需责任人核实影响范围',
      mitigation: '请在右侧编辑器补充具体整改措施与核销凭证',
      owner: notif.owner?.trim() || '待指派责任人',
      dueDate: notif.dueDate?.trim() || '本周内核查',
      status: notif.read ? 'mitigating' : 'open',
    })
  }

  for (const todo of blockedTodos) {
    const prio = classifyTodoPriority(todo.priority)
    const severity: RiskSeverity = prio === 'high' ? 'P0' : prio === 'medium' ? 'P1' : 'P2'
    riskItems.push({
      id: `risk-todo-${todo.id}`,
      severity,
      domain: inferDomain(todo.title, todo.domain ?? todo.category),
      title: `${todo.title}（${todo.status === 'overdue' ? '已逾期' : '存在阻塞'}）`,
      impact: '直接影响关联节点按期闭环',
      mitigation: todo.note?.trim() || '已纳入周度重点跟踪清单，待责任人确认纠偏时间',
      owner: todo.owner?.trim() || '待指派',
      dueDate: todo.dueDate?.trim() || '尽快闭环',
      status: 'open',
    })
  }

  const severityOrder: Record<RiskSeverity, number> = { P0: 0, P1: 1, P2: 2 }
  riskItems.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity])

  const p0Count = riskItems.filter(r => r.severity === 'P0').length
  const p1Count = riskItems.filter(r => r.severity === 'P1').length

  const totalApps = apps.length
  const activeApps = apps.filter(a => {
    const st = (a.status ?? 'active').toLowerCase()
    return st === 'active' || st === 'available' || st === 'online'
  }).length
  const degradedApps = apps.filter(a => {
    const st = (a.status ?? '').toLowerCase()
    return st === 'degraded' || st === 'offline'
  })

  const overallProgress =
    pm?.overallProgressPercent !== undefined
      ? clampPct(pm.overallProgressPercent)
      : totalTodos > 0
        ? completionRate
        : 0

  // Transparent deterministic scoring: start from 92 baseline, adjust by real signals.
  let score = 92
  if (totalTodos > 0) {
    score = Math.round(55 + completionRate * 0.45)
  }
  if (pm?.overallProgressPercent !== undefined && pm?.plannedProgressPercent !== undefined) {
    const variance = pm.overallProgressPercent - pm.plannedProgressPercent
    if (variance < 0) score += Math.max(-20, Math.round(variance * 0.8))
  }
  if (pm?.safetyIncidents !== undefined && pm.safetyIncidents > 0) {
    score -= pm.safetyIncidents * 15
  }
  if (pm?.qualityPassRate !== undefined && pm.qualityPassRate < 95) {
    score -= Math.round((95 - pm.qualityPassRate) * 1.2)
  }
  score -= p0Count * 14
  score -= p1Count * 5
  score -= degradedApps.length * 4
  const healthScore = clampPct(score)

  return {
    totalTodos,
    doneTodos,
    openTodos,
    blockedTodos,
    completionRate,
    riskItems,
    p0Count,
    p1Count,
    activeApps,
    totalApps,
    degradedApps,
    overallProgress,
    healthScore,
  }
}

/**
 * Convert a FyraBase / workbench summary snapshot into a 6-slide `fyra.deck.v1`
 * Engineering Weekly Report deck.
 */
export function buildWeeklyReportFromWorkbench(input: WorkbenchSummaryInput = {}): DeckDocument {
  const nowIso = new Date().toISOString()
  const synced = hasRealWorkbenchData(input)
  const workspaceName = input.workspaceName?.trim() || '工程项目协同工作空间'
  const department = input.department?.trim() || workspaceName
  const author = input.userName?.trim() || '项目负责人'
  const period = input.period?.trim() || formatCurrentWeekPeriod()
  const theme: DeckTheme = input.theme ?? 'executive-slate'
  const pluginId = input.pluginId?.trim() || '@bimcc/plugin-weekly-report'
  const deckId = input.id?.trim() || `weekly-${Date.now().toString(36)}`
  const provenance = resolveProvenance(input, synced)

  if (!synced) {
    return buildWeeklyTemplateDraft({
      id: deckId,
      pluginId,
      workspaceName,
      department,
      author,
      period,
      theme,
      provenance,
      updatedAt: nowIso,
      title: input.title,
      subtitle: input.subtitle,
    })
  }

  const signals = computeWorkbenchSignals(input)
  const healthStatus = deriveHealthStatus(signals.healthScore)
  const verdictLabel = HEALTH_STATUS_META[healthStatus].label
  const pm = input.projectMetrics
  const recentItems = [...(input.recentItems ?? [])]
  const todos = [...(input.todos ?? [])]
  const apps = [...(input.apps ?? [])]

  const coverHighlights: string[] = []
  if (signals.totalTodos > 0) {
    coverHighlights.push(
      `任务执行：共跟踪 ${signals.totalTodos} 项工作台待办，已完成 ${signals.doneTodos} 项（闭环率 ${signals.completionRate}%）`,
    )
  }
  if (pm?.overallProgressPercent !== undefined) {
    const planText =
      pm.plannedProgressPercent !== undefined ? `（计划基准 ${clampPct(pm.plannedProgressPercent)}%）` : ''
    coverHighlights.push(`工程总体进度达到 ${clampPct(pm.overallProgressPercent)}%${planText}`)
  }
  if (signals.riskItems.length > 0) {
    coverHighlights.push(
      `风险态势：识别 ${signals.riskItems.length} 项待闭环风险（含 P0 ${signals.p0Count} 项、P1 ${signals.p1Count} 项）`,
    )
  } else {
    coverHighlights.push('风险态势：工作台当前暂无未闭环的高级预警或阻塞项')
  }
  if (recentItems.length > 0) {
    coverHighlights.push(`本期动态：沉淀 ${recentItems.length} 条工作台成果与更新记录`)
  } else if (signals.totalApps > 0) {
    coverHighlights.push(`协同生态：${signals.activeApps} / ${signals.totalApps} 个接入应用运行正常`)
  }

  const coverSlide: CoverSlide = {
    id: 'slide-1-cover',
    type: 'cover',
    title: input.title?.trim() || `${workspaceName} · 工程周度执行汇报`,
    subtitle: input.subtitle?.trim() || '基于工作台真实待办、预警态势与交付动态自动汇总',
    notes: `开场先汇报综合健康评分 ${signals.healthScore} 分（${verdictLabel}），再逐项说明关键节点与风险处置。`,
    periodBadge: period,
    department,
    presenter: author,
    verdictLabel,
    verdictLevel: healthStatus,
    highlights: coverHighlights.slice(0, 4),
    dataSourceNote: provenance.note,
  }

  const metrics: KpiMetricItem[] = []
  if (signals.totalTodos > 0) {
    metrics.push({
      id: 'kpi-todo-rate',
      label: '待办任务闭环率',
      value: String(signals.completionRate),
      unit: '%',
      target: `已完成 ${signals.doneTodos} / ${signals.totalTodos} 项`,
      delta: signals.blockedTodos.length > 0 ? `${signals.blockedTodos.length} 项逾期/阻塞` : '无逾期阻塞',
      trend: signals.completionRate >= 75 ? 'up' : signals.blockedTodos.length > 0 ? 'down' : 'flat',
      tone: signals.completionRate >= 80 ? 'success' : signals.completionRate >= 60 ? 'warning' : 'danger',
    })
  } else if (pm?.overallProgressPercent !== undefined) {
    const deltaVal =
      pm.plannedProgressPercent !== undefined
        ? clampPct(pm.overallProgressPercent) - clampPct(pm.plannedProgressPercent)
        : 0
    metrics.push({
      id: 'kpi-overall-progress',
      label: '项目总体形象进度',
      value: String(clampPct(pm.overallProgressPercent)),
      unit: '%',
      target:
        pm.plannedProgressPercent !== undefined
          ? `计划 ${clampPct(pm.plannedProgressPercent)}%`
          : '已接入项目进度指标',
      delta: deltaVal === 0 ? '符合计划' : `${deltaVal > 0 ? '+' : ''}${deltaVal}% 偏差`,
      trend: deltaVal > 0 ? 'up' : deltaVal < 0 ? 'down' : 'flat',
      tone: deltaVal >= 0 ? 'success' : deltaVal >= -5 ? 'warning' : 'danger',
    })
  }

  metrics.push({
    id: 'kpi-risk-count',
    label: '活跃风险与预警',
    value: String(signals.riskItems.length),
    unit: '项',
    target: '目标 0 项 P0 阻断',
    delta: `P0 ${signals.p0Count} · P1 ${signals.p1Count}`,
    trend: signals.p0Count > 0 ? 'down' : 'flat',
    tone: signals.p0Count > 0 ? 'danger' : signals.p1Count > 0 ? 'warning' : 'success',
  })

  if (pm?.qualityPassRate !== undefined) {
    metrics.push({
      id: 'kpi-quality-pass',
      label: '质量验收一次通过率',
      value: String(clampPct(pm.qualityPassRate)),
      unit: '%',
      target: '目标 ≥ 95%',
      delta: pm.safetyIncidents !== undefined ? `安全事故 ${pm.safetyIncidents} 起` : '来自项目度量',
      trend: pm.qualityPassRate >= 95 ? 'up' : 'down',
      tone: pm.qualityPassRate >= 95 ? 'success' : 'warning',
    })
  } else {
    metrics.push({
      id: 'kpi-recent-output',
      label: '本期工作台成果动态',
      value: String(recentItems.length),
      unit: '条',
      target: '含文档/模型/审批更新',
      delta: recentItems.length > 0 ? '实时汇总' : '暂无同步动态',
      trend: recentItems.length > 0 ? 'up' : 'flat',
      tone: 'primary',
    })
  }

  if (pm?.costVariancePercent !== undefined) {
    const cv = Number(pm.costVariancePercent.toFixed(1))
    metrics.push({
      id: 'kpi-cost-var',
      label: '成本偏差率',
      value: `${cv > 0 ? '+' : ''}${cv}`,
      unit: '%',
      target: '控制区间 ±3%',
      delta: Math.abs(cv) <= 3 ? '受控区间' : '超预算预警',
      trend: cv <= 0 ? 'up' : 'down',
      tone: Math.abs(cv) <= 3 ? 'success' : 'warning',
    })
  } else {
    metrics.push({
      id: 'kpi-apps-online',
      label: '协同应用在线率',
      value: signals.totalApps > 0 ? `${signals.activeApps}/${signals.totalApps}` : '未同步',
      unit: signals.totalApps > 0 ? '在线' : undefined,
      target: signals.degradedApps.length > 0 ? `${signals.degradedApps.length} 个应用异常` : '业务域运行状态',
      delta: signals.totalApps > 0 ? (signals.degradedApps.length === 0 ? '全部可用' : '需运维核查') : '可编辑补充',
      trend: signals.degradedApps.length > 0 ? 'down' : 'flat',
      tone: signals.degradedApps.length > 0 ? 'warning' : 'primary',
    })
  }

  const kpiSlide: KpiGridSlide = {
    id: 'slide-2-kpi',
    type: 'kpi-grid',
    title: '核心指标与项目健康度',
    subtitle: `${period} · 工作台实绩指标快照`,
    notes: '健康度分值根据待办闭环率、逾期阻塞项与高级告警自动测算，可在编辑面板按实际工程权重调整。',
    score: signals.healthScore,
    scoreLabel: '综合执行健康度',
    summary:
      signals.p0Count > 0
        ? `当前存在 ${signals.p0Count} 项 P0 级阻断预警，建议在汇报中优先锁定责任人与闭环时限。`
        : signals.totalTodos > 0
          ? `本期共跟踪 ${signals.totalTodos} 项任务，闭环率 ${signals.completionRate}%，整体执行节奏${healthStatus === 'healthy' ? '平稳可控' : '需持续盯紧'}。`
          : '已汇总当前接入工作台信号；如需展示安全、质量、造价专项指标，可在右侧编辑器直接补充。',
    metrics: metrics.slice(0, 4),
  }

  const milestones: ProgressMilestoneItem[] = todos.slice(0, 5).map(todo => {
    const done = isDoneStatus(todo.status)
    const blocked = isBlockedOrOverdue(todo.status)
    const inProgress = (todo.status ?? '').toLowerCase() === 'in_progress'
    const actualPercent =
      todo.actualPercent !== undefined
        ? clampPct(todo.actualPercent)
        : done
          ? 100
          : inProgress
            ? 60
            : blocked
              ? 35
              : 15
    const plannedPercent =
      todo.plannedPercent !== undefined ? clampPct(todo.plannedPercent) : done ? 100 : blocked ? 80 : 65
    const status: MilestoneStatus = done
      ? 'done'
      : todo.status === 'overdue' || todo.status === 'delayed'
        ? 'delayed'
        : blocked
          ? 'at-risk'
          : 'on-track'
    return {
      id: `ms-${todo.id}`,
      name: todo.title,
      owner: todo.owner?.trim() || '待指派',
      plannedPercent,
      actualPercent,
      dueDate: todo.dueDate?.trim() || (done ? '已闭环' : '本周内'),
      status,
      ...(todo.note ? { note: todo.note } : {}),
    }
  })

  if (milestones.length === 0 && recentItems.length > 0) {
    recentItems.slice(0, 4).forEach(item => {
      milestones.push({
        id: `ms-recent-${item.id}`,
        name: item.title,
        owner: item.owner?.trim() || item.appName || '项目协同组',
        plannedPercent: 100,
        actualPercent: 100,
        dueDate: item.updatedAt?.slice(0, 10) || '本期',
        status: 'done',
        note: item.summary ?? item.kind ?? '近期成果更新',
      })
    })
  }

  const completedHighlights = [
    ...todos.filter(t => isDoneStatus(t.status)).map(t => `${t.title}${t.owner ? `（${t.owner}）` : ''}`),
    ...recentItems.map(r => `${r.title}${r.appName ? ` · ${r.appName}` : ''}`),
  ].slice(0, 4)

  const progressSlide: ProgressTimelineSlide = {
    id: 'slide-3-progress',
    type: 'progress-timeline',
    title: '关键里程碑与进度对比',
    subtitle: '基于工作台任务与节点状态生成的计划 vs 实际进度视图',
    notes: '计划百分比在未接入甘特基线时采用状态推算值，正式汇报前建议与总控计划核对。',
    overallPercent: signals.overallProgress,
    milestones,
    completedHighlights:
      completedHighlights.length > 0
        ? completedHighlights
        : ['当前工作台暂无已标记完成的任务条目，可在编辑器补充本周亮点。'],
  }

  const riskSlide: RiskMatrixSlide = {
    id: 'slide-4-risk',
    type: 'risk-matrix',
    title: '重点风险分级与处置进展',
    subtitle:
      signals.riskItems.length > 0
        ? `共识别 ${signals.riskItems.length} 项告警与阻塞风险（P0 ${signals.p0Count} / P1 ${signals.p1Count}）`
        : '当前工作台未检出 P0/P1/P2 告警或阻塞项',
    notes: '严禁遗漏 P0 级风险；若现场存在线下未录入工作台的隐患，请点击“编辑”手动新增。',
    items: signals.riskItems.slice(0, 6),
  }

  const priorities: NextWeekPriorityItem[] = signals.openTodos.slice(0, 5).map(todo => ({
    id: `plan-${todo.id}`,
    priority: classifyTodoPriority(todo.priority),
    title: todo.title,
    owner: todo.owner?.trim() || '待指派',
    targetDate: todo.dueDate?.trim() || '下周五前',
    deliverable: todo.deliverable?.trim() || `${inferDomain(todo.title, todo.domain)}专题闭环记录`,
  }))

  const escalations: NextWeekEscalationItem[] = signals.riskItems
    .filter(r => r.severity === 'P0' || r.severity === 'P1')
    .slice(0, 3)
    .map(r => ({
      id: `esc-${r.id}`,
      title: r.title,
      needFrom: `${r.domain}条线负责人 / 项目经理`,
      urgency: r.severity === 'P0' ? 'urgent' : 'normal',
      context: r.impact,
    }))

  const nextWeekSlide: NextWeekPlanSlide = {
    id: 'slide-5-next-week',
    type: 'next-week-plan',
    title: '下周重点推进与协调事项',
    subtitle: '由未闭环待办按优先级排序生成，右侧突出需协调决策事项',
    notes: '会上建议逐项确认责任人、交付物与需跨部门配合的截止时间。',
    priorities,
    escalations,
  }

  const leftPoints =
    completedHighlights.length > 0
      ? [...completedHighlights]
      : [`本期共汇总 ${signals.totalTodos} 项工作台任务与 ${recentItems.length} 条协同记录`]
  const rightPoints: string[] = []
  if (signals.p0Count > 0) {
    rightPoints.push(`优先解除 ${signals.p0Count} 项 P0 级阻断风险，明确每日复盘机制`)
  }
  if (signals.openTodos.length > 0) {
    rightPoints.push(`推进剩余 ${signals.openTodos.length} 项在途任务按期闭环，防止跨周积压`)
  }
  if (signals.degradedApps.length > 0) {
    rightPoints.push(`协同排查异常应用：${signals.degradedApps.map(a => a.name).join('、')}`)
  } else if (apps.length > 0) {
    rightPoints.push(`依托 ${apps.slice(0, 4).map(a => a.name).join('、')} 等工作台应用保持数据同源`)
  }
  if (rightPoints.length === 0) {
    rightPoints.push('保持工作台周度待办与文档持续同步，提升跨角色协作透明度')
  }

  const summarySlide: SummarySplitSlide = {
    id: 'slide-6-summary',
    type: 'summary-split',
    title: '本期复盘与协同建议',
    subtitle: '成果沉淀、重点关注与 AI 辅助建议',
    notes: '结束前点击“✦ AI 润色”可进一步提炼面向管理层的执行摘要。',
    leftTitle: '本期已沉淀成果',
    leftPoints,
    rightTitle: '下阶段治理与协同重点',
    rightPoints,
    aiObservation:
      signals.p0Count > 0
        ? `监测到 ${signals.p0Count} 项 P0 风险且未闭环任务 ${signals.openTodos.length} 项，建议周例会前 10 分钟聚焦阻断清除与资源调配。`
        : `当前任务闭环率 ${signals.completionRate}%，高危阻断清零；建议持续保持关键路径前置预警机制。`,
    callout: provenance.note,
  }

  return {
    schema: DECK_SCHEMA_VERSION,
    id: deckId,
    pluginId,
    title: coverSlide.title,
    subtitle: coverSlide.subtitle ?? '',
    period,
    workspaceName,
    author,
    healthStatus,
    healthScore: signals.healthScore,
    provenance,
    theme,
    updatedAt: nowIso,
    slides: [coverSlide, kpiSlide, progressSlide, riskSlide, nextWeekSlide, summarySlide],
  }
}

function buildWeeklyTemplateDraft(params: {
  id: string
  pluginId: string
  workspaceName: string
  department: string
  author: string
  period: string
  theme: DeckTheme
  provenance: DeckProvenance
  updatedAt: string
  title?: string
  subtitle?: string
}): DeckDocument {
  const healthScore = 82
  const healthStatus = deriveHealthStatus(healthScore)

  const coverSlide: CoverSlide = {
    id: 'slide-1-cover',
    type: 'cover',
    title: params.title?.trim() || `${params.workspaceName} · 工程周度执行汇报`,
    subtitle: params.subtitle?.trim() || '可编辑工程周报模板草稿 · 支持一键同步工作台数据与全屏放映',
    notes: '当前为模板草稿，正式汇报前请点击“同步工作台”或在右侧编辑器核对并替换为项目实绩。',
    periodBadge: `${params.period} · 模板草稿`,
    department: params.department,
    presenter: params.author,
    verdictLabel: `${HEALTH_STATUS_META[healthStatus].label}（模板基准）`,
    verdictLevel: healthStatus,
    highlights: [
      '【可编辑】主体结构及关键节点形象进度按总控计划稳步推进',
      '【可编辑】安全与质量巡检闭环管理，重点工序一次验收通过',
      '【可编辑】已梳理下周重点交付清单及需业主/设计院协调事项',
    ],
    dataSourceNote: params.provenance.note,
  }

  const kpiSlide: KpiGridSlide = {
    id: 'slide-2-kpi',
    type: 'kpi-grid',
    title: '核心指标与项目健康度（可编辑模板）',
    subtitle: '同步工作台后将自动替换为真实统计数值',
    notes: '提醒：本页数值为基准示例，切勿直接作为真实生产遥测对外汇报。',
    score: healthScore,
    scoreLabel: '模板参考健康度',
    summary: '尚未同步工作台实绩数据。您可直接点击“编辑”修改各项指标，或点击“同步工作台”自动采集任务与预警。',
    metrics: [
      {
        id: 'tpl-kpi-1',
        label: '关键任务闭环率',
        value: '84',
        unit: '%',
        target: '目标 ≥ 85%（模板）',
        delta: '待同步实绩',
        trend: 'up',
        tone: 'primary',
      },
      {
        id: 'tpl-kpi-2',
        label: '质量验收通过率',
        value: '96',
        unit: '%',
        target: '目标 ≥ 95%（模板）',
        delta: '待同步实绩',
        trend: 'flat',
        tone: 'success',
      },
      {
        id: 'tpl-kpi-3',
        label: '高优风险预警',
        value: '2',
        unit: '项',
        target: '目标 0 项 P0（模板）',
        delta: 'P1 关注中',
        trend: 'flat',
        tone: 'warning',
      },
      {
        id: 'tpl-kpi-4',
        label: '本周成果交付',
        value: '5',
        unit: '份',
        target: '计划 6 份（模板）',
        delta: '可手动编辑',
        trend: 'up',
        tone: 'primary',
      },
    ],
  }

  const progressSlide: ProgressTimelineSlide = {
    id: 'slide-3-progress',
    type: 'progress-timeline',
    title: '关键里程碑与进度对比（可编辑模板）',
    subtitle: '计划基准 vs 实际推进双轨可视化',
    notes: '双击或打开右侧编辑器即可修改里程碑名称、责任人及计划/实际百分比。',
    overallPercent: 68,
    milestones: [
      {
        id: 'tpl-ms-1',
        name: '核心区主体结构关键段施工（示例）',
        owner: '工程部',
        plannedPercent: 80,
        actualPercent: 82,
        dueDate: '本月末',
        status: 'on-track',
        note: '模板示例：领先基准 2%',
      },
      {
        id: 'tpl-ms-2',
        name: '机电管综 BIM 深化与碰撞复核（示例）',
        owner: 'BIM 中心',
        plannedPercent: 75,
        actualPercent: 64,
        dueDate: '下周五',
        status: 'at-risk',
        note: '模板示例：待设计院确认局部净高',
      },
      {
        id: 'tpl-ms-3',
        name: '安全文明月度专项验收（示例）',
        owner: '安质部',
        plannedPercent: 100,
        actualPercent: 100,
        dueDate: '已闭环',
        status: 'done',
        note: '模板示例：一次通过',
      },
      {
        id: 'tpl-ms-4',
        name: '幕墙预埋件加工与首批进场（示例）',
        owner: '物资采购部',
        plannedPercent: 60,
        actualPercent: 48,
        dueDate: '下周三',
        status: 'delayed',
        note: '模板示例：需跟进厂家排产',
      },
    ],
    completedHighlights: [
      '【示例】完成关键楼层施工图会审与 BIM 模型版本归档',
      '【示例】主要作业班组完成月度安全交底与实名核验',
      '【示例】月度工程量计量初稿已提交商务复核',
    ],
  }

  const riskSlide: RiskMatrixSlide = {
    id: 'slide-4-risk',
    type: 'risk-matrix',
    title: '重点风险分级与处置进展（可编辑模板）',
    subtitle: 'P0 阻断 / P1 重点关注 / P2 常规跟踪',
    notes: '根据项目现场实际情况增删风险卡片，明确责任人与闭环日期。',
    items: [
      {
        id: 'tpl-risk-1',
        severity: 'P1',
        domain: '进度',
        title: '【示例】机电深化设计变更签认周期偏长',
        impact: '影响标准层预埋工序按期穿插施工',
        mitigation: '已约期设计院周二专题过图，同步前置备料清单',
        owner: '技术总工',
        dueDate: '下周二',
        status: 'mitigating',
      },
      {
        id: 'tpl-risk-2',
        severity: 'P1',
        domain: '安全',
        title: '【示例】雨季临边防护与临时用电巡检频次需加强',
        impact: '强降雨天气易引发基坑积水与配电箱隐患',
        mitigation: '执行雨前雨后双检机制并留存巡检影像归档',
        owner: '安全总监',
        dueDate: '每日巡检',
        status: 'mitigating',
      },
      {
        id: 'tpl-risk-3',
        severity: 'P2',
        domain: '造价',
        title: '【示例】现场零星签证佐证资料提交滞后',
        impact: '拉长月度结算审核周期',
        mitigation: '约定签证发生后 48 小时内上传工作台审批',
        owner: '商务经理',
        dueDate: '下周五',
        status: 'open',
      },
    ],
  }

  const nextWeekSlide: NextWeekPlanSlide = {
    id: 'slide-5-next-week',
    type: 'next-week-plan',
    title: '下周重点推进与协调事项（可编辑模板）',
    subtitle: '行动清单与需决策事项清晰分离，提升周例会效率',
    notes: '右侧协调事项建议在会议最后 5 分钟明确拍板人与时间节点。',
    priorities: [
      {
        id: 'tpl-prio-1',
        priority: 'high',
        title: '【示例】完成核心区 BIM 管综碰撞清零与施工蓝图签认',
        owner: 'BIM 负责人',
        targetDate: '下周三',
        deliverable: '签认版深化图纸 + 碰撞清零报告',
      },
      {
        id: 'tpl-prio-2',
        priority: 'high',
        title: '【示例】督办幕墙预埋件首批加工件到场验收',
        owner: '物资采购部',
        targetDate: '下周四',
        deliverable: '进场验收单与复检报告',
      },
      {
        id: 'tpl-prio-3',
        priority: 'medium',
        title: '【示例】完成月度产值核对与分包进度款初审',
        owner: '商务造价部',
        targetDate: '下周五',
        deliverable: '月度产值对账单',
      },
    ],
    escalations: [
      {
        id: 'tpl-esc-1',
        title: '【示例】需业主与设计院确认核心区净高优化方案',
        needFrom: '业主工程部 / 设计总包',
        urgency: 'urgent',
        context: '方案锁定后方可下达下周机电支吊架批量加工指令。',
      },
      {
        id: 'tpl-esc-2',
        title: '【示例】协调二期施工临水临电接驳停电窗口',
        needFrom: '园区运维 / 总包机电',
        urgency: 'normal',
        context: '建议安排在周末低峰时段实施，减少现场停工面。',
      },
    ],
  }

  const summarySlide: SummarySplitSlide = {
    id: 'slide-6-summary',
    type: 'summary-split',
    title: '本期复盘与协同建议（可编辑模板）',
    subtitle: '一键导出独立 HTML / 打印 PDF，或联动 AI 助理精炼措辞',
    notes: '结束页可放置下周最关键的一句行动号召。',
    leftTitle: '本期核心成果沉淀（可编辑）',
    leftPoints: [
      '结构化周报模板已就绪，覆盖健康度、进度甘特、风险矩阵与下周计划',
      '所有图表均为纯矢量 SVG，导出 PDF 与会议室大屏投影同样清晰锐利',
    ],
    rightTitle: '下一步使用建议',
    rightPoints: [
      '点击顶部“同步工作台”拉取真实待办、通知与项目度量指标',
      '点击“✦ AI 润色”生成结构化改写提示，快速提炼管理层视角结论',
    ],
    aiObservation:
      '当前文稿标记为“可编辑模板草稿”（template-draft）。接入真实工作台数据后，系统将自动重算健康度评分并标注准确同步时间。',
    callout: '提示：按 F 键进入全屏放映，← / → / 空格翻页，点击“导出”可生成零依赖离线 HTML 或直接打印 PDF。',
  }

  return {
    schema: DECK_SCHEMA_VERSION,
    id: params.id,
    pluginId: params.pluginId,
    title: coverSlide.title,
    subtitle: coverSlide.subtitle ?? '',
    period: params.period,
    workspaceName: params.workspaceName,
    author: params.author,
    healthStatus,
    healthScore,
    provenance: params.provenance,
    theme: params.theme,
    updatedAt: params.updatedAt,
    slides: [coverSlide, kpiSlide, progressSlide, riskSlide, nextWeekSlide, summarySlide],
  }
}

/**
 * Build a crisp 3-slide `fyra.deck.v1` Morning Brief deck (`cover`, `kpi-grid`, `risk-matrix`).
 */
export function buildMorningBriefFromWorkbench(input: WorkbenchSummaryInput = {}): DeckDocument {
  const nowIso = new Date().toISOString()
  const synced = hasRealWorkbenchData(input)
  const workspaceName = input.workspaceName?.trim() || '工程项目协同工作空间'
  const department = input.department?.trim() || workspaceName
  const author = input.userName?.trim() || '值班项目经理'
  const period = input.period?.trim() || formatTodayPeriod()
  const theme: DeckTheme = input.theme ?? 'blueprint-blue'
  const pluginId = input.pluginId?.trim() || '@bimcc/plugin-morning-brief'
  const deckId = input.id?.trim() || `brief-${Date.now().toString(36)}`
  const provenance = resolveProvenance(input, synced)

  if (!synced) {
    const score = 86
    const status = deriveHealthStatus(score)
    const cover: CoverSlide = {
      id: 'brief-1-cover',
      type: 'cover',
      title: input.title?.trim() || `${workspaceName} · 每日晨会简报`,
      subtitle: input.subtitle?.trim() || '3 分钟快速对齐今日重点任务、红黄牌预警与协同阻塞',
      notes: '晨会控制在 3-5 分钟内：先看今日定调，再扫一眼指标与阻塞项。',
      periodBadge: `${period} · 模板草稿`,
      department,
      presenter: author,
      verdictLabel: `${HEALTH_STATUS_META[status].label}（模板基准）`,
      verdictLevel: status,
      highlights: [
        '【可编辑】今日重点施工与跨专业协同排程确认',
        '【可编辑】现场安全巡检与关键工序旁站安排',
        '【可编辑】红黄牌阻塞项点名跟进，明确今日下班前闭环动作',
      ],
      dataSourceNote: provenance.note,
    }
    const kpi: KpiGridSlide = {
      id: 'brief-2-kpi',
      type: 'kpi-grid',
      title: '今日开工态势一览（可编辑模板）',
      subtitle: '同步工作台后自动刷新待办与预警数量',
      notes: '未同步数据时显示基准占位，方便直接编辑使用。',
      score,
      scoreLabel: '今日就绪指数',
      summary: '当前为晨会模板草稿，点击“同步工作台”即可自动汇总今日待办、未读预警与业务应用状态。',
      metrics: [
        {
          id: 'brief-kpi-1',
          label: '今日待办事项',
          value: '6',
          unit: '项',
          target: '模板基准',
          delta: '高优 2 项',
          trend: 'flat',
          tone: 'primary',
        },
        {
          id: 'brief-kpi-2',
          label: '待处理预警',
          value: '1',
          unit: '条',
          target: '目标当日清零',
          delta: 'P1 级',
          trend: 'flat',
          tone: 'warning',
        },
        {
          id: 'brief-kpi-3',
          label: '在线协同应用',
          value: '4',
          unit: '个',
          target: '工作台状态',
          delta: '模板基准',
          trend: 'up',
          tone: 'success',
        },
        {
          id: 'brief-kpi-4',
          label: '昨日新增成果',
          value: '3',
          unit: '份',
          target: '图纸/审批/日志',
          delta: '待同步',
          trend: 'up',
          tone: 'primary',
        },
      ],
    }
    const risk: RiskMatrixSlide = {
      id: 'brief-3-risk',
      type: 'risk-matrix',
      title: '今日红黄牌与阻塞清单（可编辑模板）',
      subtitle: '晨会聚焦需要立即拍板或现场介入的事项',
      notes: '逐项确认责任人与今日截止时间。',
      items: [
        {
          id: 'brief-risk-1',
          severity: 'P1',
          domain: '协同',
          title: '【示例】塔吊交叉作业窗口需上午 10 点前协调锁定',
          impact: '影响东侧主楼钢筋吊装连续性',
          mitigation: '总包调度室组织班组长晨会后现场划定错峰时段',
          owner: '现场调度',
          dueDate: '今日 10:00',
          status: 'open',
        },
        {
          id: 'brief-risk-2',
          severity: 'P2',
          domain: '质量',
          title: '【示例】标养室试块送检单需今日中午前签章',
          impact: '避免影响后续浇筑报验流程',
          mitigation: '试验员已备齐资料，待监理工程师复核签字',
          owner: '质检员',
          dueDate: '今日 12:00',
          status: 'mitigating',
        },
      ],
    }

    return {
      schema: DECK_SCHEMA_VERSION,
      id: deckId,
      pluginId,
      title: cover.title,
      subtitle: cover.subtitle ?? '',
      period,
      workspaceName,
      author,
      healthStatus: status,
      healthScore: score,
      provenance,
      theme,
      updatedAt: nowIso,
      slides: [cover, kpi, risk],
    }
  }

  const signals = computeWorkbenchSignals(input)
  const status = deriveHealthStatus(signals.healthScore)
  const unreadAlerts = (input.notifications ?? []).filter(n => !n.read).length
  const recentCount = input.recentItems?.length ?? 0

  const cover: CoverSlide = {
    id: 'brief-1-cover',
    type: 'cover',
    title: input.title?.trim() || `${workspaceName} · 每日晨会简报`,
    subtitle: input.subtitle?.trim() || '基于工作台实时待办与预警态势生成的 3 页高效晨会简报',
    notes: `今日就绪评分 ${signals.healthScore} 分，重点关注 ${signals.p0Count} 项 P0 与 ${signals.blockedTodos.length} 项阻塞任务。`,
    periodBadge: period,
    department,
    presenter: author,
    verdictLabel: HEALTH_STATUS_META[status].label,
    verdictLevel: status,
    highlights: [
      `今日待推进任务：${signals.openTodos.length} 项未闭环（总计 ${signals.totalTodos} 项，已闭环 ${signals.doneTodos} 项）`,
      `预警态势：${signals.riskItems.length} 项风险告警（P0 ${signals.p0Count} 项 / P1 ${signals.p1Count} 项）`,
      `近期动态与生态：${recentCount} 条最新变更，${signals.activeApps}/${signals.totalApps} 个应用在线`,
    ],
    dataSourceNote: provenance.note,
  }

  const kpi: KpiGridSlide = {
    id: 'brief-2-kpi',
    type: 'kpi-grid',
    title: '今日开工态势一览',
    subtitle: `${period} · 实时工作台态势指标`,
    notes: '快速过一遍 4 项态势数字，直接进入下一页阻塞处置。',
    score: signals.healthScore,
    scoreLabel: '今日就绪指数',
    summary:
      signals.p0Count > 0
        ? `监测到 ${signals.p0Count} 项 P0 级阻断告警，建议晨会立即指派专人上午闭环。`
        : `今日共有 ${signals.openTodos.length} 项在途待办与 ${unreadAlerts} 条未读提醒，整体节奏可控。`,
    metrics: [
      {
        id: 'brief-m-open',
        label: '在途待办任务',
        value: String(signals.openTodos.length),
        unit: '项',
        target: `已闭环 ${signals.doneTodos} / ${signals.totalTodos}`,
        delta: signals.blockedTodos.length > 0 ? `${signals.blockedTodos.length} 项阻塞` : '推进顺畅',
        trend: signals.blockedTodos.length > 0 ? 'down' : 'up',
        tone: signals.blockedTodos.length > 0 ? 'warning' : 'primary',
      },
      {
        id: 'brief-m-alert',
        label: '红黄牌预警',
        value: String(signals.riskItems.length),
        unit: '项',
        target: `未读通知 ${unreadAlerts} 条`,
        delta: `P0 ${signals.p0Count} · P1 ${signals.p1Count}`,
        trend: signals.p0Count > 0 ? 'down' : 'flat',
        tone: signals.p0Count > 0 ? 'danger' : signals.p1Count > 0 ? 'warning' : 'success',
      },
      {
        id: 'brief-m-apps',
        label: '在线业务应用',
        value: signals.totalApps > 0 ? `${signals.activeApps}/${signals.totalApps}` : '未同步',
        unit: signals.totalApps > 0 ? '正常' : undefined,
        target: signals.degradedApps.length > 0 ? `${signals.degradedApps.length} 个异常` : '协同底座状态',
        delta: signals.degradedApps.length > 0 ? '需关注' : '运行平稳',
        trend: signals.degradedApps.length > 0 ? 'down' : 'flat',
        tone: signals.degradedApps.length > 0 ? 'warning' : 'success',
      },
      {
        id: 'brief-m-recent',
        label: '近期更新成果',
        value: String(recentCount),
        unit: '条',
        target: '工作台实时同步',
        delta: recentCount > 0 ? '已汇总' : '暂无新增',
        trend: recentCount > 0 ? 'up' : 'flat',
        tone: 'primary',
      },
    ],
  }

  const risk: RiskMatrixSlide = {
    id: 'brief-3-risk',
    type: 'risk-matrix',
    title: '今日红黄牌与阻塞清单',
    subtitle:
      signals.riskItems.length > 0
        ? `按 P0 → P1 → P2 优先级排序，共 ${signals.riskItems.length} 项需关注`
        : '当前工作台无未闭环红黄牌阻塞项',
    notes: '晨会逐条落实责任人与今日节点。',
    items: signals.riskItems.slice(0, 6),
  }

  return {
    schema: DECK_SCHEMA_VERSION,
    id: deckId,
    pluginId,
    title: cover.title,
    subtitle: cover.subtitle ?? '',
    period,
    workspaceName,
    author,
    healthStatus: status,
    healthScore: signals.healthScore,
    provenance,
    theme,
    updatedAt: nowIso,
    slides: [cover, kpi, risk],
  }
}

const SECRET_SCRUB_PATTERNS: ReadonlyArray<RegExp> = [
  /\bsk-(?:proj-|live-|test-|ant-)?[A-Za-z0-9_-]{6,}\b/g,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{6,}\b/g,
  /\bgithub_pat_[A-Za-z0-9_]{8,}\b/g,
  /\b(?:glpat|gldt|glrt|gloas)-[A-Za-z0-9_-]{6,}\b/g,
  /\beyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g,
  /\bBearer\s+\S+/gi,
  /\b(?:password|passwd|secret|api[_-]?key|access[_-]?token|private[_-]?token)\s*[:=]\s*[^\s,;'"`]{2,}/gi,
]

function scrubSecrets(text: string): string {
  let clean = text
  for (const pattern of SECRET_SCRUB_PATTERNS) {
    clean = clean.replace(pattern, '[REDACTED]')
  }
  return clean
}

const MAX_PROMPT_JSON_CHARS = 5200

/**
 * Generate a token-budgeted, zero-secret Chinese prompt for the FyraX AI Agent
 * to polish either one specific slide or the entire `fyra.deck.v1` deck.
 */
export function buildAiPolishPrompt(deck: DeckDocument, slideId?: string): string {
  const targetSlide = slideId ? deck.slides.find(s => s.id === slideId) : undefined
  const scopeLabel = targetSlide
    ? `单页润色（${targetSlide.id} · ${targetSlide.title}）`
    : `整套汇报润色（共 ${deck.slides.length} 页）`

  const payload = targetSlide
    ? {
        deckMeta: {
          title: deck.title,
          period: deck.period,
          workspaceName: deck.workspaceName,
          healthStatus: deck.healthStatus,
          healthScore: deck.healthScore,
          provenanceMode: deck.provenance.mode,
        },
        slide: targetSlide,
      }
    : {
        schema: deck.schema,
        title: deck.title,
        subtitle: deck.subtitle,
        period: deck.period,
        workspaceName: deck.workspaceName,
        healthStatus: deck.healthStatus,
        healthScore: deck.healthScore,
        provenanceMode: deck.provenance.mode,
        slides: deck.slides,
      }

  let serialized = scrubSecrets(JSON.stringify(payload, null, 2))
  if (serialized.length > MAX_PROMPT_JSON_CHARS) {
    serialized = `${serialized.slice(0, MAX_PROMPT_JSON_CHARS)}\n... /* 已按 Token 预算截断 */`
  }

  return [
    '你是一位资深工程建设项目管理与高管演示顾问，请协助润色这份 `fyra.deck.v1` 汇报文稿。',
    '',
    `## 润色范围`,
    `- 模式：${scopeLabel}`,
    `- 数据来源属性：${deck.provenance.mode}（${scrubSecrets(deck.provenance.note)}）`,
    '',
    '## 严格约束',
    '1. **严禁编造数据**：不得捏造不存在的百分比、金额、工期或实测指标；若原稿为 `template-draft`，保持“可编辑模板”标注。',
    '2. **结论前置**：遵循金字塔原理，每页标题与副标题直指核心判断，去除冗余口语。',
    '3. **易宣讲结构**：单条要点控制在 18–36 字，风险与下周计划必须包含明确动作与责任指向。',
    '4. **保持结构合规**：返回可直接合入 `fyra.deck.v1` 的 JSON 字段更新，不要破坏 `id`、`type` 与枚举值。',
    '',
    '## 待润色文稿（JSON）',
    '```json',
    serialized,
    '```',
    '',
    '## 请按以下格式输出',
    '1. **润色要点摘要**（3 条以内说明主要提升点）',
    '2. **结构化 JSON 建议**（与原 `fyra.deck.v1` 字段一致，含精炼后的 `notes` 演讲者备注）',
  ].join('\n')
}
