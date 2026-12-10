import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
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
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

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
    <div className="wf-app">
      {/* Верхняя панель */}
      <header className="wf-topbar">
        <div className="wf-topbar__left">
          <button
            type="button"
            className="wf-icon-btn wf-mobile-only"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Открыть меню фаз и модулей"
          >
            <Menu size={18} />
          </button>

          <button
            type="button"
            className="wf-brand"
            onClick={() => openStage('stage-1')}
          >
            <span className="wf-brand__mark">P</span>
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
          <Search size={15} />
          <span className="wf-search-trigger__placeholder">
            Поиск: «сломал сайт», «VITE_ ключи», «хостинг РФ», «скиллы»…
          </span>
          <kbd className="wf-kbd wf-desktop-only">Ctrl K</kbd>
        </button>

        <div className="wf-topbar__right">
          <span className="wf-progress-pill wf-desktop-only">
            Пройдено: {progress.completedLessons.length} / {totalLessons}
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
            <strong>5 фаз и рабочие разделы</strong>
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
            <span className="wf-label">Рабочий центр</span>

            <button
              type="button"
              className={`wf-nav-item ${
                activeTab === 'curriculum' ? 'wf-nav-item--active' : ''
              }`}
              onClick={() => openStage(activeStageId)}
            >
              <BookOpen size={16} />
              <span>Программа обучения</span>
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
              <FileText size={16} />
              <span>Инструкции по правкам</span>
              <span className="wf-count">{PLAYBOOKS.length}</span>
            </button>

            <button
              type="button"
              className={`wf-nav-item ${
                activeTab === 'navigator' ? 'wf-nav-item--active' : ''
              }`}
              onClick={() => openNavigator('niches')}
            >
              <Layers size={16} />
              <span>Стеки, языки и ниши</span>
              <span className="wf-count">{NICHE_BLUEPRINTS.length}</span>
            </button>

            <button
              type="button"
              className={`wf-nav-item ${
                activeTab === 'arsenal' ? 'wf-nav-item--active' : ''
              }`}
              onClick={() => openArsenal('skills')}
            >
              <Wrench size={16} />
              <span>Скиллы, Rules и Чек-листы</span>
              <span className="wf-count">{SKILLS_CATALOG.length}</span>
            </button>

            <button
              type="button"
              className="wf-nav-item"
              style={{ color: 'var(--danger-text)', marginTop: 4 }}
              onClick={() => openPlaybooks('Аварийка: если сломал')}
            >
              <AlertTriangle size={16} />
              <span>Аварийка: если сломал</span>
            </button>
          </nav>

          {/* 5 взаимосвязанных фаз и 10 модулей */}
          <div className="wf-nav-group">
            <span className="wf-label">Система из 5 фаз (от 0 до профи)</span>
            {CURRICULUM_PHASES.map((phase) => (
              <div key={phase.phaseNumber} className="hb-phase-group">
                <span className="hb-phase-label">{phase.phaseTitle}</span>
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
                        }`}
                        onClick={() => openStage(st.id)}
                      >
                        <span className="wf-module-item__num">
                          {allDone ? <CheckCircle2 size={13} /> : st.number}
                        </span>
                        <span className="wf-module-item__body">
                          <span className="wf-module-item__title">
                            {st.shortTitle}
                          </span>
                          <span className="wf-module-item__meta">
                            Уроков: {doneCount}/{st.lessons.length}
                          </span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="wf-sidebar__note">
            <strong>Локальное сохранение</strong>
            <span>
              Все твои отметки уроков, галочки чек-листов, закладки и личные заметки
              сохраняются в браузере.
            </span>
            {progress.completedLessons.length > 0 && (
              <button
                type="button"
                className="wf-link-btn"
                style={{ alignSelf: 'flex-start', marginTop: 4 }}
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
          <BookOpen size={18} />
          <span>Программа</span>
        </button>
        <button
          type="button"
          className={`wf-bottom-tab ${
            activeTab === 'playbooks' ? 'wf-bottom-tab--active' : ''
          }`}
          onClick={() => openPlaybooks('all')}
        >
          <FileText size={18} />
          <span>Инструкции</span>
        </button>
        <button
          type="button"
          className={`wf-bottom-tab ${
            activeTab === 'navigator' ? 'wf-bottom-tab--active' : ''
          }`}
          onClick={() => openNavigator('niches')}
        >
          <Layers size={18} />
          <span>Стеки и ниши</span>
        </button>
        <button
          type="button"
          className={`wf-bottom-tab ${
            activeTab === 'arsenal' ? 'wf-bottom-tab--active' : ''
          }`}
          onClick={() => openArsenal('skills')}
        >
          <Wrench size={18} />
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
