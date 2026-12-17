/**
 * `fyra.deck.v1` presentation document schema, strict runtime validation,
 * normalization, and typed slide factory helpers.
 *
 * Pure ESM TypeScript (erasable syntax, Node 24 runnable without build step).
 */

export const DECK_SCHEMA_VERSION = 'fyra.deck.v1' as const

export type HealthStatus = 'healthy' | 'attention' | 'critical'
export type ProvenanceMode = 'synced-workbench' | 'workspace-local' | 'template-draft'
export type DeckTheme = 'executive-slate' | 'blueprint-blue' | 'warm-paper'
export type SlideKind =
  | 'cover'
  | 'kpi-grid'
  | 'progress-timeline'
  | 'risk-matrix'
  | 'next-week-plan'
  | 'summary-split'

export type KpiTrend = 'up' | 'down' | 'flat'
export type KpiTone = 'primary' | 'success' | 'warning' | 'danger'
export type MilestoneStatus = 'done' | 'on-track' | 'at-risk' | 'delayed'
export type RiskSeverity = 'P0' | 'P1' | 'P2'
export type RiskStatus = 'open' | 'mitigating' | 'closed'
export type PlanPriority = 'high' | 'medium' | 'low'
export type EscalationUrgency = 'urgent' | 'normal'

export interface DeckProvenance {
  mode: ProvenanceMode
  syncedAt?: string
  note: string
}

export interface BaseDeckSlide {
  id: string
  type: SlideKind
  title: string
  subtitle?: string
  notes?: string
}

export interface CoverSlide extends BaseDeckSlide {
  type: 'cover'
  periodBadge: string
  department: string
  presenter: string
  verdictLabel: string
  verdictLevel: HealthStatus
  highlights: string[]
  dataSourceNote: string
}

export interface KpiMetricItem {
  id: string
  label: string
  value: string
  unit?: string
  target?: string
  delta?: string
  trend: KpiTrend
  tone: KpiTone
}

export interface KpiGridSlide extends BaseDeckSlide {
  type: 'kpi-grid'
  score: number
  scoreLabel: string
  summary: string
  metrics: KpiMetricItem[]
}

export interface ProgressMilestoneItem {
  id: string
  name: string
  owner: string
  plannedPercent: number
  actualPercent: number
  dueDate: string
  status: MilestoneStatus
  note?: string
}

export interface ProgressTimelineSlide extends BaseDeckSlide {
  type: 'progress-timeline'
  overallPercent: number
  milestones: ProgressMilestoneItem[]
  completedHighlights: string[]
}

export interface RiskMatrixItem {
  id: string
  severity: RiskSeverity
  domain: '安全' | '质量' | '进度' | '造价' | '协同' | (string & {})
  title: string
  impact: string
  mitigation: string
  owner: string
  dueDate: string
  status: RiskStatus
}

export interface RiskMatrixSlide extends BaseDeckSlide {
  type: 'risk-matrix'
  items: RiskMatrixItem[]
}

export interface NextWeekPriorityItem {
  id: string
  priority: PlanPriority
  title: string
  owner: string
  targetDate: string
  deliverable: string
}

export interface NextWeekEscalationItem {
  id: string
  title: string
  needFrom: string
  urgency: EscalationUrgency
  context: string
}

export interface NextWeekPlanSlide extends BaseDeckSlide {
  type: 'next-week-plan'
  priorities: NextWeekPriorityItem[]
  escalations: NextWeekEscalationItem[]
}

export interface SummarySplitSlide extends BaseDeckSlide {
  type: 'summary-split'
  leftTitle: string
  leftPoints: string[]
  rightTitle: string
  rightPoints: string[]
  aiObservation?: string
  callout?: string
}

export type DeckSlide =
  | CoverSlide
  | KpiGridSlide
  | ProgressTimelineSlide
  | RiskMatrixSlide
  | NextWeekPlanSlide
  | SummarySplitSlide

export interface DeckDocument {
  schema: typeof DECK_SCHEMA_VERSION
  id: string
  pluginId: string
  title: string
  subtitle: string
  period: string
  workspaceName: string
  author: string
  healthStatus: HealthStatus
  healthScore: number
  provenance: DeckProvenance
  theme: DeckTheme
  updatedAt: string
  slides: DeckSlide[]
}

export interface DeckValidationError {
  path: string
  message: string
}

export type DeckValidationResult =
  | { valid: true; deck: DeckDocument; errors: [] }
  | { valid: false; errors: DeckValidationError[] }

export const HEALTH_STATUSES: readonly HealthStatus[] = ['healthy', 'attention', 'critical'] as const
export const PROVENANCE_MODES: readonly ProvenanceMode[] = [
  'synced-workbench',
  'workspace-local',
  'template-draft',
] as const
export const DECK_THEMES: readonly DeckTheme[] = [
  'executive-slate',
  'blueprint-blue',
  'warm-paper',
] as const
export const SLIDE_KINDS: readonly SlideKind[] = [
  'cover',
  'kpi-grid',
  'progress-timeline',
  'risk-matrix',
  'next-week-plan',
  'summary-split',
] as const

