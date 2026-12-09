import { useMemo, useState } from 'react'
import { Gauge, Sparkles } from 'lucide-react'
import { CopyButton } from './CopyButton'

type TaskType = 'micro' | 'component' | 'bug' | 'architecture'
type ChatLength = 'fresh' | 'medium' | 'long' | 'loop'

const TASK_META: Record<
  TaskType,
  { label: string; model: string; modelHint: string; baseLoad: number }
> = {
  micro: {
    label: 'Текст, цвет, отступ',
    model: 'Лёгкая быстрая модель (Flash)',
    modelHint: 'Дешевле и быстрее: мощная модель на правке отступа не даст выигрыша.',
    baseLoad: 15,
  },
  component: {
    label: 'Новый блок / экран',
    model: 'Основная рабочая модель',
    modelHint: 'Хорошо держит структуру компонента и адаптив без лишних итераций.',
    baseLoad: 30,
  },
  bug: {
    label: 'Хитрый баг / поломка',
    model: 'Мощная модель (High / Pro)',
    modelHint: 'Точнее находит первопричину с 1-й попытки, чем 6 попыток на слабой.',
    baseLoad: 40,
  },
  architecture: {
    label: 'План и архитектура',
    model: 'Мощная модель + режим плана',
    modelHint: '1 продуманный план на мощной модели экономит десятки сообщений позже.',
    baseLoad: 35,
  },
}

const LENGTH_META: Record<
  ChatLength,
  { label: string; load: number; status: 'ok' | 'warn' | 'danger' }
> = {
  fresh: { label: '1–5 сообщений (свежий)', load: 12, status: 'ok' },
  medium: { label: '10–15 сообщений (рабочий)', load: 34, status: 'ok' },
  long: { label: '20–25 сообщений (тяжёлый)', load: 62, status: 'warn' },
  loop: { label: '30+ сообщений / ходит по кругу', load: 88, status: 'danger' },
}

