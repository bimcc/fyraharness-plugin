import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { after, describe, it } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'
import React from 'react'

const REPO_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))
const WEEKLY_DIR = join(REPO_ROOT, 'plugins', 'engineering-weekly-report')
const BRIEF_DIR = join(REPO_ROOT, 'plugins', 'morning-brief')

const tempDirs = []
function makeTempProfileDir(prefix) {
  const dir = mkdtempSync(join(tmpdir(), prefix))
  tempDirs.push(dir)
  return dir
}

after(() => {
  for (const dir of tempDirs) {
    rmSync(dir, { recursive: true, force: true })
  }
})

/**
 * Simulated DSH 0.3.0-rc.2 Cordis host context capturing registered tools,
 * `connection.fetch` routes, fallback server routes, and dispose callbacks.
 */
function createMockHostContext(profileDir, { useFallbackServer = false } = {}) {
  const tools = new Map()
  const routes = new Map()
  const fallbackRoutes = new Map()
  const disposeListeners = []

  const connection = useFallbackServer
    ? undefined
    : {
        fetch: {
          register(route) {
            const key = `${route.methods.join(',')} ${route.path}`
            assert.equal(routes.has(key), false, `Duplicate route registration: ${key}`)
            routes.set(key, route)
            return () => {
              routes.delete(key)
            }
          },
        },
      }

  const server = useFallbackServer
    ? {
        register(route) {
          const key = `${route.method} ${route.path}`
          fallbackRoutes.set(key, route)
          return () => {
            fallbackRoutes.delete(key)
          }
        },
      }
    : undefined

  const toolRegistry = {
    register(tool) {
      assert.equal(tools.has(tool.name), false, `Duplicate tool registration: ${tool.name}`)
      assert.equal(typeof tool.description, 'string')
      assert.equal(typeof tool.execute, 'function')
      assert.ok(tool.output && typeof tool.output === 'object', `Tool ${tool.name} must declare output`)
      assert.ok(tool.output.schema && typeof tool.output.schema === 'object', `Tool ${tool.name} must declare output.schema`)
      assert.equal(typeof tool.output.render, 'function', `Tool ${tool.name} must declare output.render`)
      tools.set(tool.name, tool)
      return () => {
        tools.delete(tool.name)
      }
    },
  }

  const services = {
    profileContext: profileDir ? { dir: profileDir } : undefined,
    connection,
    server,
    tools: toolRegistry,
  }

  const ctx = {
    ...services,
    get(key) {
      return services[key]
    },
    inject(deps, callback) {
      const missing = deps.some(dep => services[dep] === undefined)
      if (missing) return () => {}
      const childDisposers = []
      const scope = {
        ...services,
        get: key => services[key],
        on: (ev, fn) => {
          if (ev === 'dispose') childDisposers.push(fn)
        },
      }
      const ret = callback(scope)
      if (typeof ret === 'function') childDisposers.push(ret)
      return () => {
        while (childDisposers.length > 0) {
          childDisposers.pop()()
        }
      }
    },
    on(event, fn) {
      if (event === 'dispose') disposeListeners.push(fn)
    },
  }

  return {
    ctx,
    tools,
    routes,
    fallbackRoutes,
    emitDispose() {
      for (const fn of [...disposeListeners]) fn()
    },
  }
}

/**
 * Simulated DSH 0.3.0-rc.2 client Cordis context (`slots.inject`, `slots.register`, `locale`).
 */
function createMockClientContext(activeLocale = 'zh') {
  const registeredSlots = new Map()
  const registeredLocales = new Map()
  const disposeListeners = []
  let seq = 0

  const slots = {
    inject(slotName, callback) {
      const cleanup = callback()
      return () => {
        if (typeof cleanup === 'function') cleanup()
      }
    },
    register(options, component) {
      const token = `${options.name}:${options.id ?? options.key ?? ++seq}`
      registeredSlots.set(token, { options, component })
      return () => {
        registeredSlots.delete(token)
      }
    },
  }

  const locale = {
    register(ns, lang, dict) {
      const key = `${ns}:${lang}`
      registeredLocales.set(key, dict)
      return () => {
        registeredLocales.delete(key)
      }
    },
    bind(ns) {
      return key => registeredLocales.get(`${ns}:${activeLocale}`)?.[key] ?? key
    },
  }

  const ctx = {
    slots,
    locale,
    layout: {},
    on(event, fn) {
      if (event === 'dispose') disposeListeners.push(fn)
    },
  }

  return {
    ctx,
    registeredSlots,
    registeredLocales,
    emitDispose() {
      for (const fn of [...disposeListeners]) fn()
    },
  }
}

