import React from 'react'
import {
  buildAiPolishPrompt,
  buildWeeklyReportFromWorkbench,
  normalizeDeck,
  validateDeck,
  type DeckDocument,
  type WorkbenchAppItem,
  type WorkbenchNotificationItem,
  type WorkbenchProjectMetrics,
  type WorkbenchRecentItem,
  type WorkbenchSummaryInput,
  type WorkbenchTodoItem,
} from '@bimcc/fyra-deck-core'
import { DeckStudio } from '@bimcc/fyra-deck-ui'

export const PLUGIN_NAME = '@bimcc/fyra-plugin-weekly-report'
export const PANEL_ID = 'fyra-scenario:weekly-report'
export const STORAGE_KEY = 'fyrax:weekly-report:decks:v1'
export const API_BASE = '/api/fyra-weekly-report'
export const LOCALE_NS = 'bimccWeeklyReport'

const FETCH_TIMEOUT_MS = 4000
const AUTOSAVE_DEBOUNCE_MS = 450

const LOCALE_ZH: Record<string, string> = {
  'sidebar.title': '工程周报',
  'sidebar.tooltip': '打开工程周报 PPT 汇报演播室',
  'status.loadedHost': '已连接本地周报存储服务',
  'status.loadedLocal': '离线本地模式（自动保存至浏览器工作区）',
  'status.syncedLive': '已同步工作台实绩数据，未接入维度保持可编辑标注',
  'status.syncedDraft': '已同步工作空间信息（未拉取到实时待办/预警接口，保留可编辑模板草稿）',
  'status.aiDispatched': '已将润色提示词发送至 FyraX AI 助手，请查看对话侧栏或粘贴使用',
  'status.createdDeck': '已创建本周工程周报演示文稿',
  'status.saved': '已自动保存',
  'status.deletedDeck': '已删除选定周报文稿',
}

const LOCALE_EN: Record<string, string> = {
  'sidebar.title': 'Weekly Report',
  'sidebar.tooltip': 'Open Engineering Weekly Report PPT Studio',
  'status.loadedHost': 'Connected to local profile deck storage',
  'status.loadedLocal': 'Offline local mode (auto-saved to browser workspace)',
  'status.syncedLive': 'Synced live workbench signals; unlinked dimensions remain editable',
  'status.syncedDraft': 'Synced workspace identity (no live workbench feed available; kept as editable template draft)',
  'status.aiDispatched': 'Polish prompt sent to FyraX AI Assistant (also copied to clipboard as fallback)',
  'status.createdDeck': 'Created new weekly engineering report deck',
  'status.saved': 'Auto-saved',
  'status.deletedDeck': 'Deleted selected weekly report deck',
}

interface FyraxAccountMetadata {
  signedIn: boolean
  workspaceName?: string
  department?: string
  userName?: string
  origin?: string
}

interface SlotRegistryLike {
  inject?: (slotName: string, callback: () => (() => void) | void) => (() => void) | void
  register?: (
    options: Record<string, unknown>,
    component: React.ComponentType<any>,
  ) => (() => void) | void
}

interface LocaleServiceLike {
  register?: (ns: string, locale: string, dict: Record<string, string>) => (() => void) | void
  bind?: (ns: string) => (key: string, params?: Record<string, unknown>) => string
}

