import { useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  FlaskConical,
  Info,
  Layers,
  Menu,
  Moon,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Tag,
  X,
} from 'lucide-react'
import { AntigravityWorkbench } from './components/AntigravityWorkbench'
import { ArchitectureExplorer } from './components/ArchitectureExplorer'
import { CaseSimulator } from './components/CaseSimulator'
import { CopyButton } from './components/CopyButton'
import { DeployPipelineSimulator } from './components/DeployPipelineSimulator'
import { EmergencyTriage } from './components/EmergencyTriage'
import { FileTreeExplorer } from './components/FileTreeExplorer'
import { GitBranchSandbox } from './components/GitBranchSandbox'
import { LaunchChecklist } from './components/LaunchChecklist'
import { QuotaAdvisor } from './components/QuotaAdvisor'
import { RichText } from './components/RichText'
import { SearchModal } from './components/SearchModal'
import { TermDrawer } from './components/TermDrawer'
import { PRACTICE_CASES } from './content/cases'
import {
  GLOSSARY_CATEGORY_LABELS,
  GLOSSARY_MAP,
  GLOSSARY_TERMS,
} from './content/glossary'
import { BOOK_MODULES } from './content/modules'
import { PROMPT_LIBRARY } from './content/prompts'
import { TermCategory } from './content/types'
import { useProgress } from './hooks/useProgress'
import { useTheme } from './hooks/useTheme'

