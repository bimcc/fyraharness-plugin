import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  DECK_SCHEMA_VERSION,
  SLIDE_KINDS,
  buildAiPolishPrompt,
  buildMorningBriefFromWorkbench,
  buildWeeklyReportFromWorkbench,
  createEmptySlide,
  escapeHtml,
  exportDeckToHtml,
  exportDeckToMarkdown,
  normalizeDeck,
  validateDeck,
} from '../packages/deck-core/src/index.ts'

describe('@bimcc/fyra-deck-core schema & validation', () => {
  it('createEmptySlide produces valid slides for all 6 slide kinds', () => {
    const slides = SLIDE_KINDS.map(kind => createEmptySlide(kind))
    assert.equal(slides.length, 6)
    const deck = normalizeDeck({
      title: '全版式测试汇报',
      slides,
    })
    const result = validateDeck(deck)
    assert.equal(result.valid, true, JSON.stringify(result.errors))
  })

  it('validateDeck rejects invalid schema version, out-of-range healthScore, and unknown slide kind', () => {
    const base = buildWeeklyReportFromWorkbench()
    const badSchema = { ...base, schema: 'fyra.deck.v999' }
    assert.equal(validateDeck(badSchema).valid, false)

    const badScore = { ...base, healthScore: 140 }
    const scoreRes = validateDeck(badScore)
    assert.equal(scoreRes.valid, false)
    assert.ok(scoreRes.errors.some(e => e.path === '$.healthScore'))

    const badSlide = {
      ...base,
      slides: [{ id: 's1', type: 'unknown-layout', title: 'Bad' }],
    }
    const slideRes = validateDeck(badSlide)
    assert.equal(slideRes.valid, false)
    assert.ok(slideRes.errors.some(e => e.path === '$.slides[0].type'))
  })

  it('validateDeck rejects prototype-pollution keys', () => {
    const polluted = JSON.parse(
      JSON.stringify(buildWeeklyReportFromWorkbench()).replace(
        '"schema":',
        '"__proto__":{"polluted":true},"schema":',
      ),
    )
    const res = validateDeck(polluted)
    assert.equal(res.valid, false)
  })

  it('normalizeDeck clamps out-of-range scores/percentages and deduplicates slide IDs', () => {
    const normalized = normalizeDeck({
      healthScore: 999,
      slides: [
        { id: 'dup', type: 'kpi-grid', title: 'KPI', score: -42, metrics: [] },
        {
          id: 'dup',
          type: 'progress-timeline',
          title: '进度',
          overallPercent: 180,
          milestones: [
            {
              id: 'm1',
              name: '节点',
              owner: '工程部',
              plannedPercent: 130,
              actualPercent: -5,
              dueDate: '周五',
              status: 'on-track',
            },
          ],
          completedHighlights: [],
        },
      ],
    })
    assert.equal(normalized.schema, DECK_SCHEMA_VERSION)
    assert.equal(normalized.healthScore, 100)
    assert.equal(normalized.slides[0].type, 'kpi-grid')
    assert.equal(normalized.slides[0].score, 0)
    assert.notEqual(normalized.slides[0].id, normalized.slides[1].id)
    assert.equal(normalized.slides[1].type, 'progress-timeline')
    assert.equal(normalized.slides[1].overallPercent, 100)
    assert.equal(normalized.slides[1].milestones[0].plannedPercent, 100)
    assert.equal(normalized.slides[1].milestones[0].actualPercent, 0)
    assert.equal(validateDeck(normalized).valid, true)
  })
})