/**
 * Execute a compiled `client.js` bundle inside a strict DSH `window.__ModuleLoader__`
 * providing ONLY `require('react')`.
 */
function loadCompiledClientBundle(bundlePath, expectedPackageName) {
  const code = readFileSync(bundlePath, 'utf8')
  assert.ok(code.startsWith('window.__ModuleLoader__.load('), `${bundlePath} must start with ModuleLoader envelope`)
  assert.doesNotMatch(
    code,
    /require\(\s*['"]react\/jsx-(?:dev-)?runtime['"]\s*\)/,
    `${bundlePath} must not require react/jsx-runtime`,
  )

  let registered = null
  const fakeWindow = {
    __ModuleLoader__: {
      load(payload) {
        registered = payload
      },
    },
  }

  const runner = new Function('window', code)
  runner(fakeWindow)

  assert.ok(registered, `${bundlePath} failed to invoke window.__ModuleLoader__.load`)
  assert.equal(registered.id, expectedPackageName)
  assert.equal(typeof registered.factory, 'function')

  const plugin = registered.factory(specifier => {
    if (specifier === 'react') return React
    throw new Error(`Strict DSH runtime rejected unexpected require(${JSON.stringify(specifier)})`)
  })

  assert.equal(plugin.name, expectedPackageName)
  assert.equal(typeof plugin.apply, 'function')
  return plugin
}

describe('compiled host plugin runtime: @bimcc/fyra-plugin-weekly-report', () => {
  it('registers 4 agent tools & 5 HTTP routes, persists atomically inside profile dir, rejects traversal, and disposes cleanly', async () => {
    const mod = await import(pathToFileURL(join(WEEKLY_DIR, 'index.js')).href)
    assert.equal(mod.name, 'bimcc-weekly-report')
    assert.equal(typeof mod.apply, 'function')
    assert.equal(typeof mod.WeeklyReportHostStore, 'function')

    const profileDir = makeTempProfileDir('fyra-weekly-profile-')

    // Path traversal guard checks
    assert.throws(() => mod.resolveSafeStorageDir(profileDir, '../escape'), /escapes profile root/)
    assert.throws(() => mod.resolveSafeStorageDir(profileDir, '/etc/passwd'), /must be relative/)
    assert.throws(() => mod.resolveSafeStorageDir(profileDir, 'C:\\Windows\\System32'), /must be relative/)
    assert.throws(() => mod.resolveSafeStorageDir(profileDir, 'bad\0path'), /null byte/)
    assert.equal(mod.resolveSafeStorageDir(undefined, '.fyrax/plugins/weekly-report'), null)

    const host = createMockHostContext(profileDir)
    const dispose = mod.apply(host.ctx, {
      storageDir: '.fyrax/plugins/weekly-report',
      defaultTheme: 'executive-slate',
      maxDecks: 10,
    })

    // Verify 4 tools registered
    assert.deepEqual(
      [...host.tools.keys()].sort(),
      [
        'weekly_report_generate',
        'weekly_report_list',
        'weekly_report_read',
        'weekly_report_update_slide',
      ],
    )

    // Verify 5 HTTP routes registered
    assert.deepEqual(
      [...host.routes.keys()].sort(),
      [
        'GET /api/fyra-weekly-report/decks',
        'POST /api/fyra-weekly-report/decks/delete',
        'POST /api/fyra-weekly-report/decks/export',
        'POST /api/fyra-weekly-report/decks/generate',
        'POST /api/fyra-weekly-report/decks/save',
      ],
    )

    // Cold-start list seeds an honest template-draft deck and persists atomically
    const listBefore = await host.tools.get('weekly_report_list').execute({})
    assert.equal(listBefore.count, 1)
    assert.equal(listBefore.decks[0].provenanceMode, 'template-draft')
    assert.equal(listBefore.decks[0].slideCount, 6)
    const storeDir = join(profileDir, '.fyrax', 'plugins', 'weekly-report')
    const storeFile = join(storeDir, 'decks.json')
    assert.ok(existsSync(storeFile), 'decks.json must exist after initialization')
    assert.equal(
      readdirSync(storeDir).filter(f => f.endsWith('.tmp')).length,
      0,
      'Atomic write must leave zero .tmp files behind',
    )

    // Execute weekly_report_generate with real structured data
    const generated = await host.tools.get('weekly_report_generate').execute({
      workspaceName: '星辰枢纽 BIM 工程',
      userName: '张总工',
      period: '2026 年第 16 周',
      theme: 'blueprint-blue',
      todos: [
        { id: 't1', title: '主楼核心筒封顶验收', status: 'done', priority: 'P0', owner: '李工', actualPercent: 100, plannedPercent: 100 },
        { id: 't2', title: '机电管综 BIM 碰撞清零', status: 'in_progress', priority: 'P1', owner: '王工', actualPercent: 72, plannedPercent: 80 },
      ],
      notifications: [
        { id: 'n1', title: '幕墙预埋件供货滞后预警', level: 'P1', domain: '进度', owner: '赵经理', dueDate: '下周二' },
      ],
      projectMetrics: {
        overallProgressPercent: 76,
        plannedProgressPercent: 78,
        qualityPassRate: 97,
        safetyIncidents: 0,
      },
    })
    assert.equal(generated.ok, true)
    assert.equal(generated.canApply, false)
    assert.equal(generated.mutationScope, 'local-deck-store')
    assert.equal(generated.slideCount, 6)
    assert.equal(generated.provenanceMode, 'workspace-local')
    const renderedGen = host.tools.get('weekly_report_generate').output.render({}, generated)
    assert.ok(renderedGen[0].text.includes(generated.deckId))

    // Execute weekly_report_read
    const readRes = await host.tools.get('weekly_report_read').execute({ deck_id: generated.deckId })
    assert.equal(readRes.found, true)
    assert.equal(readRes.deck.schema, 'fyra.deck.v1')
    assert.equal(readRes.deck.slides.length, 6)

    // Execute weekly_report_update_slide (slide 3 / index 2)
    const updateRes = await host.tools.get('weekly_report_update_slide').execute({
      deck_id: generated.deckId,
      slide_index: 2,
      title: '第 3 页：核心筒已封顶，机电管综冲刺闭环',
      notes: '重点向业主汇报机电管综下周二前签认计划。',
      data: {
        id: 'attempted-override-should-be-ignored',
        type: 'cover',
        completedHighlights: ['核心筒验收一次通过', '地下室机电样板间评审完成'],
      },
    })
    assert.equal(updateRes.ok, true)
    assert.equal(updateRes.slideIndex, 2)
    assert.equal(updateRes.slideType, 'progress-timeline', 'Slide type must stay immutable')
    assert.equal(updateRes.slideId, 'slide-3-progress', 'Slide id must stay immutable')

    const readAfterUpdate = await host.tools.get('weekly_report_read').execute({ deck_id: generated.deckId })
    assert.equal(readAfterUpdate.deck.slides[2].title, '第 3 页：核心筒已封顶，机电管综冲刺闭环')
    assert.deepEqual(readAfterUpdate.deck.slides[2].completedHighlights, [
      '核心筒验收一次通过',
      '地下室机电样板间评审完成',
    ])

    // HTTP route tests: GET /decks, POST /decks/save (valid & invalid), POST /decks/export, POST /decks/delete
    const getResp = await host.routes.get('GET /api/fyra-weekly-report/decks').fetch(
      new Request('http://localhost/api/fyra-weekly-report/decks', { method: 'GET' }),
    )
    assert.equal(getResp.status, 200)
    const getBody = await getResp.json()
    assert.equal(getBody.ok, true)
    assert.equal(getBody.decks.length, 2)

    // Valid save
    const editedDeck = structuredClone(readAfterUpdate.deck)
    editedDeck.title = '星辰枢纽 · 修订版周报'
    const saveResp = await host.routes.get('POST /api/fyra-weekly-report/decks/save').fetch(
      new Request('http://localhost/api/fyra-weekly-report/decks/save', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ deck: editedDeck }),
      }),
    )
    assert.equal(saveResp.status, 200)
    const saveBody = await saveResp.json()
    assert.equal(saveBody.ok, true)
    assert.equal(saveBody.deck.title, '星辰枢纽 · 修订版周报')

    // Invalid save rejected fail-closed with 400
    const badSaveResp = await host.routes.get('POST /api/fyra-weekly-report/decks/save').fetch(
      new Request('http://localhost/api/fyra-weekly-report/decks/save', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ deck: { schema: 'wrong', slides: [] } }),
      }),
    )
    assert.equal(badSaveResp.status, 400)

    // Export HTML & Markdown
    const exportHtmlResp = await host.routes.get('POST /api/fyra-weekly-report/decks/export').fetch(
      new Request('http://localhost/api/fyra-weekly-report/decks/export', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id: generated.deckId, format: 'html' }),
      }),
    )
    assert.equal(exportHtmlResp.status, 200)
    const exportHtmlBody = await exportHtmlResp.json()
    assert.ok(exportHtmlBody.content.includes('<!DOCTYPE html>'))
    assert.ok(exportHtmlBody.content.includes('星辰枢纽 · 修订版周报'))

    // Delete deck
    const deleteResp = await host.routes.get('POST /api/fyra-weekly-report/decks/delete').fetch(
      new Request('http://localhost/api/fyra-weekly-report/decks/delete', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id: generated.deckId }),
      }),
    )
    assert.equal(deleteResp.status, 200)
    const deleteBody = await deleteResp.json()
    assert.equal(deleteBody.deleted, true)
    assert.equal(deleteBody.decks.length, 1)

    // Verify clean persistence reload from disk in a fresh store instance
    const reloadedStore = new mod.WeeklyReportHostStore({
      profileDir,
      storageDir: '.fyrax/plugins/weekly-report',
    })
    assert.equal(reloadedStore.list().length, 1)

    // Clean teardown removes all tools and routes; idempotent double-dispose
    dispose()
    assert.equal(host.tools.size, 0, 'All weekly report tools must be disposed')
    assert.equal(host.routes.size, 0, 'All weekly report HTTP routes must be disposed')
    dispose()
    host.emitDispose()
  })

  it('supports fallback ctx.server routes and memory-only mode without profileContext', async () => {
    const mod = await import(pathToFileURL(join(WEEKLY_DIR, 'index.js')).href)
    const host = createMockHostContext(undefined, { useFallbackServer: true })
    const dispose = mod.apply(host.ctx, {})
    assert.equal(host.fallbackRoutes.size, 5)
    assert.equal(host.tools.size, 4)
    const listRes = await host.tools.get('weekly_report_list').execute({})
    assert.equal(listRes.count, 1)
    dispose()
    assert.equal(host.fallbackRoutes.size, 0)
    assert.equal(host.tools.size, 0)
  })
})