export const SLIDE_KIND_META: Record<
  SlideKind,
  { label: string; shortLabel: string; description: string }
> = {
  cover: {
    label: '封面页',
    shortLabel: '封面',
    description: '汇报周期、健康定调、核心要点与数据来源说明',
  },
  'kpi-grid': {
    label: '健康度与 KPI 概览',
    shortLabel: 'KPI',
    description: '环形健康评分仪表与 4 项核心指标趋势卡',
  },
  'progress-timeline': {
    label: '进度里程碑甘特',
    shortLabel: '进度',
    description: '计划 vs 实际双轨进度条、偏差状态与已完成里程碑',
  },
  'risk-matrix': {
    label: '风险分级矩阵',
    shortLabel: '风险',
    description: 'P0/P1/P2 环形分布图与分专业风险处置清单',
  },
  'next-week-plan': {
    label: '下周计划与协调',
    shortLabel: '计划',
    description: '重点推进事项清单与需上级决策/跨部门协调事项',
  },
  'summary-split': {
    label: '总结与 AI 洞察',
    shortLabel: '总结',
    description: '双栏成果复盘、AI 哨兵洞察与行动倡议横幅',
  },
}

export const DECK_THEME_META: Record<
  DeckTheme,
  { label: string; description: string; mode: 'dark' | 'light' }
> = {
  'executive-slate': {
    label: '深岩',
    description: '沉稳深岩灰黑底色，适合高管会议室投影',
    mode: 'dark',
  },
  'blueprint-blue': {
    label: '蓝图',
    description: '工程蓝图深海蓝底色，契合建筑与 BIM 专业汇报',
    mode: 'dark',
  },
  'warm-paper': {
    label: '纸白',
    description: '温润象牙白纸张底色，适合打印 PDF 与明亮会议室',
    mode: 'light',
  },
}

export const HEALTH_STATUS_META: Record<HealthStatus, { label: string; shortLabel: string }> = {
  healthy: { label: '总体可控 · 运行健康', shortLabel: '健康' },
  attention: { label: '局部预警 · 需重点关注', shortLabel: '关注' },
  critical: { label: '存在阻断 · 需立即介入', shortLabel: '告警' },
}

export const PROVENANCE_MODE_META: Record<ProvenanceMode, { label: string; shortLabel: string }> = {
  'synced-workbench': { label: '已同步 FyraBase 工作台', shortLabel: '已同步工作台' },
  'workspace-local': { label: '本地工作区数据', shortLabel: '本地数据' },
  'template-draft': { label: '可编辑模板草稿', shortLabel: '模板草稿' },
}

const KPI_TRENDS = new Set<string>(['up', 'down', 'flat'])
const KPI_TONES = new Set<string>(['primary', 'success', 'warning', 'danger'])
const MILESTONE_STATUSES = new Set<string>(['done', 'on-track', 'at-risk', 'delayed'])
const RISK_SEVERITIES = new Set<string>(['P0', 'P1', 'P2'])
const RISK_STATUSES = new Set<string>(['open', 'mitigating', 'closed'])
const PLAN_PRIORITIES = new Set<string>(['high', 'medium', 'low'])
const ESCALATION_URGENCIES = new Set<string>(['urgent', 'normal'])
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

let idSequence = 0

