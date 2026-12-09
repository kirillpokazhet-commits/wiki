import { useEffect, useMemo, useRef, useState } from 'react'
import { BookOpen, FlaskConical, Search, Sparkles, Tag, X } from 'lucide-react'
import { PRACTICE_CASES } from '../content/cases'
import { GLOSSARY_TERMS } from '../content/glossary'
import { BOOK_MODULES } from '../content/modules'
import { PROMPT_LIBRARY } from '../content/prompts'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  onOpenTerm: (termId: string) => void
  onNavigateModule: (moduleId: string) => void
  onNavigateCase: (caseId: string) => void
  onNavigatePrompts: () => void
}

const SUGGESTED_QUERIES = [
  'сломал сайт',
  'пароль',
  'ветка',
  'квота',
  'деплой',
  'скилл',
]

export function SearchModal({
  isOpen,
  onClose,
  onOpenTerm,
  onNavigateModule,
  onNavigateCase,
  onNavigatePrompts,
}: SearchModalProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isOpen) return
    setQuery('')
    window.setTimeout(() => inputRef.current?.focus(), 20)
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  const normalized = query.trim().toLowerCase()

  const results = useMemo(() => {
    if (!normalized) return null

    const terms = GLOSSARY_TERMS.filter(
      (t) =>
        t.simpleName.toLowerCase().includes(normalized) ||
        t.term.toLowerCase().includes(normalized) ||
        t.shortExplanation.toLowerCase().includes(normalized) ||
        t.searchKeywords.some((kw) => kw.toLowerCase().includes(normalized))
    )

    const modules = BOOK_MODULES.filter(
      (m) =>
        m.title.toLowerCase().includes(normalized) ||
        m.subtitle.toLowerCase().includes(normalized) ||
        m.lessons.some(
          (l) =>
            l.title.toLowerCase().includes(normalized) ||
            l.paragraphs.some((p) => p.toLowerCase().includes(normalized))
        ) ||
        (m.plannedTopics ?? []).some((pt) => pt.toLowerCase().includes(normalized))
    )

    const cases = PRACTICE_CASES.filter(
      (c) =>
        c.title.toLowerCase().includes(normalized) ||
        c.situation.toLowerCase().includes(normalized) ||
        c.tag.toLowerCase().includes(normalized)
    )

    const prompts = PROMPT_LIBRARY.filter(
      (p) =>
        p.title.toLowerCase().includes(normalized) ||
        p.whenToUse.toLowerCase().includes(normalized) ||
        p.prompt.toLowerCase().includes(normalized)
    )

    return { terms, modules, cases, prompts }
  }, [normalized])

  if (!isOpen) return null

  const totalCount = results
    ? results.terms.length +
      results.modules.length +
      results.cases.length +
      results.prompts.length
    : 0

  return (
    <div className="wf-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="wf-search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="wf-search-modal__bar">
          <Search size={18} className="wf-muted" />
          <input
            ref={inputRef}
            type="text"
            className="wf-search-modal__input"
            placeholder="Ищи по-русски или термином: «сломал сайт», «branch», «.env»…"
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
              <div className="wf-label">Попробуй жизненный запрос:</div>
              <div className="wf-chips">
                {SUGGESTED_QUERIES.map((q) => (
                  <button
                    key={q}
                    type="button"
                    className="wf-chip"
                    onClick={() => setQuery(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
              <p className="wf-muted">
                Поиск понимает и обычные фразы («куда класть пароль», «вернуть назад»), и
                точные термины (`commit`, `staging`, `Skills`).
              </p>
            </div>
          ) : totalCount === 0 ? (
            <div className="wf-search-empty">
              <p>
                По запросу <strong>«{query}»</strong> пока ничего не найдено.
              </p>
              <p className="wf-muted">
                Попробуй более короткое слово — например, «ветка», «квота» или «деплой».
              </p>
            </div>
          ) : (
            <div className="wf-search-results">
              {results.terms.length > 0 ? (
                <div className="wf-search-group">
                  <div className="wf-label">Словарь терминов ({results.terms.length})</div>
                  {results.terms.map((term) => (
                    <button
                      key={term.id}
                      type="button"
                      className="wf-search-row"
                      onClick={() => {
                        onClose()
                        onOpenTerm(term.id)
                      }}
                    >
                      <Tag size={15} />
                      <div>
                        <div className="wf-search-row__title">
                          {term.simpleName}{' '}
                          <span className="wf-muted">«{term.term}»</span>
                        </div>
                        <div className="wf-search-row__sub">{term.shortExplanation}</div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : null}

              {results.cases.length > 0 ? (
                <div className="wf-search-group">
                  <div className="wf-label">
                    Моделируемые ситуации ({results.cases.length})
                  </div>
                  {results.cases.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className="wf-search-row"
                      onClick={() => {
                        onClose()
                        onNavigateCase(c.id)
                      }}
                    >
                      <FlaskConical size={15} />
                      <div>
                        <div className="wf-search-row__title">{c.title}</div>
                        <div className="wf-search-row__sub">{c.tag}</div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : null}

              {results.modules.length > 0 ? (
                <div className="wf-search-group">
                  <div className="wf-label">Модули книги ({results.modules.length})</div>
                  {results.modules.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className="wf-search-row"
                      onClick={() => {
                        onClose()
                        onNavigateModule(m.id)
                      }}
                    >
                      <BookOpen size={15} />
                      <div>
                        <div className="wf-search-row__title">
                          Модуль {m.number}. {m.title}
                        </div>
                        <div className="wf-search-row__sub">{m.subtitle}</div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : null}

              {results.prompts.length > 0 ? (
                <div className="wf-search-group">
                  <div className="wf-label">Шпаргалки и промпты ({results.prompts.length})</div>
                  {results.prompts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="wf-search-row"
                      onClick={() => {
                        onClose()
                        onNavigatePrompts()
                      }}
                    >
                      <Sparkles size={15} />
                      <div>
                        <div className="wf-search-row__title">{p.title}</div>
                        <div className="wf-search-row__sub">{p.whenToUse}</div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