describe('@bimcc/fyra-deck-core builders', () => {
  it('buildWeeklyReportFromWorkbench marks empty input honestly as template-draft with 6 valid slides', () => {
    const deck = buildWeeklyReportFromWorkbench({ workspaceName: '智慧建造示范项目' })
    assert.equal(deck.schema, DECK_SCHEMA_VERSION)
    assert.equal(deck.provenance.mode, 'template-draft')
    assert.equal(deck.slides.length, 6)
    assert.deepEqual(
      deck.slides.map(s => s.type),
      ['cover', 'kpi-grid', 'progress-timeline', 'risk-matrix', 'next-week-plan', 'summary-split'],
    )
    assert.match(deck.provenance.note, /模板草稿/)
    const valid = validateDeck(deck)
    assert.equal(valid.valid, true, JSON.stringify(valid.errors))
  })

  it('buildWeeklyReportFromWorkbench computes exact counts from real workbench data without fabrication', () => {
    const deck = buildWeeklyReportFromWorkbench({
      workspaceName: 'BIMCC 总部研发中心',
      userName: '张工',
      period: '2026 年第 50 周',
      syncedAt: '2026-12-17T08:30:00Z',
      todos: [
        { id: 't1', title: '地下室底板浇筑验收', status: 'done', owner: '李工', domain: '质量' },
        { id: 't2', title: '塔吊安全月度巡检', status: 'done', owner: '王安', domain: '安全' },
        { id: 't3', title: '机电管综 BIM 碰撞复核', status: 'in_progress', priority: 'high', owner: '陈工', domain: '质量' },
        { id: 't4', title: '钢结构预埋件深化图签认', status: 'overdue', priority: 'P0', owner: '赵总', domain: '进度' },
      ],
      notifications: [
        {
          id: 'n1',
          title: '东区基坑临边防护巡检发现 1 处隐患',
          body: '需今日 18:00 前复核闭合',
          level: 'critical',
          domain: '安全',
          owner: '安全总监',
        },
        {
          id: 'n2',
          title: '月度计量审批待确认',
          level: 'warning',
          domain: '造价',
          owner: '商务经理',
        },
      ],
      recentItems: [
        { id: 'r1', title: 'B1 层结构模型 v2.4 发布', appName: 'FyraSpan', owner: '陈工' },
      ],
      apps: [
        { id: 'a1', name: 'FyraSpan', status: 'active' },
        { id: 'a2', name: 'FyraChat', status: 'active' },
        { id: 'a3', name: 'FyraVMS', status: 'degraded' },
      ],
    })

    assert.equal(deck.provenance.mode, 'synced-workbench')
    assert.equal(deck.provenance.syncedAt, '2026-12-17T08:30:00Z')
    assert.equal(deck.slides.length, 6)
    assert.equal(validateDeck(deck).valid, true)

    const kpi = deck.slides[1]
    assert.equal(kpi.type, 'kpi-grid')
    // 2 done out of 4 todos => exactly 50%
    const rateMetric = kpi.metrics.find(m => m.id === 'kpi-todo-rate')
    assert.equal(rateMetric?.value, '50')
    assert.match(rateMetric?.target ?? '', /2 \/ 4/)

    // Risks: 2 notifications (P0 + P1) + 1 overdue P0 todo = 3 risks (2 P0, 1 P1)
    const riskSlide = deck.slides[3]
    assert.equal(riskSlide.type, 'risk-matrix')
    assert.equal(riskSlide.items.length, 3)
    assert.equal(riskSlide.items.filter(i => i.severity === 'P0').length, 2)
    assert.equal(riskSlide.items.filter(i => i.severity === 'P1').length, 1)

    // Apps metric: 2/3 online
    const appMetric = kpi.metrics.find(m => m.id === 'kpi-apps-online')
    assert.equal(appMetric?.value, '2/3')
  })

  it('buildMorningBriefFromWorkbench produces a crisp 3-slide cover + kpi-grid + risk-matrix deck', () => {
    const draft = buildMorningBriefFromWorkbench({ workspaceName: '地铁 12 号线标段' })
    assert.equal(draft.provenance.mode, 'template-draft')
    assert.deepEqual(
      draft.slides.map(s => s.type),
      ['cover', 'kpi-grid', 'risk-matrix'],
    )
    assert.equal(validateDeck(draft).valid, true)

    const live = buildMorningBriefFromWorkbench({
      workspaceName: '地铁 12 号线标段',
      syncedAt: '2026-12-17T08:00:00Z',
      todos: [{ id: '1', title: '盾构机姿态复测', status: 'pending', priority: 'high' }],
      notifications: [{ id: 'n1', title: '注浆压力偏低告警', level: 'P0' }],
    })
    assert.equal(live.provenance.mode, 'synced-workbench')
    assert.equal(live.slides.length, 3)
    assert.equal(validateDeck(live).valid, true)
    assert.equal(live.slides[2].type, 'risk-matrix')
    assert.equal(live.slides[2].items[0].severity, 'P0')
  })
})