function nextId(prefix: string): string {
  idSequence += 1
  return `${prefix}-${Date.now().toString(36)}-${idSequence.toString(36)}`
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

function hasForbiddenKeys(value: unknown, activeStack = new Set<unknown>()): string | null {
  if (typeof value !== 'object' || value === null) return null
  if (activeStack.has(value)) return 'cyclic'
  activeStack.add(value)
  try {
    if (Array.isArray(value)) {
      for (let i = 0; i < value.length; i += 1) {
        const hit = hasForbiddenKeys(value[i], activeStack)
        if (hit !== null) return `[${i}].${hit}`
      }
      return null
    }
    for (const key of Object.keys(value)) {
      if (FORBIDDEN_KEYS.has(key)) return key
      const hit = hasForbiddenKeys((value as Record<string, unknown>)[key], activeStack)
      if (hit !== null) return `${key}.${hit}`
    }
    return null
  } finally {
    activeStack.delete(value)
  }
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function isString(value: unknown): value is string {
  return typeof value === 'string'
}

function isPercentage(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100
}

function clampPercent(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback
  return Math.max(0, Math.min(100, Math.round(value)))
}

function readString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback
}

function readNonEmptyString(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : fallback
}

function readStringArray(value: unknown, fallback: string[] = []): string[] {
  if (!Array.isArray(value)) return [...fallback]
  return value.filter((item): item is string => typeof item === 'string')
}

export function deriveHealthStatus(score: number): HealthStatus {
  if (score >= 80) return 'healthy'
  if (score >= 60) return 'attention'
  return 'critical'
}

/**
 * Create a clean, editable slide of any of the 6 `fyra.deck.v1` kinds.
 */
export function createEmptySlide<K extends SlideKind>(
  type: K,
  overrides?: Partial<Extract<DeckSlide, { type: K }>>,
): Extract<DeckSlide, { type: K }> {
  let base: DeckSlide
  switch (type) {
    case 'cover':
      base = {
        id: nextId('slide-cover'),
        type: 'cover',
        title: '工程项目周度执行简报',
        subtitle: '聚焦关键节点进度、现场质量安全与下周重点协同事项',
        notes: '开场 30 秒直接给出本周总体健康度结论，再展开关键里程碑与需协调事项。',
        periodBadge: '示例周期 · 可直接编辑',
        department: '项目管理部（可编辑）',
        presenter: '项目负责人',
        verdictLabel: HEALTH_STATUS_META.healthy.label,
        verdictLevel: 'healthy',
        highlights: [
          '关键节点与里程碑推进情况概览（点击“编辑”替换为本周真实进展）',
          '现场安全与质量巡检闭环率追踪',
          '需跨专业或甲方协调事项已按优先级归档',
        ],
        dataSourceNote: '可编辑模板草稿 · 请在编辑器中核对并替换真实数据',
      }
      break
    case 'kpi-grid':
      base = {
        id: nextId('slide-kpi'),
        type: 'kpi-grid',
        title: '核心指标与项目健康度',
        subtitle: '综合执行健康度与关键量化指标快照',
        notes: '优先说明偏离目标的指标及原因，避免逐字念数字。',
        score: 82,
        scoreLabel: '项目综合健康度',
        summary: '当前为可编辑基准指标，建议同步工作台或在右侧面板更新本周真实完成数据。',
        metrics: [
          {
            id: nextId('kpi'),
            label: '关键任务闭环率',
            value: '84',
            unit: '%',
            target: '目标 ≥ 85%',
            delta: '基准模板',
            trend: 'up',
            tone: 'primary',
          },
          {
            id: nextId('kpi'),
            label: '质量验收一次通过',
            value: '96',
            unit: '%',
            target: '目标 ≥ 95%',
            delta: '基准模板',
            trend: 'flat',
            tone: 'success',
          },
          {
            id: nextId('kpi'),
            label: '待闭环高优风险',
            value: '2',
            unit: '项',
            target: '目标 0 项 P0',
            delta: '需持续跟踪',
            trend: 'flat',
            tone: 'warning',
          },
          {
            id: nextId('kpi'),
            label: '本周核心交付物',
            value: '5',
            unit: '份',
            target: '计划 6 份',
            delta: '编辑替换为实绩',
            trend: 'up',
            tone: 'primary',
          },
        ],
      }
      break
    case 'progress-timeline':
      base = {
        id: nextId('slide-progress'),
        type: 'progress-timeline',
        title: '关键里程碑与进度对比',
        subtitle: '计划进度 vs 实际进度双轨追踪',
        notes: '重点解释存在负偏差（实际落后计划）的节点及其赶工纠偏措施。',
        overallPercent: 68,
        milestones: [
          {
            id: nextId('ms'),
            name: '主体结构关键段施工（示例节点）',
            owner: '工程部',
            plannedPercent: 80,
            actualPercent: 82,
            dueDate: '本月 25 日',
            status: 'on-track',
            note: '按计划稳步推进',
          },
          {
            id: nextId('ms'),
            name: '机电深化设计与 BIM 碰撞复核',
            owner: 'BIM 中心',
            plannedPercent: 75,
            actualPercent: 65,
            dueDate: '下周五',
            status: 'at-risk',
            note: '待设计院回复 2 处管综净高确认',
          },
          {
            id: nextId('ms'),
            name: '安全文明施工月度专项验收',
            owner: '安质部',
            plannedPercent: 100,
            actualPercent: 100,
            dueDate: '已完成',
            status: 'done',
            note: '验收一次性通过',
          },
        ],
        completedHighlights: [
          '已完成阶段性图纸会审并归档至项目协同目录',
          '主要劳务班组安全技术交底覆盖率核查完成',
        ],
      }
      break
    case 'risk-matrix':
      base = {
        id: nextId('slide-risk'),
        type: 'risk-matrix',
        title: '重点风险分级与处置进展',
        subtitle: '按 P0 / P1 / P2 严重等级与专业领域分类跟踪',
        notes: '聚焦 P0 与 P1 项的责任人、截止时间与明确缓解动作。',
        items: [
          {
            id: nextId('risk'),
            severity: 'P1',
            domain: '进度',
            title: '机电管综深化图纸变更审批周期偏长（示例）',
            impact: '可能影响标准层机电预埋施工连续性',
            mitigation: '已发起设计—施工专题例会，锁定下周二前完成签认',
            owner: '技术总工',
            dueDate: '下周二',
            status: 'mitigating',
          },
          {
            id: nextId('risk'),
            severity: 'P2',
            domain: '质量',
            title: '部分进场材料复检报告归档滞后（示例）',
            impact: '影响资料同步验收与计量进度',
            mitigation: '建立材料进场当日台账核对机制并同步网盘归档',
            owner: '质检工程师',
            dueDate: '下周四',
            status: 'open',
          },
        ],
      }
      break
    case 'next-week-plan':
      base = {
        id: nextId('slide-plan'),
        type: 'next-week-plan',
        title: '下周重点推进与协调事项',
        subtitle: '明确交付物、责任人及需领导拍板/跨部门协同事项',
        notes: '右侧“需决策/协调事项”建议在会上逐项确认答复时间。',
        priorities: [
          {
            id: nextId('prio'),
            priority: 'high',
            title: '完成重点区域管综碰撞闭环与蓝图签认',
            owner: 'BIM 负责人',
            targetDate: '周三',
            deliverable: '签认版深化图纸与碰撞清零报告',
          },
          {
            id: nextId('prio'),
            priority: 'medium',
            title: '组织月度进度计量与产值核对',
            owner: '商务造价部',
            targetDate: '周五',
            deliverable: '月度产值核对表',
          },
        ],
        escalations: [
          {
            id: nextId('esc'),
            title: '需协调设计院确认核心区净高调整方案',
            needFrom: '设计总包 / 业主工程部',
            urgency: 'urgent',
            context: '确认后方可释放下周二机电支架批量加工下单。',
          },
        ],
      }
      break
    case 'summary-split':
      base = {
        id: nextId('slide-summary'),
        type: 'summary-split',
        title: '本期复盘与协同建议',
        subtitle: '核心交付沉淀与下一阶段治理重点',
        notes: '收尾重申两件最关键的事：已交付价值与下周第一优先级。',
        leftTitle: '本期核心交付与亮点',
        leftPoints: [
          '项目周报与关键指标实现结构化在线归档，随时可一键投影与导出 PDF',
          '关键节点与风险台账责任到人，减少跨群沟通损耗',
        ],
        rightTitle: '待优化项与协同重点',
        rightPoints: [
          '缩短跨专业变更审批闭环时长，提前 48 小时预警关键路径阻塞',
          '完善项目工作台待办与预警同步，实现周报数据自动更新',
        ],
        aiObservation:
          '建议点击顶部“同步工作台”拉取真实待办与告警后，再使用“✦ AI 润色”生成针对性管理建议。',
        callout: '本页内容可直接在线编辑，按 F 键即可进入全屏 PPT 放映模式。',
      }
      break
  }

  return {
    ...base,
    ...overrides,
    type,
  } as Extract<DeckSlide, { type: K }>
}

/**
 * Strictly validate an unknown JSON payload against the `fyra.deck.v1` contract.
 */
export function validateDeck(input: unknown): DeckValidationResult {
  const errors: DeckValidationError[] = []
  const addError = (path: string, message: string): void => {
    errors.push({ path, message })
  }

  if (!isPlainRecord(input)) {
    return { valid: false, errors: [{ path: '$', message: 'Deck document must be a plain object' }] }
  }

  const forbiddenHit = hasForbiddenKeys(input)
  if (forbiddenHit !== null) {
    return {
      valid: false,
      errors: [{ path: `$.${forbiddenHit}`, message: 'Forbidden prototype-pollution key or cycle detected' }],
    }
  }

  if (input.schema !== DECK_SCHEMA_VERSION) {
    addError('$.schema', `must equal "${DECK_SCHEMA_VERSION}"`)
  }
  if (!isNonEmptyString(input.id)) addError('$.id', 'must be a non-empty string')
  if (!isNonEmptyString(input.pluginId)) addError('$.pluginId', 'must be a non-empty string')
  if (!isNonEmptyString(input.title)) addError('$.title', 'must be a non-empty string')
  if (!isString(input.subtitle)) addError('$.subtitle', 'must be a string')
  if (!isNonEmptyString(input.period)) addError('$.period', 'must be a non-empty string')
  if (!isNonEmptyString(input.workspaceName)) addError('$.workspaceName', 'must be a non-empty string')
  if (!isNonEmptyString(input.author)) addError('$.author', 'must be a non-empty string')
  if (!HEALTH_STATUSES.includes(input.healthStatus as HealthStatus)) {
    addError('$.healthStatus', 'must be "healthy", "attention", or "critical"')
  }
  if (!isPercentage(input.healthScore)) {
    addError('$.healthScore', 'must be a finite number between 0 and 100')
  }
  if (!DECK_THEMES.includes(input.theme as DeckTheme)) {
    addError('$.theme', 'must be "executive-slate", "blueprint-blue", or "warm-paper"')
  }
  if (!isNonEmptyString(input.updatedAt)) {
    addError('$.updatedAt', 'must be a non-empty ISO timestamp string')
  }

  if (!isPlainRecord(input.provenance)) {
    addError('$.provenance', 'must be an object')
  } else {
    if (!PROVENANCE_MODES.includes(input.provenance.mode as ProvenanceMode)) {
      addError('$.provenance.mode', 'must be "synced-workbench", "workspace-local", or "template-draft"')
    }
    if (input.provenance.syncedAt !== undefined && !isNonEmptyString(input.provenance.syncedAt)) {
      addError('$.provenance.syncedAt', 'must be a non-empty string when provided')
    }
    if (!isNonEmptyString(input.provenance.note)) {
      addError('$.provenance.note', 'must be a non-empty string')
    }
  }

  if (!Array.isArray(input.slides) || input.slides.length === 0) {
    addError('$.slides', 'must be a non-empty array of slides')
  } else {
    const seenSlideIds = new Set<string>()
    for (let i = 0; i < input.slides.length; i += 1) {
      const slide = input.slides[i]
      const sp = `$.slides[${i}]`
      if (!isPlainRecord(slide)) {
        addError(sp, 'must be a plain object')
        continue
      }
      if (!isNonEmptyString(slide.id)) {
        addError(`${sp}.id`, 'must be a non-empty string')
      } else if (seenSlideIds.has(slide.id)) {
        addError(`${sp}.id`, `duplicate slide id "${slide.id}"`)
      } else {
        seenSlideIds.add(slide.id)
      }
      if (!isNonEmptyString(slide.title)) addError(`${sp}.title`, 'must be a non-empty string')
      if (slide.subtitle !== undefined && !isString(slide.subtitle)) {
        addError(`${sp}.subtitle`, 'must be a string when provided')
      }
      if (slide.notes !== undefined && !isString(slide.notes)) {
        addError(`${sp}.notes`, 'must be a string when provided')
      }

      switch (slide.type) {
        case 'cover':
          if (!isNonEmptyString(slide.periodBadge)) addError(`${sp}.periodBadge`, 'must be a non-empty string')
          if (!isString(slide.department)) addError(`${sp}.department`, 'must be a string')
          if (!isString(slide.presenter)) addError(`${sp}.presenter`, 'must be a string')
          if (!isNonEmptyString(slide.verdictLabel)) addError(`${sp}.verdictLabel`, 'must be a non-empty string')
          if (!HEALTH_STATUSES.includes(slide.verdictLevel as HealthStatus)) {
            addError(`${sp}.verdictLevel`, 'must be "healthy", "attention", or "critical"')
          }
          if (!Array.isArray(slide.highlights) || slide.highlights.some(h => !isString(h))) {
            addError(`${sp}.highlights`, 'must be an array of strings')
          }
          if (!isString(slide.dataSourceNote)) addError(`${sp}.dataSourceNote`, 'must be a string')
          break

        case 'kpi-grid':
          if (!isPercentage(slide.score)) addError(`${sp}.score`, 'must be a finite number between 0 and 100')
          if (!isNonEmptyString(slide.scoreLabel)) addError(`${sp}.scoreLabel`, 'must be a non-empty string')
          if (!isString(slide.summary)) addError(`${sp}.summary`, 'must be a string')
          if (!Array.isArray(slide.metrics)) {
            addError(`${sp}.metrics`, 'must be an array')
          } else {
            slide.metrics.forEach((metric, idx) => {
              const mp = `${sp}.metrics[${idx}]`
              if (!isPlainRecord(metric)) {
                addError(mp, 'must be an object')
                return
              }
              if (!isNonEmptyString(metric.id)) addError(`${mp}.id`, 'must be a non-empty string')
              if (!isNonEmptyString(metric.label)) addError(`${mp}.label`, 'must be a non-empty string')
              if (!isNonEmptyString(metric.value)) addError(`${mp}.value`, 'must be a non-empty string')
              if (metric.unit !== undefined && !isString(metric.unit)) addError(`${mp}.unit`, 'must be a string')
              if (metric.target !== undefined && !isString(metric.target)) addError(`${mp}.target`, 'must be a string')
              if (metric.delta !== undefined && !isString(metric.delta)) addError(`${mp}.delta`, 'must be a string')
              if (!KPI_TRENDS.has(String(metric.trend))) addError(`${mp}.trend`, 'must be "up", "down", or "flat"')
              if (!KPI_TONES.has(String(metric.tone))) {
                addError(`${mp}.tone`, 'must be "primary", "success", "warning", or "danger"')
              }
            })
          }
          break

        case 'progress-timeline':
          if (!isPercentage(slide.overallPercent)) {
            addError(`${sp}.overallPercent`, 'must be a finite number between 0 and 100')
          }
          if (!Array.isArray(slide.milestones)) {
            addError(`${sp}.milestones`, 'must be an array')
          } else {
            slide.milestones.forEach((ms, idx) => {
              const mp = `${sp}.milestones[${idx}]`
              if (!isPlainRecord(ms)) {
                addError(mp, 'must be an object')
                return
              }
              if (!isNonEmptyString(ms.id)) addError(`${mp}.id`, 'must be a non-empty string')
              if (!isNonEmptyString(ms.name)) addError(`${mp}.name`, 'must be a non-empty string')
              if (!isString(ms.owner)) addError(`${mp}.owner`, 'must be a string')
              if (!isPercentage(ms.plannedPercent)) addError(`${mp}.plannedPercent`, 'must be 0-100')
              if (!isPercentage(ms.actualPercent)) addError(`${mp}.actualPercent`, 'must be 0-100')
              if (!isString(ms.dueDate)) addError(`${mp}.dueDate`, 'must be a string')
              if (!MILESTONE_STATUSES.has(String(ms.status))) {
                addError(`${mp}.status`, 'must be "done", "on-track", "at-risk", or "delayed"')
              }
              if (ms.note !== undefined && !isString(ms.note)) addError(`${mp}.note`, 'must be a string')
            })
          }
          if (!Array.isArray(slide.completedHighlights) || slide.completedHighlights.some(h => !isString(h))) {
            addError(`${sp}.completedHighlights`, 'must be an array of strings')
          }
          break

        case 'risk-matrix':
          if (!Array.isArray(slide.items)) {
            addError(`${sp}.items`, 'must be an array')
          } else {
            slide.items.forEach((item, idx) => {
              const ip = `${sp}.items[${idx}]`
              if (!isPlainRecord(item)) {
                addError(ip, 'must be an object')
                return
              }
              if (!isNonEmptyString(item.id)) addError(`${ip}.id`, 'must be a non-empty string')
              if (!RISK_SEVERITIES.has(String(item.severity))) addError(`${ip}.severity`, 'must be "P0", "P1", or "P2"')
              if (!isNonEmptyString(item.domain)) addError(`${ip}.domain`, 'must be a non-empty string')
              if (!isNonEmptyString(item.title)) addError(`${ip}.title`, 'must be a non-empty string')
              if (!isString(item.impact)) addError(`${ip}.impact`, 'must be a string')
              if (!isString(item.mitigation)) addError(`${ip}.mitigation`, 'must be a string')
              if (!isString(item.owner)) addError(`${ip}.owner`, 'must be a string')
              if (!isString(item.dueDate)) addError(`${ip}.dueDate`, 'must be a string')
              if (!RISK_STATUSES.has(String(item.status))) {
                addError(`${ip}.status`, 'must be "open", "mitigating", or "closed"')
              }
            })
          }
          break

        case 'next-week-plan':
          if (!Array.isArray(slide.priorities)) {
            addError(`${sp}.priorities`, 'must be an array')
          } else {
            slide.priorities.forEach((prio, idx) => {
              const pp = `${sp}.priorities[${idx}]`
              if (!isPlainRecord(prio)) {
                addError(pp, 'must be an object')
                return
              }
              if (!isNonEmptyString(prio.id)) addError(`${pp}.id`, 'must be a non-empty string')
              if (!PLAN_PRIORITIES.has(String(prio.priority))) {
                addError(`${pp}.priority`, 'must be "high", "medium", or "low"')
              }
              if (!isNonEmptyString(prio.title)) addError(`${pp}.title`, 'must be a non-empty string')
              if (!isString(prio.owner)) addError(`${pp}.owner`, 'must be a string')
              if (!isString(prio.targetDate)) addError(`${pp}.targetDate`, 'must be a string')
              if (!isString(prio.deliverable)) addError(`${pp}.deliverable`, 'must be a string')
            })
          }
          if (!Array.isArray(slide.escalations)) {
            addError(`${sp}.escalations`, 'must be an array')
          } else {
            slide.escalations.forEach((esc, idx) => {
              const ep = `${sp}.escalations[${idx}]`
              if (!isPlainRecord(esc)) {
                addError(ep, 'must be an object')
                return
              }
              if (!isNonEmptyString(esc.id)) addError(`${ep}.id`, 'must be a non-empty string')
              if (!isNonEmptyString(esc.title)) addError(`${ep}.title`, 'must be a non-empty string')
              if (!isString(esc.needFrom)) addError(`${ep}.needFrom`, 'must be a string')
              if (!ESCALATION_URGENCIES.has(String(esc.urgency))) {
                addError(`${ep}.urgency`, 'must be "urgent" or "normal"')
              }
              if (!isString(esc.context)) addError(`${ep}.context`, 'must be a string')
            })
          }
          break

        case 'summary-split':
          if (!isNonEmptyString(slide.leftTitle)) addError(`${sp}.leftTitle`, 'must be a non-empty string')
          if (!Array.isArray(slide.leftPoints) || slide.leftPoints.some(p => !isString(p))) {
            addError(`${sp}.leftPoints`, 'must be an array of strings')
          }
          if (!isNonEmptyString(slide.rightTitle)) addError(`${sp}.rightTitle`, 'must be a non-empty string')
          if (!Array.isArray(slide.rightPoints) || slide.rightPoints.some(p => !isString(p))) {
            addError(`${sp}.rightPoints`, 'must be an array of strings')
          }
          if (slide.aiObservation !== undefined && !isString(slide.aiObservation)) {
            addError(`${sp}.aiObservation`, 'must be a string when provided')
          }
          if (slide.callout !== undefined && !isString(slide.callout)) {
            addError(`${sp}.callout`, 'must be a string when provided')
          }
          break

        default:
          addError(`${sp}.type`, `unsupported slide kind "${String(slide.type)}"`)
      }
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors }
  }

  return { valid: true, deck: input as unknown as DeckDocument, errors: [] }
}

function normalizeSlide(raw: unknown, usedIds: Set<string>): DeckSlide {
  const src = isPlainRecord(raw) ? raw : {}
  const nestedData = isPlainRecord(src.data) ? src.data : {}
  const merged: Record<string, unknown> = { ...nestedData, ...src }

  const kind: SlideKind = SLIDE_KINDS.includes(merged.type as SlideKind)
    ? (merged.type as SlideKind)
    : 'summary-split'
  const template = createEmptySlide(kind)

  let id = readNonEmptyString(merged.id, template.id)
  while (usedIds.has(id)) {
    id = nextId(`slide-${kind}`)
  }
  usedIds.add(id)

  const common = {
    id,
    title: readNonEmptyString(merged.title, template.title),
    subtitle: merged.subtitle !== undefined ? readString(merged.subtitle) : template.subtitle,
    notes: merged.notes !== undefined ? readString(merged.notes) : template.notes,
  }

  switch (kind) {
    case 'cover': {
      const t = template as CoverSlide
      const verdictLevel: HealthStatus = HEALTH_STATUSES.includes(merged.verdictLevel as HealthStatus)
        ? (merged.verdictLevel as HealthStatus)
        : t.verdictLevel
      return {
        ...common,
        type: 'cover',
        periodBadge: readNonEmptyString(merged.periodBadge, t.periodBadge),
        department: readString(merged.department, t.department),
        presenter: readString(merged.presenter, t.presenter),
        verdictLabel: readNonEmptyString(merged.verdictLabel, HEALTH_STATUS_META[verdictLevel].label),
        verdictLevel,
        highlights: readStringArray(merged.highlights, t.highlights),
        dataSourceNote: readString(merged.dataSourceNote, t.dataSourceNote),
      }
    }
    case 'kpi-grid': {
      const t = template as KpiGridSlide
      const rawMetrics = Array.isArray(merged.metrics) ? merged.metrics : t.metrics
      const metrics: KpiMetricItem[] = rawMetrics.map((m, idx) => {
        const rec = isPlainRecord(m) ? m : {}
        return {
          id: readNonEmptyString(rec.id, nextId(`kpi-${idx}`)),
          label: readNonEmptyString(rec.label, `核心指标 ${idx + 1}`),
          value: readNonEmptyString(rec.value, '0'),
          ...(rec.unit !== undefined ? { unit: readString(rec.unit) } : {}),
          ...(rec.target !== undefined ? { target: readString(rec.target) } : {}),
          ...(rec.delta !== undefined ? { delta: readString(rec.delta) } : {}),
          trend: KPI_TRENDS.has(String(rec.trend)) ? (rec.trend as KpiTrend) : 'flat',
          tone: KPI_TONES.has(String(rec.tone)) ? (rec.tone as KpiTone) : 'primary',
        }
      })
      return {
        ...common,
        type: 'kpi-grid',
        score: clampPercent(merged.score, t.score),
        scoreLabel: readNonEmptyString(merged.scoreLabel, t.scoreLabel),
        summary: readString(merged.summary, t.summary),
        metrics,
      }
    }
    case 'progress-timeline': {
      const t = template as ProgressTimelineSlide
      const rawMilestones = Array.isArray(merged.milestones) ? merged.milestones : t.milestones
      const milestones: ProgressMilestoneItem[] = rawMilestones.map((ms, idx) => {
        const rec = isPlainRecord(ms) ? ms : {}
        return {
          id: readNonEmptyString(rec.id, nextId(`ms-${idx}`)),
          name: readNonEmptyString(rec.name, `关键里程碑 ${idx + 1}`),
          owner: readString(rec.owner, '待指派'),
          plannedPercent: clampPercent(rec.plannedPercent, 0),
          actualPercent: clampPercent(rec.actualPercent, 0),
          dueDate: readString(rec.dueDate, '待定'),
          status: MILESTONE_STATUSES.has(String(rec.status))
            ? (rec.status as MilestoneStatus)
            : 'on-track',
          ...(rec.note !== undefined ? { note: readString(rec.note) } : {}),
        }
      })
      return {
        ...common,
        type: 'progress-timeline',
        overallPercent: clampPercent(merged.overallPercent, t.overallPercent),
        milestones,
        completedHighlights: readStringArray(merged.completedHighlights, t.completedHighlights),
      }
    }
    case 'risk-matrix': {
      const t = template as RiskMatrixSlide
      const rawItems = Array.isArray(merged.items) ? merged.items : t.items
      const items: RiskMatrixItem[] = rawItems.map((item, idx) => {
        const rec = isPlainRecord(item) ? item : {}
        return {
          id: readNonEmptyString(rec.id, nextId(`risk-${idx}`)),
          severity: RISK_SEVERITIES.has(String(rec.severity))
            ? (rec.severity as RiskSeverity)
            : 'P1',
          domain: readNonEmptyString(rec.domain, '协同'),
          title: readNonEmptyString(rec.title, `待跟踪风险项 ${idx + 1}`),
          impact: readString(rec.impact, ''),
          mitigation: readString(rec.mitigation, ''),
          owner: readString(rec.owner, '待指派'),
          dueDate: readString(rec.dueDate, '待定'),
          status: RISK_STATUSES.has(String(rec.status)) ? (rec.status as RiskStatus) : 'open',
        }
      })
      return {
        ...common,
        type: 'risk-matrix',
        items,
      }
    }
    case 'next-week-plan': {
      const t = template as NextWeekPlanSlide
      const rawPriorities = Array.isArray(merged.priorities) ? merged.priorities : t.priorities
      const priorities: NextWeekPriorityItem[] = rawPriorities.map((prio, idx) => {
        const rec = isPlainRecord(prio) ? prio : {}
        return {
          id: readNonEmptyString(rec.id, nextId(`prio-${idx}`)),
          priority: PLAN_PRIORITIES.has(String(rec.priority))
            ? (rec.priority as PlanPriority)
            : 'medium',
          title: readNonEmptyString(rec.title, `重点任务 ${idx + 1}`),
          owner: readString(rec.owner, '待指派'),
          targetDate: readString(rec.targetDate, '下周五'),
          deliverable: readString(rec.deliverable, '阶段成果'),
        }
      })
      const rawEscalations = Array.isArray(merged.escalations) ? merged.escalations : t.escalations
      const escalations: NextWeekEscalationItem[] = rawEscalations.map((esc, idx) => {
        const rec = isPlainRecord(esc) ? esc : {}
        return {
          id: readNonEmptyString(rec.id, nextId(`esc-${idx}`)),
          title: readNonEmptyString(rec.title, `待协调事项 ${idx + 1}`),
          needFrom: readString(rec.needFrom, '相关协同方'),
          urgency: ESCALATION_URGENCIES.has(String(esc && (esc as Record<string, unknown>).urgency))
            ? (rec.urgency as EscalationUrgency)
            : 'normal',
          context: readString(rec.context, ''),
        }
      })
      return {
        ...common,
        type: 'next-week-plan',
        priorities,
        escalations,
      }
    }
    case 'summary-split': {
      const t = template as SummarySplitSlide
      return {
        ...common,
        type: 'summary-split',
        leftTitle: readNonEmptyString(merged.leftTitle, t.leftTitle),
        leftPoints: readStringArray(merged.leftPoints, t.leftPoints),
        rightTitle: readNonEmptyString(merged.rightTitle, t.rightTitle),
        rightPoints: readStringArray(merged.rightPoints, t.rightPoints),
        ...(merged.aiObservation !== undefined
          ? { aiObservation: readString(merged.aiObservation) }
          : t.aiObservation !== undefined
            ? { aiObservation: t.aiObservation }
            : {}),
        ...(merged.callout !== undefined
          ? { callout: readString(merged.callout) }
          : t.callout !== undefined
            ? { callout: t.callout }
            : {}),
      }
    }
  }
}

/**
 * Coerce partial or untrusted deck data into a valid, normalized `DeckDocument`.
 */
export function normalizeDeck(input: unknown, fallback: Partial<DeckDocument> = {}): DeckDocument {
  const src = isPlainRecord(input) ? input : {}
  const nowIso = new Date().toISOString()
  const healthScore = clampPercent(src.healthScore ?? fallback.healthScore, 80)
  const healthStatus: HealthStatus = HEALTH_STATUSES.includes(src.healthStatus as HealthStatus)
    ? (src.healthStatus as HealthStatus)
    : fallback.healthStatus ?? deriveHealthStatus(healthScore)

  const theme: DeckTheme = DECK_THEMES.includes(src.theme as DeckTheme)
    ? (src.theme as DeckTheme)
    : fallback.theme ?? 'executive-slate'

  const rawProv = isPlainRecord(src.provenance) ? src.provenance : {}
  const provMode: ProvenanceMode = PROVENANCE_MODES.includes(rawProv.mode as ProvenanceMode)
    ? (rawProv.mode as ProvenanceMode)
    : fallback.provenance?.mode ?? 'template-draft'
  const provenance: DeckProvenance = {
    mode: provMode,
    ...(isNonEmptyString(rawProv.syncedAt)
      ? { syncedAt: rawProv.syncedAt }
      : fallback.provenance?.syncedAt
        ? { syncedAt: fallback.provenance.syncedAt }
        : {}),
    note: readNonEmptyString(
      rawProv.note,
      fallback.provenance?.note ?? '可编辑演示文稿草稿（请确认数据来源后再用于正式汇报）。',
    ),
  }

  const usedIds = new Set<string>()
  const rawSlides = Array.isArray(src.slides) && src.slides.length > 0 ? src.slides : fallback.slides
  const slides: DeckSlide[] =
    Array.isArray(rawSlides) && rawSlides.length > 0
      ? rawSlides.map(slide => normalizeSlide(slide, usedIds))
      : [createEmptySlide('cover')]

  return {
    schema: DECK_SCHEMA_VERSION,
    id: readNonEmptyString(src.id, fallback.id ?? nextId('deck')),
    pluginId: readNonEmptyString(src.pluginId, fallback.pluginId ?? '@bimcc/plugin-weekly-report'),
    title: readNonEmptyString(src.title, fallback.title ?? '工程周度执行汇报'),
    subtitle: readString(src.subtitle, fallback.subtitle ?? '项目执行态势、风险矩阵与下周计划'),
    period: readNonEmptyString(src.period, fallback.period ?? '本周'),
    workspaceName: readNonEmptyString(src.workspaceName, fallback.workspaceName ?? '默认工程工作空间'),
    author: readNonEmptyString(src.author, fallback.author ?? '项目负责人'),
    healthStatus,
    healthScore,
    provenance,
    theme,
    updatedAt: readNonEmptyString(src.updatedAt, fallback.updatedAt ?? nowIso),
    slides,
  }
}
