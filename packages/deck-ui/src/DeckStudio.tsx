import React from 'react'
import {
  DECK_THEMES,
  DECK_THEME_META,
  PROVENANCE_MODE_META,
  SLIDE_KINDS,
  SLIDE_KIND_META,
  buildAiPolishPrompt,
  createEmptySlide,
  exportDeckToHtml,
  exportDeckToMarkdown,
  type DeckDocument,
  type DeckSlide,
  type DeckTheme,
  type SlideKind,
} from '@bimcc/fyra-deck-core'
import { SlideEditorDrawer } from './SlideEditorDrawer.tsx'
import { SlideRenderer } from './SlideRenderer.tsx'
import { useDeckStyles } from './styles.ts'

export interface DeckStudioProps {
  decks: DeckDocument[]
  activeDeckId?: string
  onSelectDeck?: (deckId: string) => void
  onChangeDeck: (nextDeck: DeckDocument) => void
  onCreateDeck?: () => void
  onDeleteDeck?: (deckId: string) => void
  onSyncWorkbench?: () => void | Promise<void>
  syncing?: boolean
  onAiPolish?: (deck: DeckDocument, slideId?: string, prompt?: string) => void | Promise<void>
  aiPolishing?: boolean
  onExportHtml?: (deck: DeckDocument, html: string) => void
  onExportMarkdown?: (deck: DeckDocument, markdown: string) => void
  statusBanner?: string | null
  className?: string
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true
  if (target.isContentEditable) return true
  return target.closest('[contenteditable="true"]') !== null
}