describe('compiled host plugin runtime: @bimcc/fyra-plugin-morning-brief', () => {
  it('registers 3 agent tools & 5 HTTP routes, generates 3-slide brief, persists atomically, and disposes cleanly', async () => {
    const mod = await import(pathToFileURL(join(BRIEF_DIR, 'index.js')).href)
    assert.equal(mod.name, 'bimcc-morning-brief')

    const profileDir = makeTempProfileDir('fyra-brief-profile-')
    assert.throws(() => mod.resolveSafeStorageDir(profileDir, '../../outside'), /escapes profile root/)

    const host = createMockHostContext(profileDir)
    const dispose = mod.apply(host.ctx, {
      storageDir: '.fyrax/plugins/morning-brief',
      defaultTheme: 'blueprint-blue',
      maxDecks: 30,
    })

    assert.deepEqual(
      [...host.tools.keys()].sort(),
      ['morning_brief_generate', 'morning_brief_list', 'morning_brief_read'],
    )
    assert.equal(host.routes.size, 5)

    const generated = await host.tools.get('morning_brief_generate').execute({
      workspaceName: '浦东数字工地',
      userName: '值班李经理',
      period: '2026-04-20 晨会',
      todos: [
        { id: 'b1', title: '东区塔吊错峰调度确认', status: 'blocked', priority: 'P0', owner: '调度室' },
        { id: 'b2', title: '3 层混凝土浇筑旁站交底', status: 'in_progress', priority: 'P1', owner: '施工员' },
      ],
      notifications: [
        { id: 'bn1', title: '强对流大风黄色预警', level: 'P0', domain: '安全', owner: '安全总监', dueDate: '今日 09:00' },
      ],
    })
    assert.equal(generated.ok, true)
    assert.equal(generated.canApply, false)
    assert.equal(generated.slideCount, 3)
    assert.deepEqual(
      generated.slides.map(s => s.type),
      ['cover', 'kpi-grid', 'risk-matrix'],
    )

    const listRes = await host.tools.get('morning_brief_list').execute({})
    assert.equal(listRes.count, 2) // initial seed + generated

    const readRes = await host.tools.get('morning_brief_read').execute({ deck_id: generated.deckId })
    assert.equal(readRes.found, true)
    assert.equal(readRes.deck.slides.length, 3)

    const getResp = await host.routes.get('GET /api/fyra-morning-brief/decks').fetch(
      new Request('http://localhost/api/fyra-morning-brief/decks', { method: 'GET' }),
    )
    assert.equal(getResp.status, 200)
    const getBody = await getResp.json()
    assert.equal(getBody.decks.length, 2)

    const storeDir = join(profileDir, '.fyrax', 'plugins', 'morning-brief')
    assert.ok(existsSync(join(storeDir, 'decks.json')))
    assert.equal(readdirSync(storeDir).filter(f => f.endsWith('.tmp')).length, 0)

    dispose()
    assert.equal(host.tools.size, 0)
    assert.equal(host.routes.size, 0)
    dispose()
  })
})

