import {
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { CaseOptionStatus, PracticeCase } from '../content/types'
import { CopyButton } from './CopyButton'

interface CaseSimulatorProps {
  item: PracticeCase
  selectedOptionId?: string
  onSelectOption: (optionId: string) => void
  onReset: () => void
}

const OPTION_LETTERS = ['A', 'B', 'C']

function VerdictIcon({ status }: { status: CaseOptionStatus }) {
  if (status === 'optimal') return <CheckCircle2 size={16} />
  if (status === 'risky') return <AlertTriangle size={16} />
  return <XCircle size={16} />
}

export function CaseSimulator({
  item,
  selectedOptionId,
  onSelectOption,
  onReset,
}: CaseSimulatorProps) {
  const chosenOption = item.options.find((opt) => opt.id === selectedOptionId)

  return (
    <article className="wf-case">
      <div className="wf-case__top">
        <div className="wf-case__tags">
          <span className="wf-tag">{item.tag}</span>
          <span className="wf-tag wf-tag--muted">{item.difficulty}</span>
          {chosenOption ? (
            <span className={`wf-status-pill wf-status-pill--${chosenOption.status}`}>
              {chosenOption.status === 'optimal'
                ? 'Решено верно'
                : 'Разобрано — попробуй другой вариант'}
            </span>
          ) : null}
        </div>
        {chosenOption ? (
          <button
            type="button"
            className="wf-link-btn"
            onClick={onReset}
            title="Сбросить выбор"
          >
            <RotateCcw size={13} />
            <span>Сбросить</span>
          </button>
        ) : null}
      </div>

      <h3 className="wf-case__title">{item.title}</h3>
      <p className="wf-case__situation">{item.situation}</p>

      <div className="wf-case__options" role="radiogroup" aria-label={item.title}>
        {item.options.map((opt, index) => {
          const isSelected = opt.id === selectedOptionId
          const showStatus = Boolean(chosenOption) && isSelected
          return (
            <button
              key={opt.id}
              type="button"
              className={`wf-option ${isSelected ? 'wf-option--selected' : ''} ${
                showStatus ? `wf-option--${opt.status}` : ''
              }`}
              onClick={() => onSelectOption(opt.id)}
            >
              <span className="wf-option__letter">{OPTION_LETTERS[index]}</span>
              <span className="wf-option__label">{opt.label}</span>
            </button>
          )
        })}
      </div>

      {chosenOption ? (
        <div className={`wf-feedback wf-feedback--${chosenOption.status}`}>
          <div className="wf-feedback__head">
            <VerdictIcon status={chosenOption.status} />
            <strong>{chosenOption.verdictTitle}</strong>
          </div>
          <p className="wf-feedback__text">
            <strong>Что произойдёт:</strong> {chosenOption.consequence}
          </p>
          <p className="wf-feedback__text">
            <strong>Почему:</strong> {chosenOption.why}
          </p>

          <div className="wf-feedback__tip">
            <div className="wf-label">Что запомнить</div>
            <p>{item.proTip}</p>
          </div>

          <div className="wf-feedback__prompt">
            <div className="wf-sheet__prompt-head">
              <div className="wf-label wf-label--icon">
                <Sparkles size={14} />
                <span>Запрос для Antigravity</span>
              </div>
              <CopyButton text={item.readyPrompt} label="Копировать" compact />
            </div>
            <p className="wf-prompt-text">«{item.readyPrompt}»</p>
          </div>
        </div>
      ) : (
        <p className="wf-case__hint">
          Выбери вариант действия, чтобы увидеть реальные последствия и готовый промпт.
        </p>
      )}
    </article>
  )
}