export interface ClientContextLike {
  slots?: SlotRegistryLike
  locale?: LocaleServiceLike
  layout?: unknown
  effect?: (callback: () => (() => void) | void, label?: string) => (() => void) | void
  on?: (event: string, listener: () => void) => (() => void) | void
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readStringField(obj: Record<string, unknown>, keys: readonly string[]): string | undefined {
  for (const key of keys) {
    const val = obj[key]
    if (typeof val === 'string' && val.trim().length > 0) return val.trim()
  }
  return undefined
}

function readNumberField(obj: Record<string, unknown>, keys: readonly string[]): number | undefined {
  for (const key of keys) {
    const val = obj[key]
    if (typeof val === 'number' && Number.isFinite(val)) return val
  }
  return undefined
}

function isSafeHttpOrigin(raw: unknown): raw is string {
  if (typeof raw !== 'string' || raw.trim().length === 0) return false
  try {
    const parsed = new URL(raw.trim())
    return (parsed.protocol === 'https:' || parsed.protocol === 'http:') && !parsed.username && !parsed.password
  } catch {
    return false
  }
}

async function readFyraxAccountMetadata(): Promise<FyraxAccountMetadata> {
  if (typeof window === 'undefined') return { signedIn: false }
  const account = (window as unknown as { fyraxAccount?: Record<string, unknown> }).fyraxAccount
  if (!isRecord(account)) return { signedIn: false }

  let snapshot: unknown = undefined
  try {
    if (typeof account.getSnapshot === 'function') {
      snapshot = await Promise.resolve((account.getSnapshot as () => unknown)())
    } else if (typeof account.getState === 'function') {
      snapshot = await Promise.resolve((account.getState as () => unknown)())
    }
  } catch {
    return { signedIn: false }
  }

  if (!isRecord(snapshot)) return { signedIn: false }

  const user = isRecord(snapshot.user) ? snapshot.user : null
  const activeWorkspaceId = typeof snapshot.activeWorkspaceId === 'string' ? snapshot.activeWorkspaceId : null
  const workspaces = Array.isArray(snapshot.workspaces) ? snapshot.workspaces : []
  let activeWorkspaceName: string | undefined
  for (const ws of workspaces) {
    if (!isRecord(ws)) continue
    if (activeWorkspaceId && ws.id === activeWorkspaceId) {
      activeWorkspaceName = readStringField(ws, ['name', 'code'])
      break
    }
  }
  if (!activeWorkspaceName && isRecord(snapshot.activeWorkspace)) {
    activeWorkspaceName = readStringField(snapshot.activeWorkspace, ['name', 'code'])
  }
  if (!activeWorkspaceName) {
    activeWorkspaceName = readStringField(snapshot, ['workspaceName']) ?? (user ? readStringField(user, ['tenantName']) : undefined)
  }

  const userName =
    (user ? readStringField(user, ['displayName', 'username']) : undefined) ??
    readStringField(snapshot, ['userName', 'displayName'])
  const department = (user ? readStringField(user, ['tenantName']) : undefined) ?? activeWorkspaceName
  const rawOrigin = readStringField(snapshot, ['origin'])
  const origin = isSafeHttpOrigin(rawOrigin) ? rawOrigin.replace(/\/+$/, '') : undefined
  const signedIn = snapshot.status === 'signed-in' || Boolean(userName || activeWorkspaceName)

  return {
    signedIn,
    workspaceName: activeWorkspaceName,
    department,
    userName,
    origin,
  }
}

async function fetchJsonWithTimeout(url: string, init: RequestInit = {}, timeoutMs = FETCH_TIMEOUT_MS): Promise<unknown | null> {
  if (typeof fetch !== 'function') return null
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timer =
    controller && typeof window !== 'undefined'
      ? window.setTimeout(() => controller.abort(), timeoutMs)
      : null
  try {
    const res = await fetch(url, {
      ...init,
      signal: controller ? controller.signal : init.signal,
    })
    if (!res.ok) return null
    return (await res.json()) as unknown
  } catch {
    return null
  } finally {
    if (timer !== null && typeof window !== 'undefined') {
      window.clearTimeout(timer)
    }
  }
}

function extractArray(payload: unknown, keys: readonly string[]): unknown[] {
  if (Array.isArray(payload)) return payload
  if (!isRecord(payload)) return []
  for (const key of keys) {
    if (Array.isArray(payload[key])) return payload[key] as unknown[]
  }
  if (isRecord(payload.data)) {
    for (const key of keys) {
      if (Array.isArray(payload.data[key])) return payload.data[key] as unknown[]
    }
  }
  return []
}

function parseTodos(raw: unknown): WorkbenchTodoItem[] {
  const items = extractArray(raw, ['todos', 'items', 'list', 'records'])
  const out: WorkbenchTodoItem[] = []
  items.forEach((entry, idx) => {
    if (!isRecord(entry)) return
    const title = readStringField(entry, ['title', 'name', 'content', 'subject'])
    if (!title) return
    out.push({
      id: readStringField(entry, ['id', 'taskId']) ?? `todo-${idx + 1}`,
      title,
      status: readStringField(entry, ['status', 'state']),
      priority: readStringField(entry, ['priority', 'level']),
      owner: readStringField(entry, ['owner', 'assignee', 'assigneeName', 'ownerName']),
      dueDate: readStringField(entry, ['dueDate', 'deadline', 'dueAt']),
      domain: readStringField(entry, ['domain', 'category', 'module']),
      plannedPercent: readNumberField(entry, ['plannedPercent', 'plannedProgress']),
      actualPercent: readNumberField(entry, ['actualPercent', 'progress', 'actualProgress']),
      deliverable: readStringField(entry, ['deliverable']),
      note: readStringField(entry, ['note', 'description', 'summary']),
    })
  })
  return out
}

function parseNotifications(raw: unknown): WorkbenchNotificationItem[] {
  const items = extractArray(raw, ['notifications', 'alerts', 'items', 'list'])
  const out: WorkbenchNotificationItem[] = []
  items.forEach((entry, idx) => {
    if (!isRecord(entry)) return
    const title = readStringField(entry, ['title', 'subject', 'message'])
    if (!title) return
    out.push({
      id: readStringField(entry, ['id', 'notificationId']) ?? `notif-${idx + 1}`,
      title,
      body: readStringField(entry, ['body', 'content', 'summary', 'description']),
      level: readStringField(entry, ['level', 'severity', 'priority']),
      domain: readStringField(entry, ['domain', 'category', 'source']),
      owner: readStringField(entry, ['owner', 'senderName', 'assignee']),
      dueDate: readStringField(entry, ['dueDate', 'deadline']),
      createdAt: readStringField(entry, ['createdAt', 'timestamp']),
      read: typeof entry.read === 'boolean' ? entry.read : typeof entry.isRead === 'boolean' ? entry.isRead : undefined,
    })
  })
  return out
}

function parseSummaryExtras(raw: unknown): {
  recentItems: WorkbenchRecentItem[]
  apps: WorkbenchAppItem[]
  projectMetrics?: WorkbenchProjectMetrics
  todos: WorkbenchTodoItem[]
  notifications: WorkbenchNotificationItem[]
} {
  const root = isRecord(raw) && isRecord(raw.data) ? raw.data : isRecord(raw) ? raw : {}
  const recentRaw = extractArray(root, ['recentItems', 'recent', 'activities'])
  const recentItems: WorkbenchRecentItem[] = []
  recentRaw.forEach((entry, idx) => {
    if (!isRecord(entry)) return
    const title = readStringField(entry, ['title', 'name'])
    if (!title) return
    recentItems.push({
      id: readStringField(entry, ['id']) ?? `recent-${idx + 1}`,
      title,
      kind: readStringField(entry, ['kind', 'type']),
      updatedAt: readStringField(entry, ['updatedAt', 'timestamp']),
      owner: readStringField(entry, ['owner', 'author']),
      appName: readStringField(entry, ['appName', 'source']),
      summary: readStringField(entry, ['summary', 'description']),
    })
  })

  const appsRaw = extractArray(root, ['apps', 'applications'])
  const apps: WorkbenchAppItem[] = []
  appsRaw.forEach((entry, idx) => {
    if (!isRecord(entry)) return
    const appName = readStringField(entry, ['name', 'title'])
    if (!appName) return
    apps.push({
      id: readStringField(entry, ['id', 'key']) ?? `app-${idx + 1}`,
      name: appName,
      status: readStringField(entry, ['status', 'availability']),
      category: readStringField(entry, ['category']),
    })
  })

  const metricsSource = isRecord(root.projectMetrics)
    ? root.projectMetrics
    : isRecord(root.metrics)
      ? root.metrics
      : null
  let projectMetrics: WorkbenchProjectMetrics | undefined
  if (metricsSource) {
    const candidate: WorkbenchProjectMetrics = {
      overallProgressPercent: readNumberField(metricsSource, ['overallProgressPercent', 'overallProgress']),
      plannedProgressPercent: readNumberField(metricsSource, ['plannedProgressPercent', 'plannedProgress']),
      safetyIncidents: readNumberField(metricsSource, ['safetyIncidents']),
      qualityPassRate: readNumberField(metricsSource, ['qualityPassRate']),
      costVariancePercent: readNumberField(metricsSource, ['costVariancePercent']),
      activeMilestones: readNumberField(metricsSource, ['activeMilestones']),
      completedMilestones: readNumberField(metricsSource, ['completedMilestones']),
    }
    if (Object.values(candidate).some(v => v !== undefined)) {
      projectMetrics = candidate
    }
  }

  return {
    recentItems,
    apps,
    projectMetrics,
    todos: parseTodos(root),
    notifications: parseNotifications(root),
  }
}

function readLocalDecks(): DeckDocument[] {
  if (typeof window === 'undefined' || !window.localStorage) return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    const result: DeckDocument[] = []
    for (const item of parsed) {
      const check = validateDeck(item)
      result.push(
        check.valid
          ? check.deck
          : normalizeDeck(item, { pluginId: PLUGIN_NAME, theme: 'executive-slate' }),
      )
    }
    return result
  } catch {
    return []
  }
}

