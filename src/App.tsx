import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  BookOpen,
  Check,
  FileText,
  Layers,
  Menu,
  Moon,
  RotateCcw,
  Search,
  Sun,
  Wrench,
  X,
} from 'lucide-react'
import { ArsenalSubTab, ArsenalView } from './components/ArsenalView'
import { CurriculumView } from './components/CurriculumView'
import { PlaybooksView } from './components/PlaybooksView'
import { SearchModal } from './components/SearchModal'
import { NavigatorSubTab, StackNavigatorView } from './components/StackNavigatorView'
import { PROJECT_CHECKLISTS, SKILLS_CATALOG } from './content/arsenal'
import { CURRICULUM_PHASES, CURRICULUM_STAGES } from './content/curriculum'
import { PLAYBOOKS } from './content/playbooks'
import { NICHE_BLUEPRINTS } from './content/stackNavigator'
import { LessonCrossLink, PlaybookCategory } from './content/types'
import { useProgress } from './hooks/useProgress'
import { useTheme } from './hooks/useTheme'

type MainTab = 'curriculum' | 'playbooks' | 'navigator' | 'arsenal'

export function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('curriculum')
  const [activeStageId, setActiveStageId] = useState<string>('stage-1')
  const [playbookInitialCat, setPlaybookInitialCat] = useState<
    PlaybookCategory | 'all' | 'saved'
  >('all')
  const [playbookKey, setPlaybookKey] = useState(0)
  const [navSubTab, setNavSubTab] = useState<NavigatorSubTab>('niches')
  const [navNicheId, setNavNicheId] = useState<string>(NICHE_BLUEPRINTS[0].id)
  const [navKey, setNavKey] = useState(0)
  const [arsenalSubTab, setArsenalSubTab] = useState<ArsenalSubTab>('skills')
  const [arsenalChecklistId, setArsenalChecklistId] = useState<string>(
    PROJECT_CHECKLISTS[0].id
  )
  const [arsenalKey, setArsenalKey] = useState(0)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)

  const { theme, toggleTheme } = useTheme()
  const {
    progress,
    toggleLesson,
    toggleChecklistItem,
    resetChecklistItems,
    toggleBookmark,
    isBookmarked,
    setNote,
    resetAll,
  } = useProgress()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsSearchOpen((prev) => !prev)
      }
    }
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!isMobileMenuOpen && !isSearchOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [isMobileMenuOpen, isSearchOpen])

  const activeStage = useMemo(
    () =>
      CURRICULUM_STAGES.find((s) => s.id === activeStageId) ??
      CURRICULUM_STAGES[0],
    [activeStageId]
  )

  const totalLessons = useMemo(
    () => CURRICULUM_STAGES.reduce((acc, s) => acc + s.lessons.length, 0),
    []
  )

  const progressPct = totalLessons
    ? Math.round((progress.completedLessons.length / totalLessons) * 100)
    : 0

  const openStage = (stageId: string, scrollToLessonId?: string) => {
    setActiveStageId(stageId)
    setActiveTab('curriculum')
    setIsMobileMenuOpen(false)
    if (scrollToLessonId) {
      window.setTimeout(() => {
        document
          .getElementById(scrollToLessonId)
          ?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const openPlaybooks = (
    cat: PlaybookCategory | 'all' | 'saved' = 'all',
    scrollToId?: string
  ) => {
    setPlaybookInitialCat(cat)
    setPlaybookKey((k) => k + 1)
    setActiveTab('playbooks')
    setIsMobileMenuOpen(false)
    if (scrollToId) {
      window.setTimeout(() => {
        document.getElementById(scrollToId)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const openNavigator = (sub: NavigatorSubTab = 'niches', nicheId?: string) => {
    setNavSubTab(sub)
    if (nicheId) setNavNicheId(nicheId)
    setNavKey((k) => k + 1)
    setActiveTab('navigator')
    setIsMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openArsenal = (
    sub: ArsenalSubTab = 'skills',
    scrollToId?: string,
    checklistId?: string
  ) => {
    setArsenalSubTab(sub)
    if (checklistId) setArsenalChecklistId(checklistId)
    setArsenalKey((k) => k + 1)
    setActiveTab('arsenal')
    setIsMobileMenuOpen(false)
    if (scrollToId) {
      window.setTimeout(() => {
        document.getElementById(scrollToId)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleFollowCrossLink = (link: LessonCrossLink) => {
    switch (link.kind) {
      case 'stage':
        openStage(link.targetId, link.lessonId)
        break
      case 'playbook':
        openPlaybooks('all', link.targetId)
        break
      case 'niche':
        openNavigator('niches', link.targetId)
        break
      case 'hosting':
        openNavigator('hostings')
        break
      case 'languages':
        openNavigator('languages')
        break
      case 'skill':
        openArsenal('skills', link.targetId)
        break
      case 'rules':
        openArsenal('rules')
        break
      case 'checklist':
        openArsenal('checklists', undefined, link.targetId)
        break
    }
  }

  return (
    <div className="wf-app" data-phase={activeStage.phaseNumber}>
      {/* Верхняя панель + тонкая scroll-driven полоса чтения */}
      <header className="wf-topbar">
        <span
          className="wf-scroll-bar"
          style={{ width: `${scrollPct}%` }}
          aria-hidden="true"
        />
        <div className="wf-topbar__left">
          <button
            type="button"
            className="wf-icon-btn wf-mobile-only"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Открыть меню фаз и модулей"
          >
            <Menu size={17} />
          </button>

          <button
            type="button"
            className="wf-brand"
            onClick={() => openStage('stage-1')}
          >
            <span className="wf-brand__mark" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 3h14v6H11l8 8v4H5v-8h8L5 5V3z" />
              </svg>
            </span>
            <span className="wf-brand__text">
              <strong>Путь Вайбкодера</strong>
              <span className="wf-brand__sub wf-desktop-only">
                5 фаз · 10 модулей · {totalLessons} урок
              </span>
            </span>
          </button>
        </div>

        <button
          type="button"
          className="wf-search-trigger"
          onClick={() => setIsSearchOpen(true)}
        >
          <Search size={14} />
          <span className="wf-search-trigger__placeholder">
            Поиск по урокам, инструкциям и стекам…
          </span>
          <kbd className="wf-kbd wf-desktop-only">Ctrl K</kbd>
        </button>

        <div className="wf-topbar__right">
          <div
            className="wf-progress-mini wf-desktop-only"
            title={`Пройдено ${progress.completedLessons.length} из ${totalLessons} уроков`}
          >
            <span>
              {progress.completedLessons.length}/{totalLessons}
            </span>
            <span className="wf-progress-mini__track">
              <span
                className="wf-progress-mini__fill"
                style={{ width: `${progressPct}%` }}
              />
            </span>
          </div>

          <button
            type="button"
            className="wf-icon-btn"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            aria-label="Переключить тему"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </header>

      <div className="wf-shell">
        {isMobileMenuOpen && (
          <div
            className="wf-overlay wf-mobile-only"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Боковая навигация */}
        <aside
          className={`wf-sidebar ${isMobileMenuOpen ? 'wf-sidebar--open' : ''}`}
        >
          <div className="wf-sidebar__mobile-head wf-mobile-only">
            <strong>Навигация</strong>
            <button
              type="button"
              className="wf-icon-btn"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Закрыть меню"
            >
              <X size={16} />
            </button>
          </div>

          <nav className="wf-nav-group" aria-label="Главные разделы">
            <span className="wf-label">Разделы</span>

            <button
              type="button"
              className={`wf-nav-item ${
                activeTab === 'curriculum' ? 'wf-nav-item--active' : ''
              }`}
              onClick={() => openStage(activeStageId)}
            >
              <BookOpen size={15} />
              <span>Программа</span>
              <span className="wf-count">
                {progress.completedLessons.length}/{totalLessons}
              </span>
            </button>

            <button
              type="button"
              className={`wf-nav-item ${
                activeTab === 'playbooks' ? 'wf-nav-item--active' : ''
              }`}
              onClick={() => openPlaybooks('all')}
            >
              <FileText size={15} />
              <span>Инструкции</span>
              <span className="wf-count">{PLAYBOOKS.length}</span>
            </button>

            <button
              type="button"
              className={`wf-nav-item ${
                activeTab === 'navigator' ? 'wf-nav-item--active' : ''
              }`}
              onClick={() => openNavigator('niches')}
            >
              <Layers size={15} />
              <span>Стеки и ниши</span>
              <span className="wf-count">{NICHE_BLUEPRINTS.length}</span>
            </button>

            <button
              type="button"
              className={`wf-nav-item ${
                activeTab === 'arsenal' ? 'wf-nav-item--active' : ''
              }`}
              onClick={() => openArsenal('skills')}
            >
              <Wrench size={15} />
              <span>Арсенал и Rules</span>
              <span className="wf-count">{SKILLS_CATALOG.length}</span>
            </button>

            <button
              type="button"
              className="wf-nav-item wf-nav-item--danger"
              onClick={() => openPlaybooks('Аварийка: если сломал')}
            >
              <AlertTriangle size={15} />
              <span>Аварийка: откат</span>
            </button>
          </nav>

          {/* Дерево из 5 фаз и 10 модулей */}
          <div className="wf-nav-group">
            <span className="wf-label">Маршрут · 5 фаз</span>
            {CURRICULUM_PHASES.map((phase) => (
              <div key={phase.phaseNumber} className="hb-phase-group">
                <span className="hb-phase-label">
                  <span
                    className="hb-phase-dot"
                    style={{
                      background: `var(--pastel-${phase.phaseNumber})`,
                    }}
                  />
                  <span>{phase.phaseTitle}</span>
                </span>
                <div className="wf-module-list">
                  {phase.stages.map((st) => {
                    const doneCount = st.lessons.filter((l) =>
                      progress.completedLessons.includes(l.id)
                    ).length
                    const allDone = doneCount === st.lessons.length
                    const isActive =
                      activeTab === 'curriculum' && st.id === activeStage.id

                    return (
                      <button
                        key={st.id}
                        type="button"
                        className={`wf-module-item ${
                          isActive ? 'wf-module-item--active' : ''
                        } ${allDone ? 'wf-module-item--done' : ''}`}
                        onClick={() => openStage(st.id)}
                      >
                        <span className="wf-module-item__num">
                          {allDone ? (
                            <Check size={12} />
                          ) : (
                            String(st.number).padStart(2, '0')
                          )}
                        </span>
                        <span className="wf-module-item__title">
                          {st.shortTitle}
                        </span>
                        <span className="wf-module-item__meta">
                          {doneCount}/{st.lessons.length}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="wf-sidebar__note">
            <span>Прогресс и заметки сохраняются локально в браузере.</span>
            {progress.completedLessons.length > 0 && (
              <button
                type="button"
                className="wf-link-btn"
                onClick={() => {
                  if (window.confirm('Сбросить весь прогресс уроков и чек-листов?')) {
                    resetAll()
                  }
                }}
              >
                <RotateCcw size={12} />
                <span>Сбросить прогресс</span>
              </button>
            )}
          </div>
        </aside>

        {/* Центральная область */}
        <main className="wf-main">
          {activeTab === 'curriculum' && (
            <CurriculumView
              stage={activeStage}
              completedLessons={progress.completedLessons}
              onToggleLesson={toggleLesson}
              isBookmarked={isBookmarked}
              onToggleBookmark={toggleBookmark}
              stageNote={progress.personalNotes[activeStage.id] ?? ''}
              onChangeStageNote={(txt) => setNote(activeStage.id, txt)}
              onSelectStage={(id, lessonId) => openStage(id, lessonId)}
              onFollowCrossLink={handleFollowCrossLink}
            />
          )}

          {activeTab === 'playbooks' && (
            <PlaybooksView
              key={playbookKey}
              initialCategory={playbookInitialCat}
              isBookmarked={isBookmarked}
              onToggleBookmark={toggleBookmark}
            />
          )}

          {activeTab === 'navigator' && (
            <StackNavigatorView
              key={navKey}
              initialSubTab={navSubTab}
              initialNicheId={navNicheId}
            />
          )}

          {activeTab === 'arsenal' && (
            <ArsenalView
              key={arsenalKey}
              initialSubTab={arsenalSubTab}
              initialChecklistId={arsenalChecklistId}
              checkedItems={progress.checkedItems}
              onToggleChecklistItem={toggleChecklistItem}
              onResetChecklist={resetChecklistItems}
              isBookmarked={isBookmarked}
              onToggleBookmark={toggleBookmark}
            />
          )}
        </main>
      </div>

      {/* Нижняя мобильная панель */}
      <nav className="wf-bottom-bar wf-mobile-only" aria-label="Мобильное меню">
        <button
          type="button"
          className={`wf-bottom-tab ${
            activeTab === 'curriculum' ? 'wf-bottom-tab--active' : ''
          }`}
          onClick={() => openStage(activeStageId)}
        >
          <BookOpen size={17} />
          <span>Программа</span>
        </button>
        <button
          type="button"
          className={`wf-bottom-tab ${
            activeTab === 'playbooks' ? 'wf-bottom-tab--active' : ''
          }`}
          onClick={() => openPlaybooks('all')}
        >
          <FileText size={17} />
          <span>Инструкции</span>
        </button>
        <button
          type="button"
          className={`wf-bottom-tab ${
            activeTab === 'navigator' ? 'wf-bottom-tab--active' : ''
          }`}
          onClick={() => openNavigator('niches')}
        >
          <Layers size={17} />
          <span>Стеки</span>
        </button>
        <button
          type="button"
          className={`wf-bottom-tab ${
            activeTab === 'arsenal' ? 'wf-bottom-tab--active' : ''
          }`}
          onClick={() => openArsenal('skills')}
        >
          <Wrench size={17} />
          <span>Арсенал</span>
        </button>
      </nav>

      {/* Поиск Ctrl + K */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectLesson={(stageId, lessonId) => openStage(stageId, lessonId)}
        onSelectPlaybook={(pbId) => openPlaybooks('all', pbId)}
        onSelectNiche={(nicheId) => openNavigator('niches', nicheId)}
        onSelectHosting={() => openNavigator('hostings')}
        onSelectSkill={(skillId) => openArsenal('skills', skillId)}
      />
    </div>
  )
}
