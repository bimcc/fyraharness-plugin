import { randomBytes } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { isAbsolute, join, relative, resolve } from 'node:path'
import {
  DECK_THEMES,
  buildMorningBriefFromWorkbench,
  exportDeckToHtml,
  exportDeckToMarkdown,
  normalizeDeck,
  validateDeck,
  type DeckDocument,
  type DeckTheme,
  type WorkbenchSummaryInput,
} from '@bimcc/fyra-deck-core'

export const name = 'bimcc-morning-brief'
export const inject: string[] = []

export const PLUGIN_PACKAGE_NAME = '@bimcc/fyra-plugin-morning-brief'
export const API_PREFIX = '/api/fyra-morning-brief'
const DEFAULT_STORAGE_DIR = '.fyrax/plugins/morning-brief'
const DEFAULT_THEME: DeckTheme = 'blueprint-blue'
const DEFAULT_MAX_DECKS = 60
const MAX_REQUEST_BYTES = 2 * 1024 * 1024
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

export interface MorningBriefHostConfig {
  storageDir?: string
  defaultTheme?: DeckTheme
  maxDecks?: number
}

interface ProfileContextLike {
  dir?: string
}

interface FetchRouteRegistration {
  path: string
  methods: string[]
  requestBody: 'buffered'
  fetch: (request: Request) => Promise<Response>
}

interface ConnectionServiceLike {
  fetch?: {
    register?: (route: FetchRouteRegistration) => (() => void | Promise<void>) | void
  }
}

interface FallbackServerLike {
  register?: (route: {
    method?: string
    methods?: string[]
    path: string
    handler: (request: Request) => Promise<Response>
  }) => (() => void) | void
  get?: (path: string, handler: (request: Request) => Promise<Response>) => (() => void) | void
  post?: (path: string, handler: (request: Request) => Promise<Response>) => (() => void) | void
}

interface ToolDefinitionLike {
  name: string
  description: string
  parameters: Record<string, unknown>
  output: {
    schema: Record<string, unknown>
    render: (args: unknown, value: unknown) => Array<{ type: 'text'; text: string }>
  }
  host?: 'independent'
  isConcurrencySafe?: (args: unknown) => boolean
  execute: (args: unknown, exec?: unknown) => Promise<unknown>
}

interface ToolRegistryLike {
  register?: (tool: ToolDefinitionLike) => (() => void) | void
}

export interface HostContextLike {
  get?: (key: string) => unknown
  inject?: (deps: string[], callback: (scope: HostContextLike) => unknown) => (() => void) | void
  effect?: (callback: () => (() => void | Promise<void>) | void, label?: string) => (() => void) | void
  on?: (event: string, listener: () => void) => (() => void) | void
  connection?: ConnectionServiceLike
  server?: FallbackServerLike
  tools?: ToolRegistryLike
  profileContext?: ProfileContextLike
}

