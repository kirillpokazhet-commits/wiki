import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  BookOpen,
  FileText,
  Layers,
  Search,
  Wrench,
  X,
} from 'lucide-react'
import { SKILLS_CATALOG } from '../content/arsenal'
import { CURRICULUM_STAGES } from '../content/curriculum'
import { PLAYBOOKS } from '../content/playbooks'
import { HOSTING_GUIDES, NICHE_BLUEPRINTS } from '../content/stackNavigator'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectLesson: (stageId: string, lessonId: string) => void
  onSelectPlaybook: (playbookId: string) => void
  onSelectNiche: (nicheId: string) => void
  onSelectHosting: () => void
  onSelectSkill: (skillId: string) => void
}

const QUICK_SUGGESTIONS = [
  'сломал сайт',
  'VITE_ ключи',
  'поменять шрифт',
  'хостинг РФ',
  'где искать скиллы',
  'RLS Supabase',
  'PWA',
  'Лестница 5 проектов',
]

export function SearchModal({
  isOpen,
  onClose,
  onSelectLesson,
  onSelectPlaybook,
  onSelectNiche,
  onSelectHosting,
  onSelectSkill,
}: SearchModalProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (!isOpen) return
    setQuery('')
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return null

    const playbooks = PLAYBOOKS.filter(
      (pb) =>
        pb.title.toLowerCase().includes(q) ||
        pb.whenToOpen.toLowerCase().includes(q) ||
        pb.dontDo.toLowerCase().includes(q) ||
        pb.searchKeywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 5)

    const lessons = CURRICULUM_STAGES.flatMap((stage) =>
      stage.lessons
        .filter(
          (l) =>
            l.title.toLowerCase().includes(q) ||
            l.summary.toLowerCase().includes(q) ||
            l.paragraphs.some((p) => p.toLowerCase().includes(q))
        )
        .map((lesson) => ({ stage, lesson }))
    ).slice(0, 6)

    const niches = NICHE_BLUEPRINTS.filter(
      (n) =>
        n.name.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.recommendedStack.frontend.toLowerCase().includes(q) ||
        n.recommendedStack.dataAndBackend.toLowerCase().includes(q)
    )

    const hostings = HOSTING_GUIDES.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.bestFor.toLowerCase().includes(q) ||
        h.worksInRussia.toLowerCase().includes(q) ||
        (q.includes('хостинг') || q.includes('рф') || q.includes('деплой'))
    ).slice(0, 3)

    const skills = SKILLS_CATALOG.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.whatItSolves.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        q.includes('скилл')
    ).slice(0, 4)

    return { playbooks, lessons, niches, hostings, skills }
  }, [query])

  if (!isOpen) return null

  const hasAnyResult =
    results &&
    (results.playbooks.length > 0 ||
      results.lessons.length > 0 ||
      results.niches.length > 0 ||
      results.hostings.length > 0 ||
      results.skills.length > 0)

  return (
    <div className="wf-overlay" onClick={onClose}>
      <div
        className="wf-search-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Поиск по руководству"
      >
        <div className="wf-search-modal__bar">
          <Search size={17} />
          <input
            ref={inputRef}
            type="text"
            className="wf-search-modal__input"
            placeholder="Напиши вопрос: «сломал проект», «шрифт», «хостинг», «скиллы», «PWA»..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="wf-icon-btn"
            onClick={onClose}
            aria-label="Закрыть поиск"
          >
            <X size={16} />
          </button>
        </div>

        <div className="wf-search-modal__body">
          {!results ? (
            <div className="wf-search-empty">
              <span className="wf-label">Популярные рабочие вопросы:</span>
              <div className="wf-chips">
                {QUICK_SUGGESTIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="wf-chip"
                    onClick={() => setQuery(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : !hasAnyResult ? (
            <div className="wf-empty-box">
              По запросу «{query}» ничего не нашлось. Попробуй короче: например,
              «шрифт», «хостинг», «откат», «скилл», «лендинг».
            </div>
          ) : (
            <div className="wf-search-results">
              {results.playbooks.length > 0 && (
                <div className="wf-search-group">
                  <span className="wf-label">Пошаговые инструкции и спасение</span>
                  {results.playbooks.map((pb) => (
                    <button
                      key={pb.id}
                      type="button"
                      className="wf-search-row"
                      onClick={() => {
                        onSelectPlaybook(pb.id)
                        onClose()
                      }}
                    >
                      {pb.isEmergency ? (
                        <AlertTriangle size={15} />
                      ) : (
                        <FileText size={15} />
                      )}
                      <div>
                        <div className="wf-search-row__title">{pb.title}</div>
                        <div className="wf-search-row__sub">{pb.whenToOpen}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {results.lessons.length > 0 && (
                <div className="wf-search-group">
                  <span className="wf-label">Уроки программы обучения</span>
                  {results.lessons.map(({ stage, lesson }) => (
                    <button
                      key={lesson.id}
                      type="button"
                      className="wf-search-row"
                      onClick={() => {
                        onSelectLesson(stage.id, lesson.id)
                        onClose()
                      }}
                    >
                      <BookOpen size={15} />
                      <div>
                        <div className="wf-search-row__title">
                          Ступень {stage.number} · {lesson.title}
                        </div>
                        <div className="wf-search-row__sub">{lesson.summary}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {(results.niches.length > 0 || results.hostings.length > 0) && (
                <div className="wf-search-group">
                  <span className="wf-label">Стеки, ниши и хостинги</span>
                  {results.niches.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      className="wf-search-row"
                      onClick={() => {
                        onSelectNiche(n.id)
                        onClose()
                      }}
                    >
                      <Layers size={15} />
                      <div>
                        <div className="wf-search-row__title">{n.name}</div>
                        <div className="wf-search-row__sub">{n.summary}</div>
                      </div>
                    </button>
                  ))}
                  {results.hostings.map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      className="wf-search-row"
                      onClick={() => {
                        onSelectHosting()
                        onClose()
                      }}
                    >
                      <Layers size={15} />
                      <div>
                        <div className="wf-search-row__title">Хостинг: {h.name}</div>
                        <div className="wf-search-row__sub">{h.bestFor}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {results.skills.length > 0 && (
                <div className="wf-search-group">
                  <span className="wf-label">Скиллы для агента</span>
                  {results.skills.map((sk) => (
                    <button
                      key={sk.id}
                      type="button"
                      className="wf-search-row"
                      onClick={() => {
                        onSelectSkill(sk.id)
                        onClose()
                      }}
                    >
                      <Wrench size={15} />
                      <div>
                        <div className="wf-search-row__title">Скилл: {sk.name}</div>
                        <div className="wf-search-row__sub">{sk.whatItSolves}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
