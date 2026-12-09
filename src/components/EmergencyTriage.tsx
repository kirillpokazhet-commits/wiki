import { useState } from 'react'
import { AlertCircle, Ban, Sparkles } from 'lucide-react'
import { CopyButton } from './CopyButton'

interface SymptomRecipe {
  id: string
  symptom: string
  steps: string[]
  dontDo: string
  prompt: string
}

const SYMPTOMS: SymptomRecipe[] = [
  {
    id: 'white-screen',
    symptom: 'Белый экран вместо сайта',
    steps: [
      'Нажми F12 в браузере (или Cmd+Opt+I на Mac) и открой вкладку Console.',
      'Найди первую красную строку ошибки — в ней указан конкретный файл и строка.',
      'Скопируй ошибку агенту. Если ошибка появилась после сложного эксперимента — проще сделать откат (rollback).',
    ],
    dontDo: 'Не пиши в чат просто «всё пропало, почини» без текста ошибки из Console.',
    prompt:
      'Открывается белый экран. Первая красная ошибка из Console: [вставь ошибку]. Объясни причину в 1 предложении, исправь минимально и проверь npm run build.',
  },
  {
    id: 'iphone-scroll',
    symptom: 'Поехала вёрстка на iPhone (горизонтальный скролл)',
    steps: [
      'Открой DevTools (F12) → иконка телефона (ширина 390px) и пролистай страницу вниз.',
      'Посмотри, какой блок вылезает за правую границу — чаще всего это таблица, длинный код или фиксированная ширина в px.',
      'Попроси агента поправить именно этот компонент (используя minmax(0, 1fr), flex-wrap или word-break).',
    ],
    dontDo: 'Не лечи проблему слепым overflow-x: hidden на body — это ломает position: sticky и обрезает кнопки.',
    prompt:
      'На ширине 390px есть горизонтальный скролл. Найди конкретный элемент, который шире экрана, и адаптируй его CSS без overflow-x: hidden на body.',
  },
  {
    id: 'ai-loop',
    symptom: 'Агент ходит по кругу и ломает соседние блоки',
    steps: [
      'Останови правки после 2–3 неудачных попыток подряд.',
      'Откати файлы к последнему рабочему коммиту, чтобы убрать накопившийся «мусор».',
      'Открой НОВЫЙ чистый чат, укажи 1 конкретный файл и попроси сначала объяснить причину без правок кода.',
    ],
    dontDo: 'Не спорь с агентом на 30-м сообщении в том же чате — квота сгорит, а баг останется.',
    prompt:
      'Код пока не правь. Прочитай только файл [путь], объясни в 3 пунктах причину бага и предложи минимальное изменение.',
  },
  {
    id: 'git-mess',
    symptom: 'Пропали правки или запутался в ветках Git',
    steps: [
      'Не удаляй папку проекта и не запускай случайные команды с флагом --force.',
      'Попроси агента показать git status, текущую ветку (git branch) и последние 5 коммитов (git log).',
      'В 99% случаев правки просто лежат на соседней ветке — достаточно на неё переключиться.',
    ],
    dontDo: 'Не запускай git reset --hard или git push --force, если не понимаешь, что именно сотрётся.',
    prompt:
      'Ничего пока не удаляй и не перезаписывай. Покажи git status, список веток и последние 5 коммитов — объясни простыми словами, где сейчас мои правки.',
  },
  {
    id: 'deploy-fail',
    symptom: 'Локально работает, а при деплое красная ошибка',
    steps: [
      'Запусти локально npm run build — он покажет ту же ошибку, что остановила сервер.',
      'Чаще всего это неиспользуемая переменная TypeScript, опечатка в пути импорта (разный регистр букв) или забытый пакет.',
      'Исправь ошибку, дождись зелёного npm run build и сделай новый коммит + push.',
    ],
    dontDo: 'Не отключай проверки TypeScript — они ловят реальные баги до пользователей.',
    prompt:
      'При деплое упала сборка. Запусти локально npm run build, найди и исправь ошибки сборки, затем проверь сборку повторно.',
  },
]

export function EmergencyTriage() {
  const [selectedId, setSelectedId] = useState<string>(SYMPTOMS[0].id)
  const active = SYMPTOMS.find((s) => s.id === selectedId) ?? SYMPTOMS[0]

  return (
    <div className="wf-widget">
      <div className="wf-widget__header">
        <div>
          <span className="wf-tag wf-tag--accent">Скорая помощь</span>
          <h4 className="wf-widget__title">Что сломалось? Выбери симптом</h4>
        </div>
        <span className="wf-muted wf-widget__hint">План действий за 3 шага</span>
      </div>

      <div className="wf-sandbox-body">
        <div className="wf-chips">
          {SYMPTOMS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`wf-chip ${selectedId === s.id ? 'wf-chip--active' : ''}`}
              onClick={() => setSelectedId(s.id)}
            >
              {s.symptom}
            </button>
          ))}
        </div>

        <div className="wf-sandbox-log">
          <div className="wf-callout__head">
            <AlertCircle size={16} />
            <strong>{active.symptom}</strong>
          </div>

          <ol className="wf-triage-steps">
            {active.steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>

          <div className="wf-triage-dont">
            <Ban size={14} />
            <span>
              <strong>Чего не делать:</strong> {active.dontDo}
            </span>
          </div>

          <div className="wf-prompt-box">
            <div className="wf-sheet__prompt-head">
              <span className="wf-label wf-label--icon">
                <Sparkles size={13} />
                <span>Готовый запрос в Antigravity</span>
              </span>
              <CopyButton text={active.prompt} label="Копировать" compact />
            </div>
            <p className="wf-prompt-text">«{active.prompt}»</p>
          </div>
        </div>
      </div>
    </div>
  )
}