export function QuotaAdvisor() {
  const [taskType, setTaskType] = useState<TaskType>('component')
  const [chatLength, setChatLength] = useState<ChatLength>('medium')
  const [namedFile, setNamedFile] = useState<boolean>(true)

  const verdict = useMemo(() => {
    const t = TASK_META[taskType]
    const l = LENGTH_META[chatLength]
    const filePenalty = namedFile ? 0 : 18
    const fillPercent = Math.min(100, Math.round(l.load + t.baseLoad * 0.35 + filePenalty))

    let level: 'ok' | 'warn' | 'danger' = 'ok'
    if (fillPercent >= 78 || chatLength === 'loop') level = 'danger'
    else if (fillPercent >= 52 || !namedFile) level = 'warn'

    let chatAction = 'Можно спокойно работать в этом чате.'
    let prompt =
      'Отредактируй только файл src/components/Hero.tsx: выровняй кнопку на ширине 390px. Остальные файлы не трогай.'

    if (chatLength === 'loop') {
      chatAction =
        'Останови правки, откати неудачный шаг и открой НОВЫЙ чистый чат. Продолжать здесь — сжигать квоту впустую.'
      prompt =
        'Код пока не правь. Прочитай только src/components/Header.tsx и назови в 3 пунктах точную причину бага.'
    } else if (chatLength === 'long') {
      chatAction =
        'Чат разросся. Если задача ещё идёт — введи /compact. Если переходишь к новой фиче — перенеси резюме в новый чат.'
      prompt =
        'Напиши краткую сводку в 5 пунктах (что сделано и какие файлы ключевые), чтобы я продолжил в новом чистом чате.'
    } else if (!namedFile) {
      chatAction =
        'Укажи конкретный файл или блок в запросе — иначе агент потратит токены на поиск по всему проекту.'
      prompt =
        'Посмотри файл src/styles/tokens.css и сделай основной акцент чуть темнее в светлой теме. Остальной код не трогай.'
    } else if (taskType === 'architecture') {
      chatAction = 'Сначала утверди короткий план — потом переключайся на реализацию.'
      prompt =
        'Код пока не пиши. Предложи план из 4 шагов: какие файлы создадим и как разделим данные и интерфейс.'
    }

    return {
      fillPercent,
      level,
      model: t.model,
      modelHint: t.modelHint,
      chatAction,
      prompt,
    }
  }, [taskType, chatLength, namedFile])

  return (
    <div className="wf-widget">
      <div className="wf-widget__header">
        <div>
          <span className="wf-tag wf-tag--accent">Калькулятор стратегии</span>
          <h4 className="wf-widget__title">
            Помощник по квотам: модель и состояние контекста
          </h4>
        </div>
        <span className="wf-muted wf-widget__hint">Меняй параметры ниже</span>
      </div>

      <div className="wf-sandbox-body">
        <div className="wf-advisor-group">
          <div className="wf-label">1. Какая сейчас задача?</div>
          <div className="wf-chips">
            {(Object.keys(TASK_META) as TaskType[]).map((key) => (
              <button
                key={key}
                type="button"
                className={`wf-chip ${taskType === key ? 'wf-chip--active' : ''}`}
                onClick={() => setTaskType(key)}
              >
                {TASK_META[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="wf-advisor-group">
          <div className="wf-label">2. Насколько длинный текущий чат?</div>
          <div className="wf-chips">
            {(Object.keys(LENGTH_META) as ChatLength[]).map((key) => (
              <button
                key={key}
                type="button"
                className={`wf-chip ${chatLength === key ? 'wf-chip--active' : ''}`}
                onClick={() => setChatLength(key)}
              >
                {LENGTH_META[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="wf-advisor-group">
          <div className="wf-label">3. Ты указал агенту конкретный файл?</div>
          <div className="wf-chips">
            <button
              type="button"
              className={`wf-chip ${namedFile ? 'wf-chip--active' : ''}`}
              onClick={() => setNamedFile(true)}
            >
              Да, указал 1–2 файла
            </button>
            <button
              type="button"
              className={`wf-chip ${!namedFile ? 'wf-chip--active' : ''}`}
              onClick={() => setNamedFile(false)}
            >
              Нет, написал «почини весь сайт»
            </button>
          </div>
        </div>

        {/* Context Meter */}
        <div className="wf-meter-box">
          <div className="wf-meter-head">
            <span className="wf-label wf-label--icon">
              <Gauge size={14} />
              <span>Нагрузка на контекст и квоту</span>
            </span>
            <strong className={`wf-meter-val wf-meter-val--${verdict.level}`}>
              {verdict.fillPercent}% ·{' '}
              {verdict.level === 'ok'
                ? 'Экономно'
                : verdict.level === 'warn'
                ? 'Повышенный расход'
                : 'Перегрев — пора сбросить'}
            </strong>
          </div>
          <div className="wf-meter-track">
            <div
              className={`wf-meter-fill wf-meter-fill--${verdict.level}`}
              style={{ width: `${verdict.fillPercent}%` }}
            />
          </div>
        </div>

        {/* Recommendation Card */}
        <div className="wf-sandbox-log">
          <div className="wf-advisor-verdict-grid">
            <div>
              <div className="wf-label">Оптимальная модель</div>
              <strong>{verdict.model}</strong>
              <p className="wf-muted">{verdict.modelHint}</p>
            </div>
            <div>
              <div className="wf-label">Что делать с чатом</div>
              <strong>
                {verdict.level === 'danger'
                  ? 'Открыть новый чат'
                  : verdict.level === 'warn'
                  ? 'Сжать или уточнить'
                  : 'Продолжать спокойно'}
              </strong>
              <p className="wf-muted">{verdict.chatAction}</p>
            </div>
          </div>

          <div className="wf-prompt-box">
            <div className="wf-sheet__prompt-head">
              <span className="wf-label wf-label--icon">
                <Sparkles size={13} />
                <span>Рекомендуемый запрос</span>
              </span>
              <CopyButton text={verdict.prompt} label="Копировать" compact />
            </div>
            <p className="wf-prompt-text">«{verdict.prompt}»</p>
          </div>
        </div>
      </div>
    </div>
  )
}
