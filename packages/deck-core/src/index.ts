export {
  DECK_SCHEMA_VERSION,
  DECK_THEMES,
  DECK_THEME_META,
  HEALTH_STATUSES,
  HEALTH_STATUS_META,
  PROVENANCE_MODES,
  PROVENANCE_MODE_META,
  SLIDE_KINDS,
  SLIDE_KIND_META,
  createEmptySlide,
  deriveHealthStatus,
  normalizeDeck,
  validateDeck,
} from './schema.ts'

export type {
  BaseDeckSlide,
  CoverSlide,
  DeckDocument,
  DeckProvenance,
  DeckSlide,
  DeckTheme,
  DeckValidationError,
  DeckValidationResult,
  EscalationUrgency,
  HealthStatus,
  KpiGridSlide,
  KpiMetricItem,
  KpiTone,
  KpiTrend,
  MilestoneStatus,
  NextWeekEscalationItem,
  NextWeekPlanSlide,
  NextWeekPriorityItem,
  PlanPriority,
  ProgressMilestoneItem,
  ProgressTimelineSlide,
  ProvenanceMode,
  RiskMatrixItem,
  RiskMatrixSlide,
  RiskSeverity,
  RiskStatus,
  SlideKind,
  SummarySplitSlide,
} from './schema.ts'

export {
  buildAiPolishPrompt,
  buildMorningBriefFromWorkbench,
  buildWeeklyReportFromWorkbench,
} from './builders.ts'

export type {
  WorkbenchAppItem,
  WorkbenchNotificationItem,
  WorkbenchProjectMetrics,
  WorkbenchRecentItem,
  WorkbenchSummaryInput,
  WorkbenchTodoItem,
} from './builders.ts'

export {
  escapeHtml,
  exportDeckToHtml,
  exportDeckToMarkdown,
} from './exporters.ts'