interface PersistedBriefFile {
  schema: 'fyra.deck-store.v1'
  plugin: string
  updatedAt: string
  decks: DeckDocument[]
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

function containsForbiddenKey(value: unknown, seen = new Set<unknown>()): boolean {
  if (typeof value !== 'object' || value === null) return false
  if (seen.has(value)) return true
  seen.add(value)
  try {
    if (Array.isArray(value)) {
      return value.some(item => containsForbiddenKey(item, seen))
    }
    for (const key of Object.keys(value)) {
      if (FORBIDDEN_KEYS.has(key)) return true
      if (containsForbiddenKey((value as Record<string, unknown>)[key], seen)) return true
    }
    return false
  } finally {
    seen.delete(value)
  }
}

function cloneDeck(deck: DeckDocument): DeckDocument {
  return JSON.parse(JSON.stringify(deck)) as DeckDocument
}

function normalizeTheme(theme: unknown, fallback: DeckTheme): DeckTheme {
  return typeof theme === 'string' && DECK_THEMES.includes(theme as DeckTheme)
    ? (theme as DeckTheme)
    : fallback
}

function clampMaxDecks(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback
  return Math.max(1, Math.min(500, Math.floor(value)))
}

function sanitizeExportFilename(title: string, ext: string): string {
  const cleaned = title.replace(/[<>:"/\\|?*\x00-\x1f]/g, '-').trim()
  const base = cleaned.length > 0 ? cleaned.slice(0, 72) : 'daily-morning-brief'
  return `${base}.${ext}`
}

/**
 * Resolve `storageDir` strictly inside `profileDir` with fail-closed traversal checks.
 */
export function resolveSafeStorageDir(profileDir: string | undefined, storageDir: string): string | null {
  if (typeof profileDir !== 'string' || profileDir.trim().length === 0) {
    return null
  }
  const normalizedRel = storageDir.trim()
  if (normalizedRel.length === 0) {
    throw new Error(`${name}: storageDir must be a non-empty relative path`)
  }
  if (normalizedRel.includes('\0')) {
    throw new Error(`${name}: storageDir contains forbidden null byte`)
  }
  if (isAbsolute(normalizedRel) || /^[a-zA-Z]:[\\/]?/.test(normalizedRel) || normalizedRel.startsWith('\\\\') || normalizedRel.startsWith('/')) {
    throw new Error(`${name}: storageDir must be relative to the profile directory (received "${storageDir}")`)
  }

  const rootDir = resolve(profileDir)
  const candidate = resolve(rootDir, normalizedRel)
  const rel = relative(rootDir, candidate)
  if (rel === '' || rel === '..' || rel.startsWith(`..${join('a', 'b').slice(1, 2)}`) || rel.startsWith('../') || rel.startsWith('..\\') || isAbsolute(rel)) {
    throw new Error(`${name}: storageDir "${storageDir}" escapes profile root "${rootDir}"`)
  }
  return candidate
}

/**
 * Profile-scoped atomic JSON deck store for Daily Morning Brief decks.
 */
export class MorningBriefHostStore {
  readonly persistenceDir: string | null
  readonly storeFilePath: string | null
  readonly defaultTheme: DeckTheme
  readonly maxDecks: number
  private decks: DeckDocument[] = []
  private initialized = false

  constructor(options: {
    profileDir?: string
    storageDir?: string
    defaultTheme?: DeckTheme
    maxDecks?: number
  } = {}) {
    this.defaultTheme = normalizeTheme(options.defaultTheme, DEFAULT_THEME)
    this.maxDecks = clampMaxDecks(options.maxDecks, DEFAULT_MAX_DECKS)
    const relStorageDir = options.storageDir ?? DEFAULT_STORAGE_DIR
    this.persistenceDir = resolveSafeStorageDir(options.profileDir, relStorageDir)
    this.storeFilePath = this.persistenceDir ? join(this.persistenceDir, 'decks.json') : null
  }

  private ensureInitialized(): void {
    if (this.initialized) return
    this.initialized = true

    if (this.storeFilePath && existsSync(this.storeFilePath)) {
      try {
        const raw = readFileSync(this.storeFilePath, 'utf8')
        const parsed = JSON.parse(raw) as unknown
        const rawList = Array.isArray(parsed)
          ? parsed
          : isPlainRecord(parsed) && Array.isArray(parsed.decks)
            ? parsed.decks
            : []
        const loaded: DeckDocument[] = []
        const seenIds = new Set<string>()
        for (const item of rawList) {
          if (containsForbiddenKey(item)) continue
          const check = validateDeck(item)
          const normalized = check.valid
            ? cloneDeck(check.deck)
            : normalizeDeck(item, { pluginId: PLUGIN_PACKAGE_NAME, theme: this.defaultTheme })
          if (seenIds.has(normalized.id)) continue
          seenIds.add(normalized.id)
          loaded.push(normalized)
        }
        this.decks = this.sortAndTrim(loaded)
      } catch {
        this.decks = []
      }
    }

    if (this.decks.length === 0) {
      const seed = buildMorningBriefFromWorkbench({
        id: 'brief-initial-draft',
        pluginId: PLUGIN_PACKAGE_NAME,
        theme: this.defaultTheme,
      })
      this.decks = [seed]
      this.persist()
    }
  }

  private sortAndTrim(list: DeckDocument[]): DeckDocument[] {
    const sorted = [...list].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    return sorted.slice(0, this.maxDecks)
  }

  private persist(): void {
    if (!this.persistenceDir || !this.storeFilePath) return
    mkdirSync(this.persistenceDir, { recursive: true })
    const payload: PersistedBriefFile = {
      schema: 'fyra.deck-store.v1',
      plugin: PLUGIN_PACKAGE_NAME,
      updatedAt: new Date().toISOString(),
      decks: this.decks,
    }
    const serialized = `${JSON.stringify(payload, null, 2)}\n`
    const tmpPath = `${this.storeFilePath}.${Date.now().toString(36)}.${randomBytes(6).toString('hex')}.tmp`
    try {
      writeFileSync(tmpPath, serialized, 'utf8')
      renameSync(tmpPath, this.storeFilePath)
    } catch (error) {
      try {
        if (existsSync(tmpPath)) rmSync(tmpPath, { force: true })
      } catch {
        // Best-effort temp cleanup.
      }
      throw error
    }
  }

  list(): DeckDocument[] {
    this.ensureInitialized()
    return this.decks.map(cloneDeck)
  }

  get(deckId?: string): DeckDocument | null {
    this.ensureInitialized()
    if (!deckId || deckId.trim().length === 0) {
      return this.decks[0] ? cloneDeck(this.decks[0]) : null
    }
    const found = this.decks.find(d => d.id === deckId)
    return found ? cloneDeck(found) : null
  }

  save(candidate: unknown): { ok: true; deck: DeckDocument; decks: DeckDocument[] } | { ok: false; errors: Array<{ path: string; message: string }> } {
    this.ensureInitialized()
    if (containsForbiddenKey(candidate)) {
      return { ok: false, errors: [{ path: '$', message: 'Forbidden prototype-pollution key detected' }] }
    }
    const validation = validateDeck(candidate)
    if (!validation.valid) {
      return { ok: false, errors: validation.errors }
    }
    const nextDeck: DeckDocument = {
      ...cloneDeck(validation.deck),
      pluginId: validation.deck.pluginId || PLUGIN_PACKAGE_NAME,
      updatedAt: validation.deck.updatedAt || new Date().toISOString(),
    }
    const remaining = this.decks.filter(d => d.id !== nextDeck.id)
    this.decks = this.sortAndTrim([nextDeck, ...remaining])
    this.persist()
    return { ok: true, deck: cloneDeck(nextDeck), decks: this.list() }
  }

  delete(deckId: string): { deleted: boolean; decks: DeckDocument[] } {
    this.ensureInitialized()
    const before = this.decks.length
    this.decks = this.decks.filter(d => d.id !== deckId)
    const deleted = this.decks.length !== before
    if (deleted) {
      this.persist()
    }
    return { deleted, decks: this.list() }
  }

  generate(input: WorkbenchSummaryInput = {}): { deck: DeckDocument; decks: DeckDocument[] } {
    this.ensureInitialized()
    const built = buildMorningBriefFromWorkbench({
      ...input,
      pluginId: PLUGIN_PACKAGE_NAME,
      theme: normalizeTheme(input.theme, this.defaultTheme),
    })
    const saved = this.save(built)
    if (!saved.ok) {
      const normalized = normalizeDeck(built, {
        pluginId: PLUGIN_PACKAGE_NAME,
        theme: this.defaultTheme,
      })
      const remaining = this.decks.filter(d => d.id !== normalized.id)
      this.decks = this.sortAndTrim([normalized, ...remaining])
      this.persist()
      return { deck: cloneDeck(normalized), decks: this.list() }
    }
    return { deck: saved.deck, decks: saved.decks }
  }

  exportDeck(
    deckId: string | undefined,
    format: 'html' | 'markdown' = 'html',
  ): { deck: DeckDocument; format: 'html' | 'markdown'; contentType: string; filename: string; content: string } | null {
    const deck = this.get(deckId)
    if (!deck) return null
    if (format === 'markdown') {
      return {
        deck,
        format: 'markdown',
        contentType: 'text/markdown; charset=utf-8',
        filename: sanitizeExportFilename(deck.title, 'md'),
        content: exportDeckToMarkdown(deck),
      }
    }
    return {
      deck,
      format: 'html',
      contentType: 'text/html; charset=utf-8',
      filename: sanitizeExportFilename(deck.title, 'html'),
      content: exportDeckToHtml(deck),
    }
  }
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  })
}

async function readJsonBody(request: Request): Promise<{ ok: true; data: unknown } | { ok: false; response: Response }> {
  let rawText: string
  try {
    rawText = await request.text()
  } catch {
    return { ok: false, response: jsonResponse({ ok: false, error: 'Unable to read request body' }, 400) }
  }
  if (new TextEncoder().encode(rawText).byteLength > MAX_REQUEST_BYTES) {
    return { ok: false, response: jsonResponse({ ok: false, error: 'Request payload exceeds 2 MiB limit' }, 413) }
  }
  if (rawText.trim().length === 0) {
    return { ok: true, data: {} }
  }
  try {
    const parsed = JSON.parse(rawText) as unknown
    if (containsForbiddenKey(parsed)) {
      return { ok: false, response: jsonResponse({ ok: false, error: 'Forbidden key detected in JSON body' }, 400) }
    }
    return { ok: true, data: parsed }
  } catch {
    return { ok: false, response: jsonResponse({ ok: false, error: 'Malformed JSON body' }, 400) }
  }
}

function createRouteSpecs(store: MorningBriefHostStore): FetchRouteRegistration[] {
  return [
    {
      path: `${API_PREFIX}/decks`,
      methods: ['GET'],
      requestBody: 'buffered',
      fetch: async () => jsonResponse({ ok: true, decks: store.list() }),
    },
    {
      path: `${API_PREFIX}/decks/save`,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: async request => {
        const parsed = await readJsonBody(request)
        if (!parsed.ok) return parsed.response
        const candidate = isPlainRecord(parsed.data) && 'deck' in parsed.data ? parsed.data.deck : parsed.data
        const result = store.save(candidate)
        if (!result.ok) {
          return jsonResponse({ ok: false, error: 'Invalid fyra.deck.v1 deck payload', details: result.errors }, 400)
        }
        return jsonResponse({ ok: true, deck: result.deck, decks: result.decks })
      },
    },
    {
      path: `${API_PREFIX}/decks/delete`,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: async request => {
        const parsed = await readJsonBody(request)
        if (!parsed.ok) return parsed.response
        const id = isPlainRecord(parsed.data) && typeof parsed.data.id === 'string' ? parsed.data.id.trim() : ''
        if (id.length === 0) {
          return jsonResponse({ ok: false, error: 'Missing required string field "id"' }, 400)
        }
        const result = store.delete(id)
        return jsonResponse({ ok: true, deleted: result.deleted, decks: result.decks })
      },
    },
    {
      path: `${API_PREFIX}/decks/generate`,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: async request => {
        const parsed = await readJsonBody(request)
        if (!parsed.ok) return parsed.response
        const rawInput =
          isPlainRecord(parsed.data) && isPlainRecord(parsed.data.input)
            ? (parsed.data.input as WorkbenchSummaryInput)
            : isPlainRecord(parsed.data)
              ? (parsed.data as WorkbenchSummaryInput)
              : {}
        const result = store.generate(rawInput)
        return jsonResponse({ ok: true, deck: result.deck, decks: result.decks })
      },
    },
    {
      path: `${API_PREFIX}/decks/export`,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: async request => {
        const parsed = await readJsonBody(request)
        if (!parsed.ok) return parsed.response
        const body = isPlainRecord(parsed.data) ? parsed.data : {}
        const id = typeof body.id === 'string' && body.id.trim().length > 0 ? body.id.trim() : undefined
        const format = body.format === 'markdown' ? 'markdown' : 'html'
        const exported = store.exportDeck(id, format)
        if (!exported) {
          return jsonResponse({ ok: false, error: 'Requested morning brief deck not found' }, 404)
        }
        return jsonResponse({
          ok: true,
          id: exported.deck.id,
          format: exported.format,
          contentType: exported.contentType,
          filename: exported.filename,
          content: exported.content,
        })
      },
    },
  ]
}

function createAgentTools(store: MorningBriefHostStore): ToolDefinitionLike[] {
  const listTool: ToolDefinitionLike = {
    name: 'morning_brief_list',
    host: 'independent',
    description:
      'List locally saved Daily Morning Brief 3-slide decks (id, title, period, healthScore, provenanceMode, slideCount, updatedAt). Read-only.',
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        limit: {
          type: 'integer',
          description: 'Maximum number of recent briefs to return (defaults to 20).',
        },
      },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        required: ['count', 'decks'],
        properties: {
          count: { type: 'integer' },
          decks: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: [
                'id',
                'title',
                'period',
                'workspaceName',
                'healthStatus',
                'healthScore',
                'provenanceMode',
                'slideCount',
                'updatedAt',
              ],
              properties: {
                id: { type: 'string' },
                title: { type: 'string' },
                period: { type: 'string' },
                workspaceName: { type: 'string' },
                healthStatus: { type: 'string' },
                healthScore: { type: 'integer' },
                provenanceMode: { type: 'string' },
                slideCount: { type: 'integer' },
                updatedAt: { type: 'string' },
              },
            },
          },
        },
      },
      render: (_args, value) => {
        const res = value as { count: number; decks: Array<{ id: string; title: string; period: string; healthScore: number; slideCount: number }> }
        if (res.count === 0) {
          return [{ type: 'text', text: 'No morning brief decks saved yet.' }]
        }
        const lines = res.decks.map(
          d => `- [${d.id}] ${d.title} (${d.period}, ${d.slideCount} slides, readiness ${d.healthScore}/100)`,
        )
        return [{ type: 'text', text: `Saved morning brief decks (${res.count}):\n${lines.join('\n')}` }]
      },
    },
    isConcurrencySafe: () => true,
    execute: async args => {
      const rawLimit = isPlainRecord(args) && typeof args.limit === 'number' ? Math.floor(args.limit) : 20
      const limit = Math.max(1, Math.min(100, Number.isFinite(rawLimit) ? rawLimit : 20))
      const decks = store.list().slice(0, limit).map(d => ({
        id: d.id,
        title: d.title,
        period: d.period,
        workspaceName: d.workspaceName,
        healthStatus: d.healthStatus,
        healthScore: d.healthScore,
        provenanceMode: d.provenance.mode,
        slideCount: d.slides.length,
        updatedAt: d.updatedAt,
      }))
      return { count: decks.length, decks }
    },
  }

  const readTool: ToolDefinitionLike = {
    name: 'morning_brief_read',
    host: 'independent',
    description:
      'Read the full fyra.deck.v1 JSON document of a locally saved Daily Morning Brief deck by deck_id, or the most recent brief when omitted. Read-only.',
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        deck_id: {
          type: 'string',
          description: 'Deck identifier to read. Omit to read the latest saved morning brief.',
        },
      },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        required: ['found', 'deck'],
        properties: {
          found: { type: 'boolean' },
          deck: {
            oneOf: [
              { type: 'object', additionalProperties: true },
              { type: 'null' },
            ],
          },
        },
      },
      render: (_args, value) => {
        const res = value as { found: boolean; deck: DeckDocument | null }
        if (!res.found || !res.deck) {
          return [{ type: 'text', text: 'Morning brief deck not found.' }]
        }
        return [
          {
            type: 'text',
            text: `Morning Brief "${res.deck.title}" (${res.deck.id}, ${res.deck.slides.length} slides):\n${JSON.stringify(res.deck, null, 2)}`,
          },
        ]
      },
    },
    isConcurrencySafe: () => true,
    execute: async args => {
      const deckId = isPlainRecord(args) && typeof args.deck_id === 'string' ? args.deck_id.trim() : undefined
      const deck = store.get(deckId)
      return { found: deck !== null, deck }
    },
  }

  const generateTool: ToolDefinitionLike = {
    name: 'morning_brief_generate',
    host: 'independent',
    description:
      'Generate and locally persist a crisp 3-slide Daily Morning Brief PPT deck from today\'s todos, alerts, and team blockers. Local plugin storage only — never mutates external business systems (canApply: false for external systems).',
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        workspaceName: { type: 'string', description: 'Project or workspace display name.' },
        department: { type: 'string', description: 'Team or department name.' },
        userName: { type: 'string', description: 'Standup facilitator or presenter name.' },
        period: { type: 'string', description: 'Standup date label, e.g. "2026-04-20 晨会".' },
        title: { type: 'string', description: 'Optional custom cover title.' },
        subtitle: { type: 'string', description: 'Optional custom subtitle.' },
        theme: {
          type: 'string',
          enum: ['executive-slate', 'blueprint-blue', 'warm-paper'],
          description: 'Visual presentation theme (defaults to blueprint-blue).',
        },
        todos: {
          type: 'array',
          description: 'Today\'s standup tasks with id, title, status, priority, owner, dueDate.',
          items: { type: 'object', additionalProperties: true },
        },
        notifications: {
          type: 'array',
          description: 'Alerts or blockers with id, title, body, level (P0/P1/P2/critical/warning), domain, owner, dueDate.',
          items: { type: 'object', additionalProperties: true },
        },
        recentItems: {
          type: 'array',
          description: 'Yesterday\'s completed outputs or recent updates.',
          items: { type: 'object', additionalProperties: true },
        },
        apps: {
          type: 'array',
          description: 'Connected workspace apps and status.',
          items: { type: 'object', additionalProperties: true },
        },
      },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        required: [
          'ok',
          'canApply',
          'mutationScope',
          'deckId',
          'title',
          'period',
          'healthStatus',
          'healthScore',
          'provenanceMode',
          'slideCount',
          'slides',
        ],
        properties: {
          ok: { type: 'boolean' },
          canApply: { type: 'boolean' },
          mutationScope: { type: 'string' },
          deckId: { type: 'string' },
          title: { type: 'string' },
          period: { type: 'string' },
          healthStatus: { type: 'string' },
          healthScore: { type: 'integer' },
          provenanceMode: { type: 'string' },
          slideCount: { type: 'integer' },
          slides: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['id', 'type', 'title'],
              properties: {
                id: { type: 'string' },
                type: { type: 'string' },
                title: { type: 'string' },
              },
            },
          },
        },
      },
      render: (_args, value) => {
        const res = value as {
          deckId: string
          title: string
          period: string
          healthScore: number
          provenanceMode: string
          slideCount: number
        }
        return [
          {
            type: 'text',
            text: `Generated 3-slide morning brief "${res.title}" (id: ${res.deckId}, ${res.period}, ${res.slideCount} slides, readiness ${res.healthScore}/100, provenance: ${res.provenanceMode}). Saved locally only (external system canApply=false).`,
          },
        ]
      },
    },
    isConcurrencySafe: () => false,
    execute: async args => {
      const input = isPlainRecord(args) ? (args as WorkbenchSummaryInput) : {}
      const { deck } = store.generate(input)
      return {
        ok: true,
        canApply: false,
        mutationScope: 'local-deck-store',
        deckId: deck.id,
        title: deck.title,
        period: deck.period,
        healthStatus: deck.healthStatus,
        healthScore: deck.healthScore,
        provenanceMode: deck.provenance.mode,
        slideCount: deck.slides.length,
        slides: deck.slides.map(s => ({ id: s.id, type: s.type, title: s.title })),
      }
    },
  }

  return [listTool, readTool, generateTool]
}