function writeLocalDecks(decks: DeckDocument[]): void {
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(decks))
  } catch {
    // Quota or private browsing restrictions; ignore gracefully.
  }
}

function createInitialDeck(meta?: FyraxAccountMetadata): DeckDocument {
  return buildWeeklyReportFromWorkbench({
    pluginId: PLUGIN_NAME,
    theme: 'executive-slate',
    workspaceName: meta?.workspaceName,
    department: meta?.department,
    userName: meta?.userName,
  })
}

/**
 * Crisp 18x18 currentColor presentation-slide icon for the FyraX sidebar rail.
 */
export function WeeklyReportSidebarIcon({ size = 18 }: { size?: number; active?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      data-fyrax-weekly-report-icon=""
    >
      <rect x="3" y="4" width="18" height="12.5" rx="2.2" />
      <path d="M12 16.5V20.5" />
      <path d="M8.5 20.5H15.5" />
      <path d="M7.5 12.2L10.3 9.4L12.7 11.4L16.5 7.6" />
      <path d="M14.2 7.6H16.5V9.9" />
    </svg>
  )
}

/**
 * Full-canvas Engineering Weekly Report PPT Studio panel rendered in `main` slot.
 */
export function WeeklyReportWorkspace() {
  const [decks, setDecks] = React.useState<DeckDocument[]>(() => {
    const cached = readLocalDecks()
    return cached.length > 0 ? cached : [createInitialDeck()]
  })
  const [activeDeckId, setActiveDeckId] = React.useState<string | undefined>(() => {
    const cached = readLocalDecks()
    return cached[0]?.id
  })
  const [syncing, setSyncing] = React.useState<boolean>(false)
  const [aiPolishing, setAiPolishing] = React.useState<boolean>(false)
  const [statusBanner, setStatusBanner] = React.useState<string | null>(null)

  const saveTimerRef = React.useRef<number | null>(null)
  const bannerTimerRef = React.useRef<number | null>(null)
  const hostReachableRef = React.useRef<boolean>(false)

  const setTransientBanner = React.useCallback((message: string, durationMs = 5000) => {
    setStatusBanner(message)
    if (typeof window === 'undefined') return
    if (bannerTimerRef.current !== null) {
      window.clearTimeout(bannerTimerRef.current)
    }
    bannerTimerRef.current = window.setTimeout(() => {
      setStatusBanner(null)
      bannerTimerRef.current = null
    }, durationMs)
  }, [])

  React.useEffect(() => {
    return () => {
      if (typeof window !== 'undefined') {
        if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current)
        if (bannerTimerRef.current !== null) window.clearTimeout(bannerTimerRef.current)
      }
    }
  }, [])

  // Initial hydration from Host API + window.fyraxAccount metadata (never blank).
  React.useEffect(() => {
    let cancelled = false

    const hydrate = async () => {
      const [meta, hostResp] = await Promise.all([
        readFyraxAccountMetadata(),
        fetchJsonWithTimeout(`${API_BASE}/decks`, { method: 'GET' }),
      ])
      if (cancelled) return

      if (isRecord(hostResp) && Array.isArray(hostResp.decks) && hostResp.decks.length > 0) {
        const normalized: DeckDocument[] = hostResp.decks.map(item => {
          const check = validateDeck(item)
          return check.valid
            ? check.deck
            : normalizeDeck(item, { pluginId: PLUGIN_NAME, theme: 'executive-slate' })
        })
        hostReachableRef.current = true
        setDecks(normalized)
        setActiveDeckId(prev => (prev && normalized.some(d => d.id === prev) ? prev : normalized[0]?.id))
        writeLocalDecks(normalized)
        return
      }

      // Host unreachable or empty: enrich untouched template draft with real signed-in workspace identity.
      if (meta.workspaceName || meta.userName) {
        setDecks(prev => {
          if (prev.length === 1 && prev[0].provenance.mode === 'template-draft' && prev[0].workspaceName === '工程项目协同工作空间') {
            const enriched = createInitialDeck(meta)
            enriched.id = prev[0].id
            writeLocalDecks([enriched])
            return [enriched]
          }
          return prev
        })
      }
    }

    void hydrate()
    return () => {
      cancelled = true
    }
  }, [])

  // Softly refresh from Host API when window regains focus (reflects AI Agent edits immediately).
  React.useEffect(() => {
    if (typeof window === 'undefined') return
    const handleFocus = () => {
      if (!hostReachableRef.current || saveTimerRef.current !== null) return
      void fetchJsonWithTimeout(`${API_BASE}/decks`, { method: 'GET' }).then(hostResp => {
        if (!isRecord(hostResp) || !Array.isArray(hostResp.decks) || hostResp.decks.length === 0) return
        const normalized: DeckDocument[] = hostResp.decks.map(item => {
          const check = validateDeck(item)
          return check.valid
            ? check.deck
            : normalizeDeck(item, { pluginId: PLUGIN_NAME, theme: 'executive-slate' })
        })
        setDecks(normalized)
        writeLocalDecks(normalized)
      })
    }
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [])

  const persistDeckToHost = React.useCallback((deck: DeckDocument) => {
    void fetchJsonWithTimeout(`${API_BASE}/decks/save`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ deck }),
    }).then(resp => {
      if (isRecord(resp) && resp.ok === true) {
        hostReachableRef.current = true
      }
    })
  }, [])

  const handleChangeDeck = React.useCallback(
    (nextDeck: DeckDocument) => {
      setDecks(prev => {
        const updated = prev.some(d => d.id === nextDeck.id)
          ? prev.map(d => (d.id === nextDeck.id ? nextDeck : d))
          : [nextDeck, ...prev]
        writeLocalDecks(updated)
        return updated
      })

      if (typeof window !== 'undefined') {
        if (saveTimerRef.current !== null) {
          window.clearTimeout(saveTimerRef.current)
        }
        saveTimerRef.current = window.setTimeout(() => {
          saveTimerRef.current = null
          persistDeckToHost(nextDeck)
        }, AUTOSAVE_DEBOUNCE_MS)
      }
    },
    [persistDeckToHost],
  )

  const handleCreateDeck = React.useCallback(() => {
    void readFyraxAccountMetadata().then(meta => {
      const fresh = createInitialDeck(meta)
      setDecks(prev => {
        const next = [fresh, ...prev]
        writeLocalDecks(next)
        return next
      })
      setActiveDeckId(fresh.id)
      persistDeckToHost(fresh)
      setTransientBanner(LOCALE_ZH['status.createdDeck'])
    })
  }, [persistDeckToHost, setTransientBanner])

  const handleDeleteDeck = React.useCallback(
    (deckId: string) => {
      setDecks(prev => {
        const remaining = prev.filter(d => d.id !== deckId)
        const next = remaining.length > 0 ? remaining : [createInitialDeck()]
        writeLocalDecks(next)
        setActiveDeckId(curr => (curr === deckId ? next[0]?.id : curr))
        return next
      })
      void fetchJsonWithTimeout(`${API_BASE}/decks/delete`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id: deckId }),
      })
      setTransientBanner(LOCALE_ZH['status.deletedDeck'])
    },
    [setTransientBanner],
  )

  const handleSyncWorkbench = React.useCallback(async () => {
    setSyncing(true)
    try {
      const meta = await readFyraxAccountMetadata()
      let todos: WorkbenchTodoItem[] = []
      let notifications: WorkbenchNotificationItem[] = []
      let recentItems: WorkbenchRecentItem[] = []
      let apps: WorkbenchAppItem[] = []
      let projectMetrics: WorkbenchProjectMetrics | undefined

      if (meta.origin) {
        const reqInit: RequestInit = { method: 'GET', credentials: 'include' }
        const [summaryRaw, todosRaw, notifsRaw] = await Promise.all([
          fetchJsonWithTimeout(`${meta.origin}/api/v1/me/workbench/summary`, reqInit),
          fetchJsonWithTimeout(`${meta.origin}/api/v1/me/workbench/todos`, reqInit),
          fetchJsonWithTimeout(`${meta.origin}/api/v1/me/workbench/notifications`, reqInit),
        ])
        const summaryExtras = parseSummaryExtras(summaryRaw)
        todos = parseTodos(todosRaw)
        if (todos.length === 0) todos = summaryExtras.todos
        notifications = parseNotifications(notifsRaw)
        if (notifications.length === 0) notifications = summaryExtras.notifications
        recentItems = summaryExtras.recentItems
        apps = summaryExtras.apps
        projectMetrics = summaryExtras.projectMetrics
      }

      const hasLiveSignals =
        todos.length > 0 ||
        notifications.length > 0 ||
        recentItems.length > 0 ||
        apps.length > 0 ||
        projectMetrics !== undefined

      const summaryInput: WorkbenchSummaryInput = {
        pluginId: PLUGIN_NAME,
        workspaceName: meta.workspaceName,
        department: meta.department,
        userName: meta.userName,
        theme: decks.find(d => d.id === activeDeckId)?.theme ?? 'executive-slate',
        ...(hasLiveSignals
          ? {
              syncedAt: new Date().toISOString(),
              todos,
              notifications,
              recentItems,
              apps,
              projectMetrics,
            }
          : {}),
      }

      const hostResp = await fetchJsonWithTimeout(`${API_BASE}/decks/generate`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(summaryInput),
      })

      let generated: DeckDocument
      if (isRecord(hostResp) && hostResp.ok === true && isRecord(hostResp.deck)) {
        const check = validateDeck(hostResp.deck)
        generated = check.valid
          ? check.deck
          : buildWeeklyReportFromWorkbench(summaryInput)
        hostReachableRef.current = true
      } else {
        generated = buildWeeklyReportFromWorkbench(summaryInput)
        persistDeckToHost(generated)
      }

      setDecks(prev => {
        const next = [generated, ...prev.filter(d => d.id !== generated.id)]
        writeLocalDecks(next)
        return next
      })
      setActiveDeckId(generated.id)

      if (hasLiveSignals) {
        setTransientBanner(
          `已同步工作台实绩：${todos.length} 项待办、${notifications.length} 条预警通知（未接入维度保持可编辑标注）`,
          6500,
        )
      } else if (meta.workspaceName || meta.userName) {
        setTransientBanner(
          `已识别工作空间「${meta.workspaceName ?? '默认工作空间'}」${meta.userName ? `（${meta.userName}）` : ''}，未获取到实时工作台接口，已生成诚实标注的可编辑模板草稿`,
          6500,
        )
      } else {
        setTransientBanner(LOCALE_ZH['status.syncedDraft'], 6500)
      }
    } finally {
      setSyncing(false)
    }
  }, [activeDeckId, decks, persistDeckToHost, setTransientBanner])

  const handleAiPolish = React.useCallback(
    async (deck: DeckDocument, slideId?: string, prebuiltPrompt?: string) => {
      setAiPolishing(true)
      try {
        const prompt = prebuiltPrompt || buildAiPolishPrompt(deck, slideId)
        if (typeof window !== 'undefined' && typeof CustomEvent === 'function') {
          window.dispatchEvent(
            new CustomEvent('fyrax:activate-ai-assistant', {
              detail: {
                prompt,
                source: 'weekly-report',
                deckId: deck.id,
                slideId,
              },
            }),
          )
        }
        try {
          if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            await navigator.clipboard.writeText(prompt)
          }
        } catch {
          // Clipboard permission may be restricted; CustomEvent already dispatched.
        }
        setTransientBanner(LOCALE_ZH['status.aiDispatched'], 6000)
      } finally {
        setAiPolishing(false)
      }
    },
    [setTransientBanner],
  )

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <DeckStudio
        decks={decks}
        activeDeckId={activeDeckId}
        onSelectDeck={setActiveDeckId}
        onChangeDeck={handleChangeDeck}
        onCreateDeck={handleCreateDeck}
        onDeleteDeck={handleDeleteDeck}
        onSyncWorkbench={handleSyncWorkbench}
        syncing={syncing}
        onAiPolish={handleAiPolish}
        aiPolishing={aiPolishing}
        statusBanner={statusBanner}
      />
    </div>
  )
}

