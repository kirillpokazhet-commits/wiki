import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  Bookmark,
  Clock,
  FolderOpen,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { PLAYBOOK_CATEGORIES, PLAYBOOKS } from '../content/playbooks'
import { PlaybookCategory } from '../content/types'
import { CopyButton } from './CopyButton'

interface PlaybooksViewProps {
  initialCategory?: PlaybookCategory | 'all' | 'saved'
  isBookmarked: (key: string) => boolean
  onToggleBookmark: (key: string) => void
}

export function PlaybooksView({
  initialCategory = 'all',
  isBookmarked,
  onToggleBookmark,
}: PlaybooksViewProps) {
  const [category, setCategory] = useState<PlaybookCategory | 'all' | 'saved'>(
    initialCategory
  )
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PLAYBOOKS.filter((pb) => {
      if (category === 'saved' && !isBookmarked(`pb:${pb.id}`)) return false
      if (category !== 'all' && category !== 'saved' && pb.category !== category) {
        return false
      }
      if (!q) return true
      return (
        pb.title.toLowerCase().includes(q) ||
        pb.whenToOpen.toLowerCase().includes(q) ||
        pb.whereToLook.some((w) => w.toLowerCase().includes(q)) ||
        pb.searchKeywords.some((k) => k.toLowerCase().includes(q))
      )
    })
  }, [category, query, isBookmarked])

  return (
    <div className="wf-page">
      <header className="wf-page__header">
        <div className="wf-page__meta">
          <span className="wf-tag wf-tag--accent">Рабочие инструкции</span>
          <span className="wf-tag">{PLAYBOOKS.length} пошаговых рецептов</span>
          <span className="wf-tag">4 протокола спасения проекта</span>
        </div>
        <h1 className="wf-page__title">Как вносить правки и спасать проект</h1>
        <p className="wf-page__subtitle">
          Конкретные инструкции для ежедневной работы: какой файл открыть, что поменять
          руками за минуту, чего делать нельзя и как откатить любую поломку за 15 секунд.
        </p>
      </header>

      <div className="wf-glossary-controls">
        <div className="wf-input-wrap">
          <Search size={16} />
          <input
            type="text"
            className="wf-input"
            placeholder="Быстрый фильтр: «шрифт», «текст», «белый экран», «telegram», «сломал»..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="wf-icon-btn"
              onClick={() => setQuery('')}
              aria-label="Очистить фильтр"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="wf-chips">
          <button
            type="button"
            className={`wf-chip ${category === 'all' ? 'wf-chip--active' : ''}`}
            onClick={() => setCategory('all')}
          >
            Все ({PLAYBOOKS.length})
          </button>
          {PLAYBOOK_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`wf-chip ${category === cat ? 'wf-chip--active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
          <button
            type="button"
            className={`wf-chip ${category === 'saved' ? 'wf-chip--active' : ''}`}
            onClick={() => setCategory('saved')}
          >
            В закладках
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="wf-empty-box">
          По этому запросу инструкций не найдено — попробуй сбросить фильтр категории.
        </div>
      ) : (
        <div className="wf-lesson-stack">
          {filtered.map((pb) => {
            const saved = isBookmarked(`pb:${pb.id}`)
            return (
              <article
                key={pb.id}
                id={pb.id}
                className={`hb-playbook-card ${
                  pb.isEmergency ? 'hb-playbook-card--emergency' : ''
                }`}
              >
                <div className="wf-lesson-card__top">
                  <div className="wf-page__meta">
                    <span
                      className={`wf-tag ${
                        pb.isEmergency ? 'wf-status-pill--danger' : 'wf-tag--accent'
                      }`}
                    >
                      {pb.category}
                    </span>
                    <span className="wf-reading-time">
                      <Clock size={13} />
                      ~{pb.timeEstimate}
                    </span>
                  </div>

                  <button
                    type="button"
                    className={`wf-icon-btn ${saved ? 'wf-icon-btn--active' : ''}`}
                    onClick={() => onToggleBookmark(`pb:${pb.id}`)}
                    title={saved ? 'Убрать из закладок' : 'В закладки'}
                    aria-label="Закладка"
                  >
                    <Bookmark size={15} />
                  </button>
                </div>

                <h2 className="wf-lesson-card__title">{pb.title}</h2>
                <p className="wf-muted">{pb.whenToOpen}</p>

                {/* Где искать файлы */}
                <div className="hb-where-row">
                  <span className="wf-label wf-label--icon">
                    <FolderOpen size={13} />
                    Куда смотреть:
                  </span>
                  {pb.whereToLook.map((loc, idx) => (
                    <code key={idx} className="wf-inline-code">
                      {loc}
                    </code>
                  ))}
                </div>

                {/* Пошаговый алгоритм */}
                <div className="hb-step-list">
                  {pb.steps.map((st, idx) => (
                    <div key={idx} className="hb-step-item">
                      <span className="hb-step-num">{idx + 1}</span>
                      <div className="hb-step-body">
                        <strong>{st.title}</strong>
                        <p>{st.action}</p>
                        {st.codeOrCommand && (
                          <div className="hb-step-cmd">
                            <pre>{st.codeOrCommand}</pre>
                            <CopyButton
                              text={st.codeOrCommand}
                              label="Копировать"
                              compact
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Наглядное сравнение До / После */}
                {pb.beforeAfter && (
                  <div>
                    <span className="wf-label">
                      Пример правки в файле {pb.beforeAfter.file}:
                    </span>
                    <div className="hb-diff-grid" style={{ marginTop: 6 }}>
                      <div className="hb-diff-panel hb-diff-panel--before">
                        <div className="hb-diff-panel__head">Было</div>
                        <pre>{pb.beforeAfter.before}</pre>
                      </div>
                      <div className="hb-diff-panel hb-diff-panel--after">
                        <div className="hb-diff-panel__head">Стало</div>
                        <pre>{pb.beforeAfter.after}</pre>
                      </div>
                    </div>
                    <p
                      className="wf-muted"
                      style={{ fontSize: '12.5px', marginTop: 6 }}
                    >
                      {pb.beforeAfter.note}
                    </p>
                  </div>
                )}

                {/* Чего делать нельзя */}
                <div className="wf-triage-dont">
                  <AlertTriangle size={15} />
                  <span>
                    <strong>Чего делать нельзя:</strong> {pb.dontDo}
                  </span>
                </div>

                {/* Готовый промпт для агента */}
                <div className="wf-prompt-box">
                  <div className="wf-prompt-box__head">
                    <span className="wf-label wf-label--icon">
                      <Sparkles size={13} />
                      Готовый запрос, если поручаешь это ИИ-агенту
                    </span>
                    <CopyButton text={pb.readyPrompt} compact />
                  </div>
                  <p className="wf-prompt-text">«{pb.readyPrompt}»</p>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
