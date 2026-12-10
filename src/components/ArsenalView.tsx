import { useState } from 'react'
import {
  Bookmark,
  Check,
  Circle,
  FileCode2,
  ListChecks,
  RotateCcw,
  Wrench,
} from 'lucide-react'
import {
  PROJECT_CHECKLISTS,
  RULE_TEMPLATES,
  SKILL_CATEGORIES,
  SKILL_DISCOVERY_SOURCES,
  SKILLS_CATALOG,
} from '../content/arsenal'
import { SkillCategory } from '../content/types'
import { CodeBlock } from './CodeBlock'
import { CopyButton } from './CopyButton'

export type ArsenalSubTab = 'skills' | 'rules' | 'checklists'

export interface ArsenalViewProps {
  initialSubTab?: ArsenalSubTab
  initialChecklistId?: string
  checkedItems: string[]
  onToggleChecklistItem: (itemId: string) => void
  onResetChecklist: (itemIds: string[]) => void
  isBookmarked: (key: string) => boolean
  onToggleBookmark: (key: string) => void
}

export function ArsenalView({
  initialSubTab = 'skills',
  initialChecklistId = PROJECT_CHECKLISTS[0].id,
  checkedItems,
  onToggleChecklistItem,
  onResetChecklist,
  isBookmarked,
  onToggleBookmark,
}: ArsenalViewProps) {
  const [subTab, setSubTab] = useState<ArsenalSubTab>(initialSubTab)
  const [skillFilter, setSkillFilter] = useState<SkillCategory | 'all'>('all')
  const [selectedChecklistId, setSelectedChecklistId] = useState<string>(
    initialChecklistId
  )

  const filteredSkills = SKILLS_CATALOG.filter(
    (sk) => skillFilter === 'all' || sk.category === skillFilter
  )

  const activeChecklist =
    PROJECT_CHECKLISTS.find((c) => c.id === selectedChecklistId) ??
    PROJECT_CHECKLISTS[0]

  const doneChecklistCount = activeChecklist.items.filter((i) =>
    checkedItems.includes(i.id)
  ).length
  const checklistPct = Math.round(
    (doneChecklistCount / Math.max(1, activeChecklist.items.length)) * 100
  )

  return (
    <div className="wf-page">
      <header className="wf-page__header">
        <div className="wf-eyebrow">
          <span>Рабочий арсенал</span>
          <span className="wf-eyebrow__sep">/</span>
          <span>{SKILLS_CATALOG.length} скиллов</span>
          <span className="wf-eyebrow__sep">·</span>
          <span>{RULE_TEMPLATES.length} шаблона Rules</span>
          <span className="wf-eyebrow__sep">·</span>
          <span>{PROJECT_CHECKLISTS.length} чек-листов</span>
        </div>
        <h1 className="wf-page__title">
          Скиллы,{' '}
          <span
            className="ed-inline-sticker"
            style={{ background: 'var(--pastel-2)' }}
          >
            <span>✦</span>
            <span>{SKILLS_CATALOG.length} инструментов</span>
          </span>{' '}
          Правила проекта и Чек-листы
        </h1>
        <p className="wf-page__subtitle">
          Готовые усилители для ИИ-агента: проверенные скиллы, файлы правил для
          нового проекта и интерактивные чек-листы запуска.
        </p>
      </header>

      <div className="hb-subtabs">
        <button
          type="button"
          className={`hb-subtab ${subTab === 'skills' ? 'hb-subtab--active' : ''}`}
          onClick={() => setSubTab('skills')}
        >
          <Wrench size={14} />
          <span>Скиллы</span>
        </button>
        <button
          type="button"
          className={`hb-subtab ${subTab === 'rules' ? 'hb-subtab--active' : ''}`}
          onClick={() => setSubTab('rules')}
        >
          <FileCode2 size={14} />
          <span>Шаблоны Rules</span>
        </button>
        <button
          type="button"
          className={`hb-subtab ${subTab === 'checklists' ? 'hb-subtab--active' : ''}`}
          onClick={() => setSubTab('checklists')}
        >
          <ListChecks size={14} />
          <span>Чек-листы (5)</span>
        </button>
      </div>

      {/* 1. Скиллы */}
      {subTab === 'skills' && (
        <div className="hb-cards-stack">
          <div className="hb-keypoints">
            {SKILL_DISCOVERY_SOURCES.map((src, idx) => (
              <div key={src.id} className="hb-keypoint-row">
                <span className="hb-keypoint-num">0{idx + 1}</span>
                <div className="hb-keypoint-body">
                  <strong>{src.title.replace(/^\d+\.\s*/, '')}</strong>
                  <p>
                    <code className="wf-inline-code">{src.urlOrCommand}</code>
                  </p>
                  <p>{src.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="wf-chips">
            <button
              type="button"
              className={`wf-chip ${skillFilter === 'all' ? 'wf-chip--active' : ''}`}
              onClick={() => setSkillFilter('all')}
            >
              Все ({SKILLS_CATALOG.length})
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`wf-chip ${skillFilter === cat ? 'wf-chip--active' : ''}`}
                onClick={() => setSkillFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="hb-skills-grid">
            {filteredSkills.map((sk) => {
              const saved = isBookmarked(`skill:${sk.id}`)
              return (
                <article key={sk.id} id={sk.id} className="hb-skill-card">
                  <div className="hb-lesson__top">
                    <span className="wf-eyebrow">
                      {sk.isBuiltIn ? 'Встроен' : sk.category}
                    </span>
                    <button
                      type="button"
                      className={`wf-icon-btn ${saved ? 'wf-icon-btn--active' : ''}`}
                      onClick={() => onToggleBookmark(`skill:${sk.id}`)}
                      title="Сохранить в закладки"
                      aria-label="Закладка"
                    >
                      <Bookmark size={14} />
                    </button>
                  </div>

                  <h2 className="hb-skill-card__title">{sk.name}</h2>
                  <p>{sk.whatItSolves}</p>
                  <p style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                    <strong>Когда включать:</strong> {sk.whenToTrigger}
                  </p>

                  <div className="hb-step-cmd" style={{ marginTop: 'auto' }}>
                    <pre>{sk.installOrUseCommand}</pre>
                    {!sk.isBuiltIn && (
                      <CopyButton
                        text={sk.installOrUseCommand}
                        label="Копировать"
                        compact
                      />
                    )}
                  </div>

                  <div className="wf-prompt-box" style={{ padding: '10px 12px' }}>
                    <div className="wf-prompt-box__head">
                      <span className="wf-label">Пример запроса</span>
                      <CopyButton text={sk.examplePrompt} label="Копировать" compact />
                    </div>
                    <p className="wf-prompt-text" style={{ fontSize: 12 }}>
                      «{sk.examplePrompt}»
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      )}

      {/* 2. Шаблоны Rules */}
      {subTab === 'rules' && (
        <div className="hb-lesson-stream">
          {RULE_TEMPLATES.map((rule) => (
            <article key={rule.id} id={rule.id} className="hb-section-card">
              <h2 className="hb-lesson__title">{rule.title}</h2>
              <p className="hb-lesson__summary">{rule.whenToUse}</p>

              <CodeBlock
                filePath={rule.filePath}
                code={rule.content}
                copyLabel="Скопировать правило"
              />
            </article>
          ))}
        </div>
      )}

      {/* 3. Чек-листы */}
      {subTab === 'checklists' && (
        <div className="hb-cards-stack">
          <div className="wf-chips">
            {PROJECT_CHECKLISTS.map((cl) => {
              const count = cl.items.filter((i) =>
                checkedItems.includes(i.id)
              ).length
              return (
                <button
                  key={cl.id}
                  type="button"
                  className={`wf-chip ${
                    cl.id === activeChecklist.id ? 'wf-chip--active' : ''
                  }`}
                  onClick={() => setSelectedChecklistId(cl.id)}
                >
                  {cl.shortTitle} ({count}/{cl.items.length})
                </button>
              )
            })}
          </div>

          <section className="hb-section-card" style={{ paddingTop: 0 }}>
            <div className="hb-lesson__top">
              <span className="wf-eyebrow">
                Выполнено {doneChecklistCount} из {activeChecklist.items.length} ({checklistPct}%)
              </span>
              {doneChecklistCount > 0 && (
                <button
                  type="button"
                  className="wf-btn wf-btn--sm"
                  onClick={() =>
                    onResetChecklist(activeChecklist.items.map((i) => i.id))
                  }
                >
                  <RotateCcw size={12} />
                  <span>Сбросить</span>
                </button>
              )}
            </div>

            <div className="vf-meter">
              <div
                className="vf-meter__fill"
                style={{ width: `${checklistPct}%` }}
              />
            </div>

            <h2 className="hb-lesson__title">{activeChecklist.title}</h2>
            <p className="hb-lesson__summary">{activeChecklist.subtitle}</p>

            <div className="hb-checklist-list">
              {activeChecklist.items.map((item) => {
                const checked = checkedItems.includes(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`hb-check-row ${checked ? 'hb-check-row--done' : ''}`}
                    onClick={() => onToggleChecklistItem(item.id)}
                  >
                    <span
                      style={{
                        marginTop: 2,
                        flexShrink: 0,
                        color: checked ? 'var(--ok-text)' : 'var(--text-faint)',
                      }}
                    >
                      {checked ? <Check size={16} /> : <Circle size={16} />}
                    </span>
                    <div className="hb-check-row__text">
                      <strong>{item.label}</strong>
                      <span>{item.hint}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