function registerSlotCleanly(
  slots: SlotRegistryLike | undefined,
  slotName: string,
  options: Record<string, unknown>,
  component: React.ComponentType<any>,
  disposers: Array<() => void>,
): void {
  if (!slots) return
  if (typeof slots.inject === 'function' && typeof slots.register === 'function') {
    const disposeInject = slots.inject(slotName, () => {
      const disposeReg = slots.register!(options, component)
      if (typeof disposeReg === 'function') {
        disposers.push(disposeReg)
        return disposeReg
      }
      return undefined
    })
    if (typeof disposeInject === 'function') {
      disposers.push(disposeInject)
    }
    return
  }
  if (typeof slots.register === 'function') {
    const disposeReg = slots.register(options, component)
    if (typeof disposeReg === 'function') {
      disposers.push(disposeReg)
    }
  }
}

/**
 * DSH 0.3.0-rc.2 client plugin factory invoked by `window.__ModuleLoader__.load`.
 */
export function createClientPlugin() {
  return {
    name: PLUGIN_NAME,
    inject: ['slots', 'layout', 'locale'],
    apply(ctx: ClientContextLike): () => void {
      const disposers: Array<() => void> = []
      let disposed = false
      const disposeAll = (): void => {
        if (disposed) return
        disposed = true
        while (disposers.length > 0) {
          const fn = disposers.pop()
          if (!fn) continue
          try {
            fn()
          } catch {
            // Ensure remaining slot/locale disposers always execute.
          }
        }
      }

      if (typeof ctx.locale?.register === 'function') {
        const dZh = ctx.locale.register(LOCALE_NS, 'zh', LOCALE_ZH)
        if (typeof dZh === 'function') disposers.push(dZh)
        const dEn = ctx.locale.register(LOCALE_NS, 'en', LOCALE_EN)
        if (typeof dEn === 'function') disposers.push(dEn)
      }

      const boundT = typeof ctx.locale?.bind === 'function' ? ctx.locale.bind(LOCALE_NS) : null
      const t = (key: string, fallback: string): string => {
        if (!boundT) return fallback
        try {
          const resolved = boundT(key)
          return typeof resolved === 'string' && resolved.trim().length > 0 && resolved !== key
            ? resolved
            : fallback
        } catch {
          return fallback
        }
      }

      registerSlotCleanly(
        ctx.slots,
        'sidebar.panellist',
        {
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: -8,
          label: () => t('sidebar.title', '工程周报'),
          locale: LOCALE_NS,
        },
        WeeklyReportSidebarIcon,
        disposers,
      )

      registerSlotCleanly(
        ctx.slots,
        'main',
        {
          name: 'main',
          key: PANEL_ID,
          locale: LOCALE_NS,
        },
        WeeklyReportWorkspace,
        disposers,
      )

      if (typeof ctx.on === 'function') {
        ctx.on('dispose', disposeAll)
      }

      return disposeAll
    },
  }
}

export default createClientPlugin
