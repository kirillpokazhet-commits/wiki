import { useMemo, useState } from 'react'
import { Check, SlidersHorizontal, Sparkles, Wand2 } from 'lucide-react'
import { CopyButton } from './CopyButton'

interface TaskRecommendation {
  id: string
  taskLabel: string
  toolName: string
  shortcut: string
  why: string
  prompt: string
}

const TASKS: TaskRecommendation[] = [
  {
    id: 'tweak',
    taskLabel: 'Поправить отступ, цвет или текст в одном блоке',
    toolName: 'Точечная правка («Inline Command»)',
    shortcut: 'Выдели код → Ctrl+I (⌘+I)',
    why: 'Агент видит только выделенный кусок: не перечитывает весь проект, не задевает другие секции и почти не тратит квоту.',
    prompt: 'Увеличь внутренний отступ до 24px и сделай подзаголовок чуть мягче по контрасту.',
  },
  {
    id: 'feature',
    taskLabel: 'Собрать новый раздел, фильтр или калькулятор',
    toolName: 'Сначала план («Planning Mode») → затем «Agent Mode»',
    shortcut: 'Чат в боковой панели',
    why: 'Если сразу писать код на сложную задачу, агент может уйти не туда. План на 4 пункта экономит 2–3 переделки.',
    prompt: 'Сначала не меняй файлы. Распиши в 4 шагах, как устроим калькулятор тарифа и какие файлы создадим.',
  },
  {
    id: 'style',
    taskLabel: 'Зафиксировать стиль текста и палитру навсегда',
    toolName: 'Постоянные правила («Rules»)',
    shortcut: 'Папка .agents/rules/',
    why: 'Не придётся в каждом новом чате напоминать про инфостиль, дизайн-токены и адаптив под 390px.',
    prompt: 'Запиши в .agents/rules/project.md, что мы используем токены из tokens.css и инфостиль без воды.',
  },
  {
    id: 'checklist',
    taskLabel: 'Повторять один и тот же чек-лист перед запуском',
    toolName: 'Навык («Skill»)',
    shortcut: 'Папка .agents/skills/<имя>/SKILL.md',
    why: 'Скилл подключается сам, когда задача совпадает с его описанием — агент проходит твой чек-лист пункт за пунктом.',
    prompt: 'Создай скилл pre-deploy-check: проверять сборку, адаптив 390px, Open Graph и отсутствие секретов в коде.',
  },
  {
    id: 'figma',
    taskLabel: 'Подтянуть макеты из Figma или данные из Notion',
    toolName: 'Внешнее подключение («MCP»)',
    shortcut: 'Настройки MCP / Plugins',
    why: 'Агент напрямую читает слои, токены и тексты из Figma вместо того, чтобы гадать по скриншоту.',
    prompt: 'Прочитай выбранный фрейм в Figma через MCP и перенеси цвета и отступы в tokens.css.',
  },
]

interface RuleOption {
  id: string
  label: string
  line: string
}

const RULE_OPTIONS: RuleOption[] = [
  {
    id: 'infostyle',
    label: 'Тексты в инфостиле (без воды и клише)',
    line: '- Все тексты интерфейса и справки пиши кратко, по делу, без канцеляризмов и вводных слов.',
  },
  {
    id: 'tokens',
    label: 'Цвета и шрифты только из tokens.css',
    line: '- Не пиши цвета напрямую в компонентах — используй переменные из src/styles/tokens.css.',
  },
  {
    id: 'iphone',
    label: 'Проверять адаптив под iPhone (390px)',
    line: '- Любой новый блок должен корректно отображаться на ширине 390px без горизонтальной прокрутки.',
  },
  {
    id: 'plan',
    label: 'Для крупных фич сначала план',
    line: '- Если задача затрагивает больше 2 файлов, сначала предложи короткий план и дождись подтверждения.',
  },
  {
    id: 'safe-content',
    label: 'Тексты хранить отдельно от кода',
    line: '- Текстовые данные, списки и карточки выноси в папку src/content/, чтобы их было удобно править.',
  },
]