describe('compiled client bundles under strict DSH window.__ModuleLoader__ (React only)', () => {
  it('loads engineering-weekly-report/client.js, registers fyra-scenario:weekly-report sidebar & main slots, and disposes cleanly', () => {
    const plugin = loadCompiledClientBundle(
      join(WEEKLY_DIR, 'client.js'),
      '@bimcc/fyra-plugin-weekly-report',
    )
    assert.deepEqual(plugin.inject, ['slots', 'layout', 'locale'])

    const client = createMockClientContext('zh')
    const dispose = plugin.apply(client.ctx)

    const sidebarEntry = client.registeredSlots.get('sidebar.panellist:fyra-scenario:weekly-report')
    assert.ok(sidebarEntry, 'Must register sidebar.panellist for fyra-scenario:weekly-report')
    assert.equal(sidebarEntry.options.id, 'fyra-scenario:weekly-report')
    assert.equal(sidebarEntry.options.order, -8)
    assert.equal(sidebarEntry.options.label(), '工程周报')

    const iconEl = sidebarEntry.component({ size: 18, active: true })
    assert.equal(iconEl.type, 'svg')
    assert.equal(iconEl.props.width, 18)

    const mainEntry = client.registeredSlots.get('main:fyra-scenario:weekly-report')
    assert.ok(mainEntry, 'Must register main panel for fyra-scenario:weekly-report')
    assert.equal(mainEntry.options.key, 'fyra-scenario:weekly-report')
    assert.equal(typeof mainEntry.component, 'function')

    assert.ok(client.registeredLocales.has('bimccWeeklyReport:zh'))
    assert.ok(client.registeredLocales.has('bimccWeeklyReport:en'))

    dispose()
    assert.equal(client.registeredSlots.size, 0, 'All weekly report client slots must be cleaned up')
    assert.equal(client.registeredLocales.size, 0, 'All weekly report locales must be cleaned up')
    dispose()
  })

  it('loads morning-brief/client.js, registers fyra-scenario:morning-brief sidebar & main slots, and disposes cleanly', () => {
    const plugin = loadCompiledClientBundle(
      join(BRIEF_DIR, 'client.js'),
      '@bimcc/fyra-plugin-morning-brief',
    )
    assert.deepEqual(plugin.inject, ['slots', 'layout', 'locale'])

    const client = createMockClientContext('zh')
    const dispose = plugin.apply(client.ctx)

    const sidebarEntry = client.registeredSlots.get('sidebar.panellist:fyra-scenario:morning-brief')
    assert.ok(sidebarEntry, 'Must register sidebar.panellist for fyra-scenario:morning-brief')
    assert.equal(sidebarEntry.options.id, 'fyra-scenario:morning-brief')
    assert.equal(sidebarEntry.options.order, -7)
    assert.equal(sidebarEntry.options.label(), '每日晨会')

    const iconEl = sidebarEntry.component({ size: 18, active: false })
    assert.equal(iconEl.type, 'svg')
    assert.equal(iconEl.props.width, 18)

    const mainEntry = client.registeredSlots.get('main:fyra-scenario:morning-brief')
    assert.ok(mainEntry, 'Must register main panel for fyra-scenario:morning-brief')
    assert.equal(mainEntry.options.key, 'fyra-scenario:morning-brief')
    assert.equal(typeof mainEntry.component, 'function')

    assert.ok(client.registeredLocales.has('bimccMorningBrief:zh'))
    assert.ok(client.registeredLocales.has('bimccMorningBrief:en'))

    dispose()
    assert.equal(client.registeredSlots.size, 0, 'All morning brief client slots must be cleaned up')
    assert.equal(client.registeredLocales.size, 0, 'All morning brief locales must be cleaned up')
    dispose()
  })
})
