import { useEffect } from 'react'
import { Bookmark, Layers, Sparkles, X } from 'lucide-react'
import { GLOSSARY_CATEGORY_LABELS, GLOSSARY_MAP } from '../content/glossary'
import { CopyButton } from './CopyButton'

interface TermDrawerProps {
  termId: string | null
  onClose: () => void
  isBookmarked: boolean
  onToggleBookmark: () => void
}

export function TermDrawer({
  termId,
  onClose,
  isBookmarked,
  onToggleBookmark,
}: TermDrawerProps) {
  const term = termId ? GLOSSARY_MAP[termId] : null

  useEffect(() => {
    if (!term) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [term, onClose])

  if (!term) return null

  return (
    <div className="wf-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="wf-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="wf-sheet__handle" aria-hidden="true" />
        <div className="wf-sheet__header">
          <div>
            <span className="wf-tag">
              {GLOSSARY_CATEGORY_LABELS[term.category]}
            </span>
            <h3 className="wf-sheet__title">{term.simpleName}</h3>
            <p className="wf-sheet__exact">
              Правильное название: <strong>«{term.term}»</strong>
              {term.pronunciation ? (
                <span className="wf-muted"> · {term.pronunciation}</span>
              ) : null}
            </p>
          </div>
          <div className="wf-sheet__actions">
            <button
              type="button"
              className={`wf-icon-btn ${isBookmarked ? 'wf-icon-btn--active' : ''}`}
              onClick={onToggleBookmark}
              title={isBookmarked ? 'Убрать из закладок' : 'Сохранить в закладки'}
              aria-label="Закладка"
            >
              <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              className="wf-icon-btn"
              onClick={onClose}
              aria-label="Закрыть"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="wf-sheet__body">
          <section className="wf-sheet__section">
            <div className="wf-label">Что это и зачем</div>
            <p>{term.shortExplanation}</p>
          </section>

          <section className="wf-sheet__box">
            <div className="wf-label wf-label--icon">
              <Layers size={14} />
              <span>Аналогия в Figma</span>
            </div>
            <p>{term.figmaAnalogy}</p>
          </section>

          <section className="wf-sheet__box wf-sheet__box--dashed">
            <div className="wf-sheet__prompt-head">
              <div className="wf-label wf-label--icon">
                <Sparkles size={14} />
                <span>Пример запроса в Antigravity</span>
              </div>
              <CopyButton text={term.promptExample} label="Копировать" compact />
            </div>
            <p className="wf-prompt-text">«{term.promptExample}»</p>
          </section>
        </div>
      </div>
    </div>
  )
}