type TabId = 'book' | 'cases' | 'glossary' | 'prompts'

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('book')
  const [activeModuleId, setActiveModuleId] = useState<string>('module-1')
  const [activeTermId, setActiveTermId] = useState<string | null>(null)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [glossaryFilter, setGlossaryFilter] = useState<TermCategory | 'all' | 'saved'>('all')
  const [glossaryQuery, setGlossaryQuery] = useState('')
  const [caseFilterModule, setCaseFilterModule] = useState<string>('all')
  const { theme, toggleTheme } = useTheme()

  const {
    progress,
    toggleLesson,
    selectCaseOption,
    resetCase,
    toggleBookmark,
    isBookmarked,
    resetAll,
  } = useProgress()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const activeModule = useMemo(
    () => BOOK_MODULES.find((m) => m.id === activeModuleId) ?? BOOK_MODULES[0],
    [activeModuleId]
  )

  const totalReadyLessons = useMemo(
    () => BOOK_MODULES.reduce((acc, m) => acc + m.lessons.length, 0),
    []
  )

  const solvedOptimalCount = useMemo(
    () =>
      PRACTICE_CASES.filter((c) => {
        const picked = progress.solvedCases[c.id]
        return c.options.find((o) => o.id === picked)?.status === 'optimal'
      }).length,
    [progress.solvedCases]
  )

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase()
    return GLOSSARY_TERMS.filter((term) => {
      if (glossaryFilter === 'saved' && !isBookmarked(`term:${term.id}`)) {
        return false
      }
      if (
        glossaryFilter !== 'all' &&
        glossaryFilter !== 'saved' &&
        term.category !== glossaryFilter
      ) {
        return false
      }
      if (!q) return true
      return (
        term.simpleName.toLowerCase().includes(q) ||
        term.term.toLowerCase().includes(q) ||
        term.shortExplanation.toLowerCase().includes(q) ||
        term.searchKeywords.some((k) => k.toLowerCase().includes(q))
      )
    })
  }, [glossaryFilter, glossaryQuery, progress.bookmarks])

  const openModule = (moduleId: string) => {
    setActiveModuleId(moduleId)
    setActiveTab('book')
    setIsMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openCaseById = (caseId: string) => {
    setActiveTab('cases')
    setIsMobileMenuOpen(false)
    window.setTimeout(() => {
      document.getElementById(caseId)?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
  }

  const savedTerms = GLOSSARY_TERMS.filter((t) => isBookmarked(`term:${t.id}`))
  const savedLessons = BOOK_MODULES.flatMap((m) =>
    m.lessons
      .filter((l) => isBookmarked(`lesson:${l.id}`))
      .map((l) => ({ moduleId: m.id, moduleNum: m.number, lesson: l }))
  )

  return (
    <div className="wf-app">
      {/* Top Header */}
      <header className="wf-topbar">
        <div className="wf-topbar__left">
          <button
            type="button"
            className="wf-icon-btn wf-mobile-only"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Открыть оглавление модулей"
          >
            <Menu size={18} />
          </button>
          <button
            type="button"
            className="wf-brand"
            onClick={() => openModule('module-1')}
          >
            <span className="wf-brand__mark">W</span>
            <span className="wf-brand__text">
              <strong>Вики Вайбкода</strong>
              <span className="wf-brand__sub wf-desktop-only">Antigravity</span>
            </span>
          </button>
        </div>

        <button
          type="button"
          className="wf-search-trigger"
          onClick={() => setIsSearchOpen(true)}
        >
          <Search size={15} />
          <span className="wf-search-trigger__placeholder">
            Поиск: «сломал сайт», «ветка», «.env»…
          </span>
          <kbd className="wf-kbd wf-desktop-only">Ctrl K</kbd>
        </button>

        <div className="wf-topbar__right">
          <span className="wf-progress-pill wf-desktop-only" title="Пройдено уроков">
            Уроки: {progress.completedLessons.length}/{totalReadyLessons}
          </span>
          <span className="wf-progress-pill wf-desktop-only" title="Решено кейсов">
            Кейсы: {solvedOptimalCount}/{PRACTICE_CASES.length}
          </span>
          <button
            type="button"
            className="wf-icon-btn"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            aria-label="Переключить тему"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      <div className="wf-shell">
        {/* Desktop Sidebar + Mobile Drawer */}
        {isMobileMenuOpen ? (
          <div
            className="wf-overlay wf-mobile-only"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        ) : null}

        <aside
          className={`wf-sidebar ${isMobileMenuOpen ? 'wf-sidebar--open' : ''}`}
          aria-label="Навигация по книге"
        >
          <div className="wf-sidebar__mobile-head wf-mobile-only">
            <strong>Разделы и модули</strong>
            <button
              type="button"
              className="wf-icon-btn"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Закрыть меню"
            >
              <X size={16} />
            </button>
          </div>

          <nav className="wf-nav-group wf-desktop-only">
            <div className="wf-label">Разделы</div>
            <button
              type="button"
              className={`wf-nav-item ${activeTab === 'book' ? 'wf-nav-item--active' : ''}`}
              onClick={() => setActiveTab('book')}
            >
              <BookOpen size={15} />
              <span>Учебник</span>
            </button>
            <button
              type="button"
              className={`wf-nav-item ${activeTab === 'cases' ? 'wf-nav-item--active' : ''}`}
              onClick={() => setActiveTab('cases')}
            >
              <FlaskConical size={15} />
              <span>Симулятор ситуаций</span>
              <span className="wf-count">{PRACTICE_CASES.length}</span>
            </button>
            <button
              type="button"
              className={`wf-nav-item ${activeTab === 'glossary' ? 'wf-nav-item--active' : ''}`}
              onClick={() => setActiveTab('glossary')}
            >
              <Tag size={15} />
              <span>Словарь терминов</span>
              <span className="wf-count">{GLOSSARY_TERMS.length}</span>
            </button>
            <button
              type="button"
              className={`wf-nav-item ${activeTab === 'prompts' ? 'wf-nav-item--active' : ''}`}
              onClick={() => setActiveTab('prompts')}
            >
              <Sparkles size={15} />
              <span>Шпаргалки и закладки</span>
              {progress.bookmarks.length > 0 ? (
                <span className="wf-count">{progress.bookmarks.length}</span>
              ) : null}
            </button>
          </nav>

          <nav className="wf-nav-group">
            <div className="wf-label">Карта книги (7 модулей)</div>
            <div className="wf-module-list">
              {BOOK_MODULES.map((mod) => {
                const isActive = activeTab === 'book' && activeModuleId === mod.id
                const doneInMod = mod.lessons.filter((l) =>
                  progress.completedLessons.includes(l.id)
                ).length
                return (
                  <button
                    key={mod.id}
                    type="button"
                    className={`wf-module-item ${isActive ? 'wf-module-item--active' : ''} ${
                      mod.status === 'planned' ? 'wf-module-item--planned' : ''
                    }`}
                    onClick={() => openModule(mod.id)}
                  >
                    <span className="wf-module-item__num">{mod.number}</span>
                    <span className="wf-module-item__body">
                      <span className="wf-module-item__title">{mod.shortTitle}</span>
                      <span className="wf-module-item__meta">
                        {mod.status === 'ready'
                          ? `Готово · ${doneInMod}/${mod.lessons.length} уроков`
                          : `Каркас · ${mod.plannedStage}`}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </nav>

          <div className="wf-sidebar__note">
            <div className="wf-label">Как править книгу</div>
            <p>
              Тексты лежат в <code className="wf-inline-code">src/content/</code>, цвета и
              темы — в <code className="wf-inline-code">tokens.css</code>.
            </p>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="wf-main">
          {activeTab === 'book' ? (
            <div className="wf-page">
              {/* Mobile horizontal module selector */}
              <div className="wf-mobile-modules wf-mobile-only">
                {BOOK_MODULES.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    className={`wf-chip ${activeModuleId === mod.id ? 'wf-chip--active' : ''}`}
                    onClick={() => openModule(mod.id)}
                  >
                    {mod.number}. {mod.shortTitle}
                  </button>
                ))}
              </div>

              <header className="wf-page__header">
                <div className="wf-page__meta">
                  <span className="wf-tag wf-tag--accent">Модуль {activeModule.number} из 7</span>
                  {activeModule.status === 'ready' ? (
                    <span className="wf-tag">Доступен</span>
                  ) : (
                    <span className="wf-tag wf-tag--muted">
                      Наполним на этапе: {activeModule.plannedStage}
                    </span>
                  )}
                </div>
                <h1 className="wf-page__title">{activeModule.title}</h1>
                <p className="wf-page__subtitle">{activeModule.subtitle}</p>
              </header>

              {activeModule.status === 'ready' ? (
                <>
                  <div className="wf-hint-banner">
                    <Info size={16} />
                    <span>
                      Подсвеченные слова с «терминами» кликабельны: нажми на любой — откроется
                      объяснение, аналогия в Figma и готовый запрос к Antigravity.
                    </span>
                  </div>

                  <div className="wf-lesson-stack">
                    {activeModule.lessons.map((lesson) => {
                      const isDone = progress.completedLessons.includes(lesson.id)
                      const isSaved = isBookmarked(`lesson:${lesson.id}`)
                      return (
                        <section key={lesson.id} className="wf-lesson-card">
                          <div className="wf-lesson-card__top">
                            <span className="wf-reading-time">
                              <Clock size={13} />
                              <span>~{lesson.readingMinutes} мин</span>
                            </span>
                            <div className="wf-lesson-card__actions">
                              <button
                                type="button"
                                className={`wf-icon-btn ${isSaved ? 'wf-icon-btn--active' : ''}`}
                                onClick={() => toggleBookmark(`lesson:${lesson.id}`)}
                                title={isSaved ? 'Убрать из закладок' : 'В закладки'}
                                aria-label="В закладки"
                              >
                                <Bookmark
                                  size={15}
                                  fill={isSaved ? 'currentColor' : 'none'}
                                />
                              </button>
                              <button
                                type="button"
                                className={`wf-btn wf-btn--sm ${isDone ? 'wf-btn--active' : ''}`}
                                onClick={() => toggleLesson(lesson.id)}
                              >
                                {isDone ? (
                                  <CheckCircle2 size={14} />
                                ) : (
                                  <Circle size={14} />
                                )}
                                <span>{isDone ? 'Пройдено' : 'Отметить пройденным'}</span>
                              </button>
                            </div>
                          </div>

                          <h2 className="wf-lesson-card__title">{lesson.title}</h2>

                          <div className="wf-prose">
                            {lesson.paragraphs.map((p, idx) => (
                              <p key={idx}>
                                <RichText text={p} onOpenTerm={setActiveTermId} />
                              </p>
                            ))}
                          </div>

                          {lesson.analogies ? (
                            <div className="wf-analogy-box">
                              <div className="wf-analogy-box__head">
                                <Layers size={14} />
                                <span>Как в Figma → как в проекте</span>
                              </div>
                              <div className="wf-analogy-table">
                                {lesson.analogies.map((row, idx) => (
                                  <div key={idx} className="wf-analogy-row">
                                    <div className="wf-analogy-row__cell">
                                      <span className="wf-label">В Figma</span>
                                      <span>{row.figma}</span>
                                    </div>
                                    <div className="wf-analogy-row__arrow">→</div>
                                    <div className="wf-analogy-row__cell">
                                      <span className="wf-label">В проекте</span>
                                      {row.termId ? (
                                        <button
                                          type="button"
                                          className="wf-inline-link"
                                          onClick={() => setActiveTermId(row.termId!)}
                                        >
                                          {row.code}
                                        </button>
                                      ) : (
                                        <span>{row.code}</span>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : null}

                          {lesson.embedWidget === 'file-tree' ? (
                            <FileTreeExplorer onOpenTerm={setActiveTermId} />
                          ) : null}
                          {lesson.embedWidget === 'git-sandbox' ? (
                            <GitBranchSandbox />
                          ) : null}
                          {lesson.embedWidget === 'deploy-pipeline' ? (
                            <DeployPipelineSimulator />
                          ) : null}
                          {lesson.embedWidget === 'antigravity-workbench' ? (
                            <AntigravityWorkbench />
                          ) : null}
                          {lesson.embedWidget === 'quota-advisor' ? (
                            <QuotaAdvisor />
                          ) : null}
                          {lesson.embedWidget === 'architecture-explorer' ? (
                            <ArchitectureExplorer />
                          ) : null}
                          {lesson.embedWidget === 'launch-checklist' ? (
                            <LaunchChecklist />
                          ) : null}
                          {lesson.embedWidget === 'emergency-triage' ? (
                            <EmergencyTriage />
                          ) : null}

                          {lesson.promptExample ? (
                            <div className="wf-prompt-box">
                              <div className="wf-sheet__prompt-head">
                                <span className="wf-label wf-label--icon">
                                  <Sparkles size={14} />
                                  <span>{lesson.promptExample.label}</span>
                                </span>
                                <CopyButton
                                  text={lesson.promptExample.text}
                                  label="Копировать"
                                  compact
                                />
                              </div>
                              <p className="wf-prompt-text">«{lesson.promptExample.text}»</p>
                            </div>
                          ) : null}

                          {lesson.callout ? (
                            <div
                              className={`wf-callout wf-callout--${lesson.callout.type}`}
                            >
                              <div className="wf-callout__head">
                                <AlertCircle size={15} />
                                <strong>{lesson.callout.title}</strong>
                              </div>
                              <p>{lesson.callout.text}</p>
                            </div>
                          ) : null}
                        </section>
                      )
                    })}
                  </div>
                </>
              ) : (
                <section className="wf-planned-card">
                  <div className="wf-planned-card__head">
                    <span className="wf-tag wf-tag--muted">
                      Каркас прототипа · наполним на {activeModule.plannedStage}
                    </span>
                    <h2>Что будет внутри этого модуля</h2>
                  </div>

                  {activeModule.plannedTopics ? (
                    <ul className="wf-planned-list">
                      {activeModule.plannedTopics.map((topic, idx) => (
                        <li key={idx}>{topic}</li>
                      ))}
                    </ul>
                  ) : null}

                  {activeModule.plannedWidget ? (
                    <div className="wf-wireframe-placeholder">
                      <span className="wf-label">Запланированный интерактив</span>
                      <strong>{activeModule.plannedWidget}</strong>
                    </div>
                  ) : null}
                </section>
              )}

              {/* Related Practice Cases inside Module */}
              {activeModule.relatedCaseIds.length > 0 ? (
                <section className="wf-section-block">
                  <div className="wf-section-block__head">
                    <span className="wf-tag">Практика по теме</span>
                    <h2>Проверь себя на рабочей ситуации</h2>
                  </div>
                  <div className="wf-cases-list">
                    {activeModule.relatedCaseIds.map((cid) => {
                      const item = PRACTICE_CASES.find((c) => c.id === cid)
                      if (!item) return null
                      return (
                        <CaseSimulator
                          key={item.id}
                          item={item}
                          selectedOptionId={progress.solvedCases[item.id]}
                          onSelectOption={(optId) => selectCaseOption(item.id, optId)}
                          onReset={() => resetCase(item.id)}
                        />
                      )
                    })}
                  </div>
                </section>
              ) : null}

              {/* Module footer navigation */}
              <div className="wf-module-footer">
                {activeModule.number > 1 ? (
                  <button
                    type="button"
                    className="wf-btn"
                    onClick={() => openModule(`module-${activeModule.number - 1}`)}
                  >
                    ← Модуль {activeModule.number - 1}
                  </button>
                ) : (
                  <span />
                )}
                {activeModule.number < BOOK_MODULES.length ? (
                  <button
                    type="button"
                    className="wf-btn"
                    onClick={() => openModule(`module-${activeModule.number + 1}`)}
                  >
                    Модуль {activeModule.number + 1} →
                  </button>
                ) : null}
              </div>
            </div>
          ) : null}

          {activeTab === 'cases' ? (
            <div className="wf-page">
              <header className="wf-page__header">
                <div className="wf-page__meta">
                  <span className="wf-tag">Практика</span>
                  <span className="wf-tag wf-tag--muted">
                    Оптимально решено: {solvedOptimalCount} из {PRACTICE_CASES.length}
                  </span>
                </div>
                <h1 className="wf-page__title">Симулятор рабочих ситуаций</h1>
                <p className="wf-page__subtitle">
                  Типичные задачи при работе с сайтом в Antigravity IDE. Выбери действие —
                  увидишь последствия и готовую формулировку запроса.
                </p>
              </header>

              <div className="wf-chips">
                <button
                  type="button"
                  className={`wf-chip ${caseFilterModule === 'all' ? 'wf-chip--active' : ''}`}
                  onClick={() => setCaseFilterModule('all')}
                >
                  Все кейсы ({PRACTICE_CASES.length})
                </button>
                {BOOK_MODULES.filter((m) => m.relatedCaseIds.length > 0).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`wf-chip ${caseFilterModule === m.id ? 'wf-chip--active' : ''}`}
                    onClick={() => setCaseFilterModule(m.id)}
                  >
                    Модуль {m.number}: {m.shortTitle}
                  </button>
                ))}
              </div>

              <div className="wf-cases-list">
                {PRACTICE_CASES.filter(
                  (c) => caseFilterModule === 'all' || c.moduleId === caseFilterModule
                ).map((item) => (
                  <div key={item.id} id={item.id}>
                    <CaseSimulator
                      item={item}
                      selectedOptionId={progress.solvedCases[item.id]}
                      onSelectOption={(optId) => selectCaseOption(item.id, optId)}
                      onReset={() => resetCase(item.id)}
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {activeTab === 'glossary' ? (
            <div className="wf-page">
              <header className="wf-page__header">
                <div className="wf-page__meta">
                  <span className="wf-tag">Справочник</span>
                  <span className="wf-tag wf-tag--muted">
                    {GLOSSARY_TERMS.length} базовых терминов
                  </span>
                </div>
                <h1 className="wf-page__title">Словарь терминов</h1>
                <p className="wf-page__subtitle">
                  Ищи по задаче («сломал сайт», «пароль») или по термину («branch», «deploy»).
                  Нажми на карточку, чтобы увидеть аналогию из Figma и пример запроса.
                </p>
              </header>

              <div className="wf-glossary-controls">
                <div className="wf-input-wrap">
                  <Search size={15} className="wf-muted" />
                  <input
                    type="text"
                    className="wf-input"
                    placeholder="Фильтр по слову или проблеме…"
                    value={glossaryQuery}
                    onChange={(e) => setGlossaryQuery(e.target.value)}
                  />
                </div>
                <div className="wf-chips">
                  <button
                    type="button"
                    className={`wf-chip ${glossaryFilter === 'all' ? 'wf-chip--active' : ''}`}
                    onClick={() => setGlossaryFilter('all')}
                  >
                    Все ({GLOSSARY_TERMS.length})
                  </button>
                  <button
                    type="button"
                    className={`wf-chip ${glossaryFilter === 'saved' ? 'wf-chip--active' : ''}`}
                    onClick={() => setGlossaryFilter('saved')}
                  >
                    Закладки ({savedTerms.length})
                  </button>
                  {(Object.keys(GLOSSARY_CATEGORY_LABELS) as TermCategory[]).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`wf-chip ${glossaryFilter === cat ? 'wf-chip--active' : ''}`}
                      onClick={() => setGlossaryFilter(cat)}
                    >
                      {GLOSSARY_CATEGORY_LABELS[cat]}
                    </button>
                  ))}
                </div>
              </div>

              {filteredGlossary.length === 0 ? (
                <div className="wf-empty-box">
                  Ничего не найдено по текущему фильтру. Попробуй очистить поиск.
                </div>
              ) : (
                <div className="wf-glossary-grid">
                  {filteredGlossary.map((term) => {
                    const saved = isBookmarked(`term:${term.id}`)
                    return (
                      <button
                        key={term.id}
                        type="button"
                        className="wf-term-card"
                        onClick={() => setActiveTermId(term.id)}
                      >
                        <div className="wf-term-card__top">
                          <span className="wf-tag wf-tag--muted">
                            {GLOSSARY_CATEGORY_LABELS[term.category]}
                          </span>
                          {saved ? <Bookmark size={14} fill="currentColor" /> : null}
                        </div>
                        <h3 className="wf-term-card__simple">{term.simpleName}</h3>
                        <div className="wf-term-card__exact">«{term.term}»</div>
                        <p className="wf-term-card__desc">{term.shortExplanation}</p>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          ) : null}

          {activeTab === 'prompts' ? (
            <div className="wf-page">
              <header className="wf-page__header">
                <div className="wf-page__meta">
                  <span className="wf-tag">Под рукой</span>
                </div>
                <h1 className="wf-page__title">Шпаргалки и закладки</h1>
                <p className="wf-page__subtitle">
                  Готовые запросы для Antigravity IDE и сохранённые карточки терминов и уроков.
                </p>
              </header>

              <section className="wf-section-block">
                <h2>Готовые промпты (стартовый набор)</h2>
                <div className="wf-prompts-grid">
                  {PROMPT_LIBRARY.map((item) => (
                    <article key={item.id} className="wf-prompt-card">
                      <div className="wf-prompt-card__top">
                        <span className="wf-tag">{item.category}</span>
                        <CopyButton text={item.prompt} label="Копировать" compact />
                      </div>
                      <h3>{item.title}</h3>
                      <p className="wf-muted">{item.whenToUse}</p>
                      <div className="wf-prompt-text">«{item.prompt}»</div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="wf-section-block">
                <h2>Твои закладки ({savedTerms.length + savedLessons.length})</h2>
                {savedTerms.length === 0 && savedLessons.length === 0 ? (
                  <div className="wf-empty-box">
                    Пока пусто. Нажимай иконку закладки на любом уроке или в карточке термина,
                    чтобы собрать здесь личную шпаргалку.
                  </div>
                ) : (
                  <div className="wf-bookmarks-list">
                    {savedLessons.map(({ moduleId, moduleNum, lesson }) => (
                      <button
                        key={lesson.id}
                        type="button"
                        className="wf-bookmark-row"
                        onClick={() => openModule(moduleId)}
                      >
                        <BookOpen size={15} />
                        <span>
                          Модуль {moduleNum} · {lesson.title}
                        </span>
                      </button>
                    ))}
                    {savedTerms.map((term) => (
                      <button
                        key={term.id}
                        type="button"
                        className="wf-bookmark-row"
                        onClick={() => setActiveTermId(term.id)}
                      >
                        <Tag size={15} />
                        <span>
                          {term.simpleName} («{term.term}»)
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </section>

              <section className="wf-section-block wf-reset-box">
                <div>
                  <strong>Прогресс хранится локально в браузере</strong>
                  <p className="wf-muted">
                    Уроки: {progress.completedLessons.length}/{totalReadyLessons} · Кейсы:{' '}
                    {Object.keys(progress.solvedCases).length}/{PRACTICE_CASES.length} ·
                    Закладки: {progress.bookmarks.length}
                  </p>
                </div>
                <button type="button" className="wf-btn wf-btn--sm" onClick={resetAll}>
                  <RotateCcw size={14} />
                  <span>Сбросить прогресс</span>
                </button>
              </section>
            </div>
          ) : null}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar (iPhone-style) */}
      <nav className="wf-bottom-bar wf-mobile-only" aria-label="Нижняя навигация">
        <button
          type="button"
          className={`wf-bottom-tab ${activeTab === 'book' ? 'wf-bottom-tab--active' : ''}`}
          onClick={() => setActiveTab('book')}
        >
          <BookOpen size={19} />
          <span>Учебник</span>
        </button>
        <button
          type="button"
          className={`wf-bottom-tab ${activeTab === 'cases' ? 'wf-bottom-tab--active' : ''}`}
          onClick={() => setActiveTab('cases')}
        >
          <FlaskConical size={19} />
          <span>Кейсы</span>
        </button>
        <button
          type="button"
          className={`wf-bottom-tab ${activeTab === 'glossary' ? 'wf-bottom-tab--active' : ''}`}
          onClick={() => setActiveTab('glossary')}
        >
          <Tag size={19} />
          <span>Словарь</span>
        </button>
        <button
          type="button"
          className={`wf-bottom-tab ${activeTab === 'prompts' ? 'wf-bottom-tab--active' : ''}`}
          onClick={() => setActiveTab('prompts')}
        >
          <Sparkles size={19} />
          <span>Шпаргалки</span>
        </button>
      </nav>

      {/* Term Sheet / Drawer */}
      <TermDrawer
        termId={activeTermId}
        onClose={() => setActiveTermId(null)}
        isBookmarked={activeTermId ? isBookmarked(`term:${activeTermId}`) : false}
        onToggleBookmark={() => {
          if (activeTermId && GLOSSARY_MAP[activeTermId]) {
            toggleBookmark(`term:${activeTermId}`)
          }
        }}
      />

      {/* Global Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onOpenTerm={(termId) => setActiveTermId(termId)}
        onNavigateModule={openModule}
        onNavigateCase={openCaseById}
        onNavigatePrompts={() => setActiveTab('prompts')}
      />
    </div>
  )
}