function runDisposers(disposers: Array<() => void>): void {
  while (disposers.length > 0) {
    const fn = disposers.pop()
    if (!fn) continue
    try {
      fn()
    } catch {
      // Isolate cleanup errors so remaining disposers always run.
    }
  }
}

function registerRoutesOnConnection(
  connection: ConnectionServiceLike | undefined,
  routes: FetchRouteRegistration[],
): (() => void) | null {
  const registerFn = connection?.fetch?.register
  if (typeof registerFn !== 'function') return null
  const localDisposers: Array<() => void> = []
  for (const route of routes) {
    const d = registerFn.call(connection!.fetch, route)
    if (typeof d === 'function') {
      localDisposers.push(() => {
        void d()
      })
    }
  }
  return () => runDisposers(localDisposers)
}

function registerRoutesOnFallbackServer(
  server: FallbackServerLike | undefined,
  routes: FetchRouteRegistration[],
): (() => void) | null {
  if (!server) return null
  const localDisposers: Array<() => void> = []
  for (const route of routes) {
    if (typeof server.register === 'function') {
      const d = server.register({
        method: route.methods[0],
        methods: route.methods,
        path: route.path,
        handler: route.fetch,
      })
      if (typeof d === 'function') localDisposers.push(d)
    } else if (route.methods.includes('GET') && typeof server.get === 'function') {
      const d = server.get(route.path, route.fetch)
      if (typeof d === 'function') localDisposers.push(d)
    } else if (route.methods.includes('POST') && typeof server.post === 'function') {
      const d = server.post(route.path, route.fetch)
      if (typeof d === 'function') localDisposers.push(d)
    }
  }
  return localDisposers.length > 0 ? () => runDisposers(localDisposers) : null
}