describe('@bimcc/fyra-deck-core exporters & AI prompt', () => {
  it('exportDeckToHtml generates standalone zero-CDN HTML with print-PDF A4 landscape rules and strict XSS escaping', () => {
    const deck = buildWeeklyReportFromWorkbench({
      workspaceName: '测试项目 <script>alert("xss")</script>',
      userName: 'Alice " onclick="evil()"',
    })
    const xssPayload = '<img src=x onerror=alert(1)><script>window.__pwn=1</script>'
    deck.title = `汇报 ${xssPayload}`
    if (deck.slides[0].type === 'cover') {
      deck.slides[0].highlights[0] = xssPayload
    }

    const html = exportDeckToHtml(deck)
    assert.ok(html.startsWith('<!DOCTYPE html>'))
    // Zero external CDN script/stylesheet links
    assert.doesNotMatch(html, /https?:\/\/cdn\./i)
    assert.doesNotMatch(html, /<link[^>]+rel="stylesheet"/i)
    // Print PDF landscape rules present
    assert.match(html, /@media print/)
    assert.match(html, /@page\s*\{\s*size:\s*A4 landscape;\s*margin:\s*0;\s*\}/)
    // Keyboard navigation present
    assert.match(html, /ArrowRight/)
    assert.match(html, /ArrowLeft/)
    // Raw unescaped XSS payload must NEVER appear in the output HTML
    assert.equal(html.includes('<img src=x onerror=alert(1)>'), false)
    assert.equal(html.includes('<script>alert("xss")</script>'), false)
    assert.equal(html.includes('<script>window.__pwn=1</script>'), false)
    assert.ok(html.includes(escapeHtml(xssPayload)))
  })

  it('exportDeckToMarkdown produces executive briefing with tables and speaker notes', () => {
    const deck = buildWeeklyReportFromWorkbench({ workspaceName: '华东智算中心' })
    const md = exportDeckToMarkdown(deck)
    assert.match(md, /^# /m)
    assert.match(md, /\| 指标 \| 数值 \| 目标基准 \|/)
    assert.match(md, /\| 里程碑 \| 责任人 \| 计划 \| 实际 \|/)
    assert.match(md, /演讲者备注/)
  })

  it('buildAiPolishPrompt supports single-slide and full-deck scope and scrubs accidental secrets', () => {
    const deck = buildWeeklyReportFromWorkbench({ workspaceName: '测试空间' })
    deck.provenance.note = '同步备注 Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3OCJ9.abcdefgh12345678 sk-proj-secret1234567890'

    const singlePrompt = buildAiPolishPrompt(deck, deck.slides[1].id)
    assert.match(singlePrompt, /单页润色/)
    assert.match(singlePrompt, /严禁编造数据/)
    assert.equal(singlePrompt.includes('sk-proj-secret1234567890'), false)
    assert.equal(singlePrompt.includes('eyJhbGciOiJIUzI1NiJ9'), false)
    assert.ok(singlePrompt.includes('[REDACTED]'))

    const fullPrompt = buildAiPolishPrompt(deck)
    assert.match(fullPrompt, /整套汇报润色（共 6 页）/)
    assert.ok(fullPrompt.length < 7500)
  })
})
