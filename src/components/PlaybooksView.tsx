import { useMemo, useState } from 'react'
import { Bookmark, Search, X } from 'lucide-react'
import { PLAYBOOK_CATEGORIES, PLAYBOOKS } from '../content/playbooks'
import { PlaybookCategory } from '../content/types'
import { DiffBlock } from './CodeBlock'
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
        <div className="wf-eyebrow">
          <span>Рабочие инструкции</span>
          <span className="wf-eyebrow__sep">/</span>
          <span>{PLAYBOOKS.length} рецептов</span>
          <span className="wf-eyebrow__sep">·</span>
          <span>4 протокола спасения</span>
        </div>
        <h1 className="wf-page__title">
          Как вносить правки{' '}
          <span
            className="ed-inline-sticker"
            style={{ background: 'var(--pastel-3)' }}
          >
            <span>⚡</span>
            <span>{PLAYBOOKS.length} рецептов</span>
          </span>{' '}
          и спасать проект
        </h1>
        <p className="wf-page__subtitle">
          Какой файл открыть, что поменять руками за минуту, чего делать нельзя и
          как откатить любую поломку за 15 секунд.
        </p>
      </header>

      <div className="wf-glossary-controls">
        <div className="wf-input-wrap">
          <Search size={15} />
          <input
            type="text"
            className="wf-input"
            placeholder="Фильтр: «шрифт», «текст», «белый экран», «telegram», «сломал»..."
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
              <X size={14} />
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
        <div className="hb-lesson-stream">
          {filtered.map((pb) => {
            const saved = isBookmarked(`pb:${pb.id}`)
            return (
              <article key={pb.id} id={pb.id} className="hb-section-card">
                <div className="hb-lesson__top">
                  <div className="wf-eyebrow">
                    <span
                      style={
                        pb.isEmergency ? { color: 'var(--danger-text)' } : undefined
                      }
                    >
                      {pb.category}
                    </span>
                    <span className="wf-eyebrow__sep">·</span>
                    <span>~{pb.timeEstimate}</span>
                  </div>

                  <button
                    type="button"
                    className={`wf-icon-btn ${saved ? 'wf-icon-btn--active' : ''}`}
                    onClick={() => onToggleBookmark(`pb:${pb.id}`)}
                    title={saved ? 'Убрать из закладок' : 'В закладки'}
                    aria-label="Закладка"
                  >
                    <Bookmark size={14} />
                  </button>
                </div>

                <h2 className="hb-lesson__title">{pb.title}</h2>
                <p className="hb-lesson__summary">{pb.whenToOpen}</p>

                <div className="hb-where-row">
                  <span className="wf-label">Файлы:</span>
                  {pb.whereToLook.map((loc, idx) => (
                    <code key={idx} className="wf-inline-code">
                      {loc}
                    </code>
                  ))}
                </div>

                <div className="hb-step-list">
                  {pb.steps.map((st, idx) => (
                    <div key={idx} className="hb-step-item">
                      <span className="hb-step-num">{idx + 1}</span>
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
                  ))}
                </div>

                {pb.beforeAfter && (
                  <DiffBlock
                    file={pb.beforeAfter.file}
                    before={pb.beforeAfter.before}
                    after={pb.beforeAfter.after}
                    note={pb.beforeAfter.note}
                  />
                )}

                <div className="hb-note hb-note--warning">
                  <strong className="hb-note__title">Чего делать нельзя</strong>
                  <p>{pb.dontDo}</p>
                </div>

                <div className="wf-prompt-box">
                  <div className="wf-prompt-box__head">
                    <span className="wf-label">
                      Готовый запрос для ИИ-агента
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