function registerToolsOnRegistry(
  tools: ToolRegistryLike | undefined,
  definitions: ToolDefinitionLike[],
): (() => void) | null {
  if (typeof tools?.register !== 'function') return null
  const localDisposers: Array<() => void> = []
  for (const def of definitions) {
    const d = tools.register(def)
    if (typeof d === 'function') localDisposers.push(d)
  }
  return () => runDisposers(localDisposers)
}

/**
 * DSH 0.3.0-rc.2 Cordis host plugin entrypoint for Daily Morning Brief.
 */
export function apply(ctx: HostContextLike, config: MorningBriefHostConfig = {}): () => void {
  const profileContext = (ctx.get?.('profileContext') ?? ctx.profileContext) as ProfileContextLike | undefined
  const store = new MorningBriefHostStore({
    profileDir: profileContext?.dir,
    storageDir: config.storageDir ?? DEFAULT_STORAGE_DIR,
    defaultTheme: config.defaultTheme ?? DEFAULT_THEME,
    maxDecks: config.maxDecks ?? DEFAULT_MAX_DECKS,
  })

  const disposers: Array<() => void> = []
  let disposed = false
  const disposeAll = (): void => {
    if (disposed) return
    disposed = true
    runDisposers(disposers)
  }

  const routes = createRouteSpecs(store)
  const toolDefs = createAgentTools(store)

  let routesBoundToConnection = false
  if (typeof ctx.inject === 'function') {
    const disposeInject = ctx.inject(['connection'], scope => {
      if (disposed) return
      const conn = (scope?.connection ?? scope?.get?.('connection')) as ConnectionServiceLike | undefined
      const cleanup = registerRoutesOnConnection(conn, routes)
      if (cleanup) {
        routesBoundToConnection = true
        disposers.push(cleanup)
        if (typeof scope?.on === 'function') {
          scope.on('dispose', cleanup)
        }
        return cleanup
      }
      return undefined
    })
    if (typeof disposeInject === 'function') disposers.push(disposeInject)
  } else {
    const conn = (ctx.connection ?? ctx.get?.('connection')) as ConnectionServiceLike | undefined
    const cleanup = registerRoutesOnConnection(conn, routes)
    if (cleanup) {
      routesBoundToConnection = true
      disposers.push(cleanup)
    }
  }

  if (!routesBoundToConnection) {
    const fallbackServer = (ctx.server ?? ctx.get?.('server')) as FallbackServerLike | undefined
    const cleanup = registerRoutesOnFallbackServer(fallbackServer, routes)
    if (cleanup) disposers.push(cleanup)
  }

  if (typeof ctx.inject === 'function') {
    const disposeToolsInject = ctx.inject(['tools'], scope => {
      if (disposed) return
      const registry = (scope?.tools ?? scope?.get?.('tools')) as ToolRegistryLike | undefined
      const cleanup = registerToolsOnRegistry(registry, toolDefs)
      if (cleanup) {
        disposers.push(cleanup)
        if (typeof scope?.on === 'function') {
          scope.on('dispose', cleanup)
        }
        return cleanup
      }
      return undefined
    })
    if (typeof disposeToolsInject === 'function') disposers.push(disposeToolsInject)
  } else {
    const registry = (ctx.tools ?? ctx.get?.('tools')) as ToolRegistryLike | undefined
    const cleanup = registerToolsOnRegistry(registry, toolDefs)
    if (cleanup) disposers.push(cleanup)
  }

  if (typeof ctx.on === 'function') {
    ctx.on('dispose', disposeAll)
  }

  return disposeAll
}