export function AntigravityWorkbench() {
  const [modeTab, setModeTab] = useState<'picker' | 'rules'>('picker')
  const [selectedTaskId, setSelectedTaskId] = useState<string>(TASKS[0].id)
  const [enabledRules, setEnabledRules] = useState<string[]>([
    'infostyle',
    'tokens',
    'iphone',
    'plan',
  ])

  const selectedTask = TASKS.find((t) => t.id === selectedTaskId) ?? TASKS[0]

  const toggleRule = (id: string) => {
    setEnabledRules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const generatedRulesMd = useMemo(() => {
    const lines = RULE_OPTIONS.filter((r) => enabledRules.includes(r.id)).map(
      (r) => r.line
    )
    if (lines.length === 0) {
      return '# Правила проекта\n\nВыбери хотя бы один пункт выше, чтобы собрать файл правил.'
    }
    return `# Правила проекта (.agents/rules/design-rules.md)\n\n${lines.join('\n')}`
  }, [enabledRules])

  return (
    <div className="wf-widget">
      <div className="wf-widget__header">
        <div>
          <span className="wf-tag wf-tag--accent">Интерактивная мастерская</span>
          <h4 className="wf-widget__title">
            Выбор режима Antigravity и конструктор файла правил
          </h4>
        </div>
        <div className="wf-segmented">
          <button
            type="button"
            className={`wf-segmented__btn ${modeTab === 'picker' ? 'wf-segmented__btn--active' : ''}`}
            onClick={() => setModeTab('picker')}
          >
            <Wand2 size={13} />
            <span>Подбор режима</span>
          </button>
          <button
            type="button"
            className={`wf-segmented__btn ${modeTab === 'rules' ? 'wf-segmented__btn--active' : ''}`}
            onClick={() => setModeTab('rules')}
          >
            <SlidersHorizontal size={13} />
            <span>Конструктор Rules</span>
          </button>
        </div>
      </div>

      <div className="wf-sandbox-body">
        {modeTab === 'picker' ? (
          <>
            <div className="wf-label">Выбери свою текущую задачу:</div>
            <div className="wf-chips">
              {TASKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`wf-chip ${selectedTaskId === t.id ? 'wf-chip--active' : ''}`}
                  onClick={() => setSelectedTaskId(t.id)}
                >
                  {t.taskLabel}
                </button>
              ))}
            </div>

            <div className="wf-sandbox-log">
              <div className="wf-sheet__prompt-head">
                <strong>{selectedTask.toolName}</strong>
                <span className="wf-tag wf-tag--muted">{selectedTask.shortcut}</span>
              </div>
              <p className="wf-muted">{selectedTask.why}</p>
              <div className="wf-prompt-box">
                <div className="wf-sheet__prompt-head">
                  <span className="wf-label wf-label--icon">
                    <Sparkles size={13} />
                    <span>Пример запроса</span>
                  </span>
                  <CopyButton text={selectedTask.prompt} label="Копировать" compact />
                </div>
                <p className="wf-prompt-text">«{selectedTask.prompt}»</p>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="wf-label">
              Отметь стандарты, которые агент должен соблюдать сам:
            </div>
            <div className="wf-check-grid">
              {RULE_OPTIONS.map((rule) => {
                const checked = enabledRules.includes(rule.id)
                return (
                  <button
                    key={rule.id}
                    type="button"
                    className={`wf-check-pill ${checked ? 'wf-check-pill--checked' : ''}`}
                    onClick={() => toggleRule(rule.id)}
                  >
                    <span className="wf-check-pill__box">
                      {checked ? <Check size={12} /> : null}
                    </span>
                    <span>{rule.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="wf-prompt-box">
              <div className="wf-sheet__prompt-head">
                <span className="wf-label">
                  Готовый файл .agents/rules/design-rules.md
                </span>
                <CopyButton text={generatedRulesMd} label="Копировать файл" compact />
              </div>
              <pre className="wf-code-pre">{generatedRulesMd}</pre>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
