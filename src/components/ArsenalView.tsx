import { useState } from 'react'
import {
  Bookmark,
  CheckCircle2,
  Circle,
  Compass,
  FileCode2,
  ListChecks,
  RotateCcw,
  Sparkles,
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

  return (
    <div className="wf-page">
      <header className="wf-page__header">
        <div className="wf-page__meta">
          <span className="wf-tag wf-tag--accent">Рабочий арсенал</span>
          <span className="wf-tag">{SKILLS_CATALOG.length} проверенных скиллов</span>
          <span className="wf-tag">{RULE_TEMPLATES.length} шаблона Rules</span>
          <span className="wf-tag">{PROJECT_CHECKLISTS.length} чек-листов ведения</span>
        </div>
        <h1 className="wf-page__title">Скиллы, Правила проекта и Чек-листы</h1>
        <p className="wf-page__subtitle">
          Готовые усилители для твоего ИИ-агента: где искать и как ставить лучшие скиллы,
          какие файлы правил положить в новый проект и по каким чек-листам вести разработку.
        </p>
      </header>

      <div className="hb-subtabs">
        <button
          type="button"
          className={`hb-subtab ${subTab === 'skills' ? 'hb-subtab--active' : ''}`}
          onClick={() => setSubTab('skills')}
        >
          <Wrench size={15} />
          <span>Лучшие Скиллы и где искать</span>
        </button>
        <button
          type="button"
          className={`hb-subtab ${subTab === 'rules' ? 'hb-subtab--active' : ''}`}
          onClick={() => setSubTab('rules')}
        >
          <FileCode2 size={15} />
          <span>Шаблоны .agents/rules/</span>
        </button>
        <button
          type="button"
          className={`hb-subtab ${subTab === 'checklists' ? 'hb-subtab--active' : ''}`}
          onClick={() => setSubTab('checklists')}
        >
          <ListChecks size={15} />
          <span>Чек-листы ведения (5)</span>
        </button>
      </div>

      {/* 1. Скиллы и источники поиска */}
      {subTab === 'skills' && (
        <div className="hb-cards-stack">
          <section className="wf-lesson-card">
            <span className="wf-label wf-label--icon">
              <Compass size={13} />
              Шпаргалка: 4 способа находить новые проверенные скиллы под любую задачу
            </span>
            <div className="hb-keypoints">
              {SKILL_DISCOVERY_SOURCES.map((src) => (
                <div key={src.id} className="hb-keypoint-card">
                  <strong>{src.title}</strong>
                  <p>
                    <code className="wf-inline-code">{src.urlOrCommand}</code>
                  </p>
                  <p>{src.description}</p>
                  <p style={{ fontSize: '12.5px', color: 'var(--ok-text)' }}>
                    <strong>Как проверять качество:</strong> {src.safetyTip}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="wf-chips">
            <button
              type="button"
              className={`wf-chip ${skillFilter === 'all' ? 'wf-chip--active' : ''}`}
              onClick={() => setSkillFilter('all')}
            >
              Все скиллы ({SKILLS_CATALOG.length})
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

          {filteredSkills.map((sk) => {
            const saved = isBookmarked(`skill:${sk.id}`)
            return (
              <article key={sk.id} id={sk.id} className="hb-info-card">
                <div className="wf-lesson-card__top">
                  <div className="wf-page__meta">
                    <span className="wf-tag wf-tag--accent">{sk.category}</span>
                    {sk.isBuiltIn ? (
                      <span className="wf-tag wf-status-pill--optimal">
                        Уже доступен у тебя
                      </span>
                    ) : (
                      <span className="wf-tag">{sk.sourceLabel}</span>
                    )}
                  </div>
                  <button
                    type="button"
                    className={`wf-icon-btn ${saved ? 'wf-icon-btn--active' : ''}`}
                    onClick={() => onToggleBookmark(`skill:${sk.id}`)}
                    title="Сохранить в закладки"
                    aria-label="Закладка"
                  >
                    <Bookmark size={15} />
                  </button>
                </div>

                <h2 className="wf-lesson-card__title">{sk.name}</h2>
                <p>{sk.whatItSolves}</p>
                <p className="wf-muted" style={{ fontSize: '13.5px' }}>
                  <strong>Когда включать:</strong> {sk.whenToTrigger}
                </p>

                <div className="hb-step-cmd">
                  <pre>{sk.installOrUseCommand}</pre>
                  {!sk.isBuiltIn && (
                    <CopyButton
                      text={sk.installOrUseCommand}
                      label="Копировать команду"
                      compact
                    />
                  )}
                </div>

                <div className="wf-prompt-box">
                  <div className="wf-prompt-box__head">
                    <span className="wf-label wf-label--icon">
                      <Sparkles size={13} />
                      Пример запроса с этим скиллом
                    </span>
                    <CopyButton text={sk.examplePrompt} compact />
                  </div>
                  <p className="wf-prompt-text">«{sk.examplePrompt}»</p>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {/* 2. Готовые шаблоны .agents/rules/ */}
      {subTab === 'rules' && (
        <div className="hb-cards-stack">
          {RULE_TEMPLATES.map((rule) => (
            <article key={rule.id} id={rule.id} className="hb-info-card">
              <div className="wf-lesson-card__top">
                <code className="wf-inline-code">{rule.filePath}</code>
                <CopyButton
                  text={rule.content}
                  label="Скопировать файл правила"
                  compact
                />
              </div>
              <h2 className="wf-lesson-card__title">{rule.title}</h2>
              <p className="wf-muted">{rule.whenToUse}</p>

              <div className="hb-code-walkthrough">
                <pre className="hb-code-block">{rule.content}</pre>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* 3. Интерактивные чек-листы ведения проекта */}
      {subTab === 'checklists' && (
        <div className="hb-cards-stack">
          <div className="wf-chips">
            {PROJECT_CHECKLISTS.map((cl) => {
              const count = cl.items.filter((i) => checkedItems.includes(i.id)).length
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

          <section className="wf-lesson-card">
            <div className="wf-lesson-card__top">
              <span className="wf-tag wf-tag--accent">
                Выполнено {doneChecklistCount} из {activeChecklist.items.length}
              </span>
              {doneChecklistCount > 0 && (
                <button
                  type="button"
                  className="wf-btn wf-btn--sm"
                  onClick={() =>
                    onResetChecklist(activeChecklist.items.map((i) => i.id))
                  }
                >
                  <RotateCcw size={13} />
                  <span>Сбросить для нового проекта</span>
                </button>
              )}
            </div>

            <h2 className="wf-lesson-card__title">{activeChecklist.title}</h2>
            <p className="wf-muted">{activeChecklist.subtitle}</p>

            <div className="wf-checklist-group">
              {activeChecklist.items.map((item) => {
                const checked = checkedItems.includes(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`wf-option ${checked ? 'wf-option--optimal' : ''}`}
                    onClick={() => onToggleChecklistItem(item.id)}
                  >
                    <span style={{ marginTop: 2, flexShrink: 0 }}>
                      {checked ? (
                        <CheckCircle2 size={18} color="var(--ok-text)" />
                      ) : (
                        <Circle size={18} color="var(--text-muted)" />
                      )}
                    </span>
                    <div className="wf-check-pill__text">
                      <strong>{item.label}</strong>
                      <span className="wf-muted">{item.hint}</span>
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