function sanitizeFileName(raw: string): string {
  const cleaned = raw.replace(/[<>:"/\\|?*\x00-\x1f]/g, '-').trim()
  return cleaned.length > 0 ? cleaned.slice(0, 72) : 'fyra-deck'
}

function downloadBlob(content: string, mimeType: string, filename: string): void {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function openPrintWindow(html: string): boolean {
  if (typeof window === 'undefined') return false
  const win = window.open('', '_blank', 'noopener,noreferrer')
  if (!win) return false
  win.document.open()
  win.document.write(html)
  win.document.close()
  win.focus()
  window.setTimeout(() => {
    try {
      win.print()
    } catch {
      // Browser blocked print dialog; user can still click 打印 PDF button inside preview.
    }
  }, 260)
  return true
}

function cloneSlideWithNewId(slide: DeckSlide): DeckSlide {
  const copy = JSON.parse(JSON.stringify(slide)) as DeckSlide
  copy.id = `${slide.type}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
  copy.title = `${slide.title} (副本)`
  return copy
}

type OpenMenu = 'library' | 'ai' | 'export' | 'add-slide' | null

/**
 * Keynote / Linear-grade 3-zone React 19 PPT Deck Studio for DSH plugins.
 */
export function DeckStudio({
  decks,
  activeDeckId,
  onSelectDeck,
  onChangeDeck,
  onCreateDeck,
  onDeleteDeck,
  onSyncWorkbench,
  syncing = false,
  onAiPolish,
  aiPolishing = false,
  onExportHtml,
  onExportMarkdown,
  statusBanner,
  className,
}: DeckStudioProps) {
  useDeckStyles()

  const [internalDeckId, setInternalDeckId] = React.useState<string | undefined>(decks[0]?.id)
  const resolvedDeckId = activeDeckId ?? internalDeckId ?? decks[0]?.id
  const activeDeck =
    decks.find(d => d.id === resolvedDeckId) ?? decks[0] ?? null

  const [slideIndex, setSlideIndex] = React.useState<number>(0)
  const [filmstripOpen, setFilmstripOpen] = React.useState<boolean>(true)
  const [editorOpen, setEditorOpen] = React.useState<boolean>(false)
  const [notesOpen, setNotesOpen] = React.useState<boolean>(false)
  const [presentMode, setPresentMode] = React.useState<boolean>(false)
  const [presentNotesOpen, setPresentNotesOpen] = React.useState<boolean>(false)
  const [openMenu, setOpenMenu] = React.useState<OpenMenu>(null)
  const [toast, setToast] = React.useState<string | null>(null)
  const [promptPreview, setPromptPreview] = React.useState<string | null>(null)

  const presentRef = React.useRef<HTMLDivElement | null>(null)
  const toastTimerRef = React.useRef<number | null>(null)

  const showToast = React.useCallback((message: string) => {
    setToast(message)
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null)
      toastTimerRef.current = null
    }, 2600)
  }, [])

  React.useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  // Clamp slide index whenever deck changes or slides are removed.
  const slideCount = activeDeck?.slides.length ?? 0
  React.useEffect(() => {
    if (slideCount === 0) {
      setSlideIndex(0)
    } else if (slideIndex >= slideCount) {
      setSlideIndex(slideCount - 1)
    }
  }, [activeDeck?.id, slideCount, slideIndex])

  // Close popovers on outside click.
  React.useEffect(() => {
    if (!openMenu) return
    const handlePointer = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null
      if (!target || !target.closest('.fd-popover-wrap')) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', handlePointer)
    return () => document.removeEventListener('mousedown', handlePointer)
  }, [openMenu])

  // Sync exit if user presses browser ESC out of native fullscreen.
  React.useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement && presentMode) {
        // Keep overlay responsive; do not force exit if requestFullscreen was unavailable.
      }
    }
    document.addEventListener('fullscreenchange', handleFsChange)
    return () => document.removeEventListener('fullscreenchange', handleFsChange)
  }, [presentMode])

  const enterPresentMode = React.useCallback(() => {
    setOpenMenu(null)
    setPresentMode(true)
    window.setTimeout(() => {
      const el = presentRef.current
      if (el && typeof el.requestFullscreen === 'function') {
        el.requestFullscreen().catch(() => {
          // Graceful fallback: fixed full-viewport overlay remains active.
        })
      }
    }, 10)
  }, [])

  const exitPresentMode = React.useCallback(() => {
    setPresentMode(false)
    setPresentNotesOpen(false)
    if (typeof document !== 'undefined' && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {})
    }
  }, [])

  const goPrev = React.useCallback(() => {
    setSlideIndex(prev => Math.max(0, prev - 1))
  }, [])

  const goNext = React.useCallback(() => {
    setSlideIndex(prev => Math.min(Math.max(0, slideCount - 1), prev + 1))
  }, [slideCount])

  // Keyboard navigation safely disabled when typing in inputs/textareas.
  React.useEffect(() => {
    const handleKeyDown = (ev: KeyboardEvent) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return
      if (isEditableElement(ev.target)) return
      if (promptPreview !== null) {
        if (ev.key === 'Escape') {
          ev.preventDefault()
          setPromptPreview(null)
        }
        return
      }

      if (ev.key === 'ArrowRight' || ev.key === ' ' || ev.key === 'PageDown') {
        ev.preventDefault()
        goNext()
      } else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') {
        ev.preventDefault()
        goPrev()
      } else if (ev.key === 'Home') {
        ev.preventDefault()
        setSlideIndex(0)
      } else if (ev.key === 'End') {
        ev.preventDefault()
        setSlideIndex(Math.max(0, slideCount - 1))
      } else if (ev.key === 'f' || ev.key === 'F') {
        ev.preventDefault()
        if (presentMode) exitPresentMode()
        else enterPresentMode()
      } else if (ev.key === 'n' || ev.key === 'N') {
        ev.preventDefault()
        if (presentMode) setPresentNotesOpen(v => !v)
        else setNotesOpen(v => !v)
      } else if (ev.key === 'Escape') {
        if (presentMode) {
          ev.preventDefault()
          exitPresentMode()
        } else if (openMenu) {
          setOpenMenu(null)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [enterPresentMode, exitPresentMode, goNext, goPrev, openMenu, presentMode, promptPreview, slideCount])

  if (!activeDeck) {
    return (
      <div className={`fyra-deck-studio${className ? ` ${className}` : ''}`}>
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            padding: 24,
          }}
        >
          <strong>尚未创建汇报演示文稿</strong>
          {onCreateDeck ? (
            <button type="button" className="fd-btn is-primary" onClick={onCreateDeck}>
              + 创建第一份汇报 PPT
            </button>
          ) : null}
        </div>
      </div>
    )
  }

  const activeSlide = activeDeck.slides[slideIndex] ?? activeDeck.slides[0]

  const selectDeck = (deckId: string) => {
    setInternalDeckId(deckId)
    setSlideIndex(0)
    setOpenMenu(null)
    onSelectDeck?.(deckId)
  }

  const updateSlideAt = (idx: number, nextSlide: DeckSlide) => {
    const slides = activeDeck.slides.map((s, i) => (i === idx ? nextSlide : s))
    onChangeDeck({
      ...activeDeck,
      slides,
      updatedAt: new Date().toISOString(),
    })
  }

  const handleThemeChange = (theme: DeckTheme) => {
    onChangeDeck({
      ...activeDeck,
      theme,
      updatedAt: new Date().toISOString(),
    })
  }

  const handleAddSlide = (kind: SlideKind) => {
    const fresh = createEmptySlide(kind)
    const insertAt = Math.min(activeDeck.slides.length, slideIndex + 1)
    const slides = [
      ...activeDeck.slides.slice(0, insertAt),
      fresh,
      ...activeDeck.slides.slice(insertAt),
    ]
    onChangeDeck({
      ...activeDeck,
      slides,
      updatedAt: new Date().toISOString(),
    })
    setSlideIndex(insertAt)
    setOpenMenu(null)
    showToast(`已添加「${SLIDE_KIND_META[kind].label}」`)
  }

  const handleMoveSlide = (idx: number, direction: -1 | 1) => {
    const target = idx + direction
    if (target < 0 || target >= activeDeck.slides.length) return
    const slides = [...activeDeck.slides]
    const [moved] = slides.splice(idx, 1)
    slides.splice(target, 0, moved)
    onChangeDeck({
      ...activeDeck,
      slides,
      updatedAt: new Date().toISOString(),
    })
    if (slideIndex === idx) setSlideIndex(target)
    else if (slideIndex === target) setSlideIndex(idx)
  }

  const handleDuplicateSlide = (idx: number) => {
    const source = activeDeck.slides[idx]
    if (!source) return
    const duplicated = cloneSlideWithNewId(source)
    const slides = [
      ...activeDeck.slides.slice(0, idx + 1),
      duplicated,
      ...activeDeck.slides.slice(idx + 1),
    ]
    onChangeDeck({
      ...activeDeck,
      slides,
      updatedAt: new Date().toISOString(),
    })
    setSlideIndex(idx + 1)
    showToast('已复制当前幻灯片')
  }

  const handleDeleteSlide = (idx: number) => {
    if (activeDeck.slides.length <= 1) {
      showToast('至少保留 1 页幻灯片')
      return
    }
    const slides = activeDeck.slides.filter((_, i) => i !== idx)
    onChangeDeck({
      ...activeDeck,
      slides,
      updatedAt: new Date().toISOString(),
    })
    if (slideIndex >= slides.length) {
      setSlideIndex(slides.length - 1)
    }
  }

  const handleAiPolishTrigger = async (scope: 'slide' | 'deck') => {
    setOpenMenu(null)
    const targetSlideId = scope === 'slide' ? activeSlide?.id : undefined
    const prompt = buildAiPolishPrompt(activeDeck, targetSlideId)
    if (onAiPolish) {
      await onAiPolish(activeDeck, targetSlideId, prompt)
      return
    }
    setPromptPreview(prompt)
  }

  const handleExportHtml = () => {
    setOpenMenu(null)
    const html = exportDeckToHtml(activeDeck)
    if (onExportHtml) {
      onExportHtml(activeDeck, html)
    } else {
      downloadBlob(html, 'text/html;charset=utf-8', `${sanitizeFileName(activeDeck.title)}.html`)
    }
    showToast('已导出独立离线 HTML 演示包')
  }

  const handlePrintPdf = () => {
    setOpenMenu(null)
    const html = exportDeckToHtml(activeDeck)
    const opened = openPrintWindow(html)
    if (!opened) {
      downloadBlob(html, 'text/html;charset=utf-8', `${sanitizeFileName(activeDeck.title)}.html`)
      showToast('弹窗被拦截，已改为下载离线 HTML，打开后点击“打印 PDF”即可')
    } else {
      showToast('已打开 A4 横版 PDF 打印预览')
    }
  }

  const handleCopyMarkdown = async () => {
    setOpenMenu(null)
    const md = exportDeckToMarkdown(activeDeck)
    if (onExportMarkdown) {
      onExportMarkdown(activeDeck, md)
    }
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(md)
        showToast('已复制 Markdown 简报到剪贴板')
        return
      }
    } catch {
      // Fallback to download below.
    }
    downloadBlob(md, 'text/markdown;charset=utf-8', `${sanitizeFileName(activeDeck.title)}.md`)
    showToast('已下载 Markdown 简报文件')
  }

  const provenanceMeta = PROVENANCE_MODE_META[activeDeck.provenance.mode]

  return (
    <div className={`fyra-deck-studio${className ? ` ${className}` : ''}`}>
      {/* ---------- Top Command Bar ---------- */}
      <header className="fd-toolbar">
        <div className="fd-toolbar-group">
          <button
            type="button"
            className={`fd-btn is-icon${filmstripOpen ? ' is-active' : ''}`}
            title={filmstripOpen ? '收起缩略图栏' : '展开缩略图栏'}
            aria-label="切换缩略图栏"
            onClick={() => setFilmstripOpen(v => !v)}
          >
            ☰
          </button>

          {/* Deck Library Selector */}
          <div className="fd-popover-wrap">
            <button
              type="button"
              className="fd-btn fd-deck-trigger"
              onClick={() => setOpenMenu(m => (m === 'library' ? null : 'library'))}
              title={activeDeck.title}
            >
              <span className="fd-deck-trigger-label">{activeDeck.title}</span>
              <span style={{ opacity: 0.65, fontSize: 10 }}>▾</span>
            </button>
            {openMenu === 'library' ? (
              <div className="fd-popover" role="menu">
                {decks.map(deck => (
                  <div
                    key={deck.id}
                    style={{ display: 'flex', alignItems: 'center', gap: 4 }}
                  >
                    <button
                      type="button"
                      className={`fd-popover-item${deck.id === activeDeck.id ? ' is-selected' : ''}`}
                      onClick={() => selectDeck(deck.id)}
                    >
                      <span style={{ minWidth: 0, flex: 1 }}>
                        <strong style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {deck.title}
                        </strong>
                        <span className="fd-popover-sub">
                          {deck.period} · {deck.slides.length} 页 ·{' '}
                          {PROVENANCE_MODE_META[deck.provenance.mode].shortLabel}
                        </span>
                      </span>
                    </button>
                    {onDeleteDeck && decks.length > 1 ? (
                      <button
                        type="button"
                        className="fd-mini-btn is-danger"
                        title="删除这份文稿"
                        onClick={() => {
                          setOpenMenu(null)
                          onDeleteDeck(deck.id)
                        }}
                      >
                        ×
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          {onCreateDeck ? (
            <button type="button" className="fd-btn" onClick={onCreateDeck}>
              + 新建
            </button>
          ) : null}

          {onSyncWorkbench ? (
            <button
              type="button"
              className="fd-btn"
              disabled={syncing}
              onClick={() => void onSyncWorkbench()}
            >
              {syncing ? '同步中…' : '↻ 同步工作台'}
            </button>
          ) : null}
        </div>

        <div className="fd-toolbar-group">
          {/* Theme Switcher */}
          <div className="fd-segmented" role="group" aria-label="演示主题">
            {DECK_THEMES.map(t => (
              <button
                key={t}
                type="button"
                className={activeDeck.theme === t ? 'is-selected' : ''}
                title={DECK_THEME_META[t].description}
                onClick={() => handleThemeChange(t)}
              >
                {DECK_THEME_META[t].label}
              </button>
            ))}
          </div>

          <span className="fd-divider" />

          {/* AI Polish Dropdown */}
          <div className="fd-popover-wrap">
            <button
              type="button"
              className="fd-btn is-ai"
              disabled={aiPolishing}
              onClick={() => setOpenMenu(m => (m === 'ai' ? null : 'ai'))}
            >
              {aiPolishing ? '✦ 润色中…' : '✦ AI 润色'}
            </button>
            {openMenu === 'ai' ? (
              <div className="fd-popover is-right" role="menu">
                <button
                  type="button"
                  className="fd-popover-item"
                  onClick={() => void handleAiPolishTrigger('slide')}
                >
                  <span>
                    <strong>润色当前页</strong>
                    <span className="fd-popover-sub">
                      针对第 {slideIndex + 1} 页提炼管理层表达与演讲备注
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  className="fd-popover-item"
                  onClick={() => void handleAiPolishTrigger('deck')}
                >
                  <span>
                    <strong>润色整套汇报 ({activeDeck.slides.length} 页)</strong>
                    <span className="fd-popover-sub">
                      统一口径、强化结论前置（严禁编造实绩指标）
                    </span>
                  </span>
                </button>
              </div>
            ) : null}
          </div>

          <button
            type="button"
            className={`fd-btn${editorOpen ? ' is-active' : ''}`}
            onClick={() => setEditorOpen(v => !v)}
          >
            ✎ 编辑
          </button>

          {/* Export Dropdown */}
          <div className="fd-popover-wrap">
            <button
              type="button"
              className="fd-btn"
              onClick={() => setOpenMenu(m => (m === 'export' ? null : 'export'))}
            >
              导出 ▾
            </button>
            {openMenu === 'export' ? (
              <div className="fd-popover is-right" role="menu">
                <button type="button" className="fd-popover-item" onClick={handleExportHtml}>
                  <span>
                    <strong>导出离线 HTML 演示包</strong>
                    <span className="fd-popover-sub">零外链单文件，支持键盘翻页与全屏</span>
                  </span>
                </button>
                <button type="button" className="fd-popover-item" onClick={handlePrintPdf}>
                  <span>
                    <strong>打印 / 导出 PDF (A4 横版)</strong>
                    <span className="fd-popover-sub">每页自动占满横向纸面，矢量清晰</span>
                  </span>
                </button>
                <button
                  type="button"
                  className="fd-popover-item"
                  onClick={() => void handleCopyMarkdown()}
                >
                  <span>
                    <strong>复制 Markdown 简报</strong>
                    <span className="fd-popover-sub">含结构化指标表格与演讲者备注</span>
                  </span>
                </button>
              </div>
            ) : null}
          </div>

          <button type="button" className="fd-btn is-primary" onClick={enterPresentMode}>
            ▶ 放映 PPT <span className="fd-kbd">F</span>
          </button>
        </div>
      </header>

      {toast ? (
        <div className="fd-toast" role="status">
          {toast}
        </div>
      ) : null}

      {/* ---------- 3-Zone Workspace ---------- */}
      <div className="fd-workspace">
        {/* Left Collapsible Filmstrip */}
        {filmstripOpen ? (
          <aside className="fd-filmstrip" aria-label="幻灯片缩略图目录">
            <div className="fd-filmstrip-header">
              <span>幻灯片 · {activeDeck.slides.length} 页</span>
              <span>16:9</span>
            </div>

            <div className="fd-filmstrip-list">
              {activeDeck.slides.map((slide, idx) => (
                <div
                  key={slide.id}
                  className={`fd-thumb-card${idx === slideIndex ? ' is-active' : ''}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSlideIndex(idx)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSlideIndex(idx)
                    }
                  }}
                >
                  <div className="fd-thumb-meta">
                    <span>
                      <span className="fd-thumb-num">{String(idx + 1).padStart(2, '0')}</span>{' '}
                      {SLIDE_KIND_META[slide.type].shortLabel}
                    </span>
                    <div
                      className="fd-thumb-actions"
                      onClick={e => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        className="fd-thumb-act"
                        title="上移"
                        disabled={idx === 0}
                        onClick={() => handleMoveSlide(idx, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="fd-thumb-act"
                        title="下移"
                        disabled={idx === activeDeck.slides.length - 1}
                        onClick={() => handleMoveSlide(idx, 1)}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        className="fd-thumb-act"
                        title="复制页"
                        onClick={() => handleDuplicateSlide(idx)}
                      >
                        ⧉
                      </button>
                      <button
                        type="button"
                        className="fd-thumb-act"
                        title="删除页"
                        disabled={activeDeck.slides.length <= 1}
                        onClick={() => handleDeleteSlide(idx)}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                  <div className="fd-thumb-preview">
                    <SlideRenderer
                      slide={slide}
                      theme={activeDeck.theme}
                      slideIndex={idx}
                      totalSlides={activeDeck.slides.length}
                      deck={activeDeck}
                      interactive={false}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="fd-filmstrip-footer">
              <div className="fd-popover-wrap">
                <button
                  type="button"
                  className="fd-btn"
                  style={{ width: '100%' }}
                  onClick={() => setOpenMenu(m => (m === 'add-slide' ? null : 'add-slide'))}
                >
                  + 添加页
                </button>
                {openMenu === 'add-slide' ? (
                  <div className="fd-popover is-up" role="menu">
                    {SLIDE_KINDS.map(kind => (
                      <button
                        key={kind}
                        type="button"
                        className="fd-popover-item"
                        onClick={() => handleAddSlide(kind)}
                      >
                        <span>
                          <strong>{SLIDE_KIND_META[kind].label}</strong>
                          <span className="fd-popover-sub">
                            {SLIDE_KIND_META[kind].description}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </aside>
        ) : null}

        {/* Center 16:9 Stage Column */}
        <section className="fd-stage-column" aria-label="16:9 演示舞台">
          <div className="fd-stage-ribbon">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <span className={`fd-prov-chip mode-${activeDeck.provenance.mode}`}>
                {provenanceMeta.shortLabel}
              </span>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {statusBanner || activeDeck.provenance.note}
              </span>
            </span>
            <span style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
              健康度 {activeDeck.healthScore}/100
            </span>
          </div>

          <div className="fd-stage-viewport">
            {activeSlide ? (
              <div key={activeSlide.id} className="fd-stage-frame">
                <SlideRenderer
                  slide={activeSlide}
                  theme={activeDeck.theme}
                  slideIndex={slideIndex}
                  totalSlides={activeDeck.slides.length}
                  deck={activeDeck}
                  interactive
                />
              </div>
            ) : null}

            <div className="fd-stage-pill" role="toolbar" aria-label="翻页与视图控制">
              <button
                type="button"
                disabled={slideIndex <= 0}
                onClick={goPrev}
                title="上一页 (←)"
              >
                ←
              </button>
              <span className="fd-stage-counter">
                {slideIndex + 1} / {activeDeck.slides.length}
              </span>
              <button
                type="button"
                disabled={slideIndex >= activeDeck.slides.length - 1}
                onClick={goNext}
                title="下一页 (→ / 空格)"
              >
                →
              </button>
              <span className="fd-divider" />
              <button
                type="button"
                className={notesOpen ? 'is-on' : ''}
                onClick={() => setNotesOpen(v => !v)}
                title="演讲者备注 (N)"
              >
                备注
              </button>
              <button type="button" onClick={enterPresentMode} title="全屏放映 (F)">
                全屏
              </button>
            </div>
          </div>

          {notesOpen && activeSlide ? (
            <div className="fd-notes-bar">
              <div className="fd-notes-bar-head">
                <span>演讲者备注 · 第 {slideIndex + 1} 页</span>
                <button
                  type="button"
                  className="fd-mini-btn"
                  onClick={() => setNotesOpen(false)}
                >
                  收起
                </button>
              </div>
              <textarea
                value={activeSlide.notes ?? ''}
                placeholder="在此记录本页宣讲口播要点，按 F 进入放映模式后按 N 可随时呼出查看…"
                onChange={e =>
                  updateSlideAt(slideIndex, { ...activeSlide, notes: e.target.value })
                }
              />
            </div>
          ) : null}
        </section>

        {/* Right Inline Slide Editor Drawer */}
        {editorOpen && activeSlide ? (
          <SlideEditorDrawer
            deck={activeDeck}
            slide={activeSlide}
            onChangeDeck={onChangeDeck}
            onChangeSlide={nextSlide => updateSlideAt(slideIndex, nextSlide)}
            onClose={() => setEditorOpen(false)}
          />
        ) : null}
      </div>

      {/* ---------- Built-in AI Polish Prompt Preview Modal (when host doesn't override) ---------- */}
      {promptPreview !== null ? (
        <div
          className="fd-modal-backdrop"
          onClick={() => setPromptPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label="AI 润色提示词"
        >
          <div className="fd-modal" onClick={e => e.stopPropagation()}>
            <div className="fd-modal-head">
              <span>✦ AI 润色提示词（零密钥安全过滤）</span>
              <button
                type="button"
                className="fd-mini-btn"
                onClick={() => setPromptPreview(null)}
              >
                关闭
              </button>
            </div>
            <div className="fd-modal-body">
              <pre>{promptPreview}</pre>
            </div>
            <div className="fd-modal-foot">
              <button
                type="button"
                className="fd-btn"
                onClick={() => setPromptPreview(null)}
              >
                关闭
              </button>
              <button
                type="button"
                className="fd-btn is-primary"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(promptPreview)
                    showToast('已复制 AI 润色提示词，可粘贴发送给 FyraX AI 助理')
                  } catch {
                    showToast('请手动全选复制提示词内容')
                  }
                  setPromptPreview(null)
                }}
              >
                复制提示词
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* ---------- Immersive Fullscreen Present Mode ---------- */}
      {presentMode && activeSlide ? (
        <div
          ref={presentRef}
          className="fyra-deck-present"
          role="dialog"
          aria-modal="true"
          aria-label="全屏放映模式"
        >
          <div className="fd-present-stage">
            <SlideRenderer
              slide={activeSlide}
              theme={activeDeck.theme}
              slideIndex={slideIndex}
              totalSlides={activeDeck.slides.length}
              deck={activeDeck}
              interactive={false}
            />
          </div>

          {presentNotesOpen ? (
            <div className="fd-present-notes">
              <strong>演讲者备注：</strong>
              {activeSlide.notes && activeSlide.notes.trim().length > 0
                ? activeSlide.notes
                : '本页暂无演讲者备注。'}
            </div>
          ) : null}

          <div className="fd-present-hud">
            <button type="button" disabled={slideIndex <= 0} onClick={goPrev}>
              ← 上一页
            </button>
            <span style={{ padding: '0 6px', fontVariantNumeric: 'tabular-nums' }}>
              {slideIndex + 1} / {activeDeck.slides.length}
            </span>
            <button
              type="button"
              disabled={slideIndex >= activeDeck.slides.length - 1}
              onClick={goNext}
            >
              下一页 →
            </button>
            <button
              type="button"
              onClick={() => setPresentNotesOpen(v => !v)}
            >
              备注 (N)
            </button>
            <button type="button" onClick={exitPresentMode}>
              退出 (Esc)
            </button>
          </div>

          <div
            className="fd-present-progress"
            style={{
              width: `${(((slideIndex + 1) / Math.max(1, activeDeck.slides.length)) * 100).toFixed(2)}%`,
            }}
          />
        </div>
      ) : null}
    </div>
  )
}
