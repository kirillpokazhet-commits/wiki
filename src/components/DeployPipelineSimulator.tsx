import { useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Globe,
  Laptop,
  RotateCcw,
  Smartphone,
} from 'lucide-react'

type PipelineStep = 0 | 1 | 2 | 3 | 4 | 'reckless'

interface EnvCardData {
  version: string
  status: 'ok' | 'warn' | 'danger' | 'idle'
  badge: string
  detail: string
}

const STEP_CONFIG: Record<
  PipelineStep,
  {
    headline: string
    summary: string
    local: EnvCardData
    staging: EnvCardData
    prod: EnvCardData
  }
> = {
  0: {
    headline: 'Шаг 0. Живой сайт работает, начинаем локально',
    summary:
      'Посетители видят стабильную версию v1.0. Ты начинаешь собирать новый первый экран у себя на компьютере.',
    local: {
      version: 'v1.1 (черновик)',
      status: 'ok',
      badge: 'В работе',
      detail: 'Видно только тебе на localhost:5173',
    },
    staging: {
      version: 'Нет превью',
      status: 'idle',
      badge: 'Ожидает ветку',
      detail: 'Появится после пуша ветки и Pull Request',
    },
    prod: {
      version: 'v1.0 (стабильная)',
      status: 'ok',
      badge: 'Принимает заявки',
      detail: 'Все клиенты и реклама идут сюда',
    },
  },
  1: {
    headline: 'Шаг 1. Выложена превью-ссылка (Staging)',
    summary:
      'Ты запушил ветку на GitHub. Хостинг сам собрал временную ссылку — её можно открыть на своём iPhone и скинуть клиенту.',
    local: {
      version: 'v1.1',
      status: 'ok',
      badge: 'Отправлено в ветку',
      detail: 'Код синхронизирован с GitHub',
    },
    staging: {
      version: 'v1.1 (превью)',
      status: 'ok',
      badge: 'Готово к проверке',
      detail: 'Временная ссылка открывается на iPhone',
    },
    prod: {
      version: 'v1.0 (стабильная)',
      status: 'ok',
      badge: 'Без изменений',
      detail: 'Живой сайт продолжает спокойно работать',
    },
  },
  2: {
    headline: 'Шаг 2. На iPhone нашёлся баг — и это победа',
    summary:
      'На превью-ссылке кнопка «Оставить заявку» уехала за край экрана 390px. Но на живом сайте по-прежнему чистая v1.0 — ни один клиент этого не увидел.',
    local: {
      version: 'v1.1',
      status: 'warn',
      badge: 'Нужна правка CSS',
      detail: 'Открываем компонент кнопки в Antigravity',
    },
    staging: {
      version: 'v1.1 (баг на 390px)',
      status: 'danger',
      badge: 'Пойман до запуска',
      detail: 'Ошибка осталась внутри тестовой ссылки',
    },
    prod: {
      version: 'v1.0 (стабильная)',
      status: 'ok',
      badge: 'Заявки не пострадали',
      detail: 'Посетители видят идеальную рабочую версию',
    },
  },
  3: {
    headline: 'Шаг 3. Баг исправлен, клиент согласовал превью',
    summary:
      'Ты поправил отступы, запушил коммит в ту же ветку — превью-ссылка обновилась сама. Клиент проверил с телефона и дал добро.',
    local: {
      version: 'v1.1-fix',
      status: 'ok',
      badge: 'Исправлено',
      detail: 'Сборка npm run build прошла чисто',
    },
    staging: {
      version: 'v1.1-fix (ок на iPhone)',
      status: 'ok',
      badge: 'Одобрено клиентом',
      detail: 'Можно безопасно сливать в main',
    },
    prod: {
      version: 'v1.0 (стабильная)',
      status: 'ok',
      badge: 'Готово к обновлению',
      detail: 'Ждёт слияния ветки (Merge)',
    },
  },
  4: {
    headline: 'Шаг 4. Безопасный деплой в продакшен',
    summary:
      'Ветка слита в main. Автодеплой за 30 секунд переключил боевой домен на проверенную версию v1.1-fix без единой минуты простоя.',
    local: {
      version: 'v1.1-fix',
      status: 'ok',
      badge: 'Синхронизировано',
      detail: 'Готово к следующей задаче',
    },
    staging: {
      version: 'Закрыто',
      status: 'idle',
      badge: 'Ветка слита',
      detail: 'Временная ссылка больше не нужна',
    },
    prod: {
      version: 'v1.1-fix (новый дизайн)',
      status: 'ok',
      badge: 'В эфире без багов',
      detail: 'Клиенты сразу получили проверенный экран',
    },
  },
  reckless: {
    headline: 'Антипример: выкладка сразу в прод без превью',
    summary:
      'Правка улетела прямо в main. Кнопка заявки сломалась на всех iPhone, реклама сливает бюджет, клиент пишет в панике — приходится срочно откатывать.',
    local: {
      version: 'v1.1',
      status: 'warn',
      badge: 'На ПК выглядело ок',
      detail: 'На большом мониторе баг был не заметен',
    },
    staging: {
      version: 'Пропущено',
      status: 'idle',
      badge: 'Не проверяли',
      detail: 'Не открывали на телефоне до запуска',
    },
    prod: {
      version: 'v1.1 (СЛОМАНА КНОПКА)',
      status: 'danger',
      badge: 'Потеря заявок',
      detail: 'Все пользователи iPhone не могут отправить форму',
    },
  },
}

export function DeployPipelineSimulator() {
  const [step, setStep] = useState<PipelineStep>(0)
  const current = STEP_CONFIG[step]

  const renderEnvCard = (
    title: string,
    icon: React.ReactNode,
    data: EnvCardData
  ) => (
    <div className={`wf-env-card wf-env-card--${data.status}`}>
      <div className="wf-env-card__top">
        <span className="wf-env-card__title">
          {icon}
          <strong>{title}</strong>
        </span>
        <span className={`wf-env-badge wf-env-badge--${data.status}`}>
          {data.badge}
        </span>
      </div>
      <div className="wf-env-card__ver">{data.version}</div>
      <p className="wf-env-card__detail">{data.detail}</p>
    </div>
  )

  return (
    <div className="wf-widget">
      <div className="wf-widget__header">
        <div>
          <span className="wf-tag wf-tag--accent">Симулятор сред</span>
          <h4 className="wf-widget__title">
            Как обновление проходит путь: Компьютер → Превью → Живой сайт
          </h4>
        </div>
        <button
          type="button"
          className="wf-link-btn"
          onClick={() => setStep(0)}
        >
          <RotateCcw size={13} />
          <span>Сброс</span>
        </button>
      </div>

      <div className="wf-sandbox-body">
        <div className="wf-env-grid">
          {renderEnvCard('1. Local (localhost)', <Laptop size={15} />, current.local)}
          <div className="wf-env-arrow wf-desktop-only">
            <ArrowRight size={16} />
          </div>
          {renderEnvCard('2. Staging (превью)', <Smartphone size={15} />, current.staging)}
          <div className="wf-env-arrow wf-desktop-only">
            <ArrowRight size={16} />
          </div>
          {renderEnvCard('3. Production (прод)', <Globe size={15} />, current.prod)}
        </div>

        <div className="wf-action-bar">
          {([0, 1, 2, 3, 4] as const).map((n) => {
            const labels = [
              '0. Старт',
              '1. Собрать превью',
              '2. Найти баг на iPhone',
              '3. Починить на превью',
              '4. Выкатить в прод',
            ]
            return (
              <button
                key={n}
                type="button"
                className={`wf-btn wf-btn--sm ${step === n ? 'wf-btn--active' : ''}`}
                onClick={() => setStep(n)}
              >
                {n === 4 ? <CheckCircle2 size={14} /> : null}
                <span>{labels[n]}</span>
              </button>
            )
          })}
          <button
            type="button"
            className={`wf-btn wf-btn--sm ${step === 'reckless' ? 'wf-btn--danger-active' : ''}`}
            onClick={() => setStep('reckless')}
          >
            <AlertTriangle size={14} />
            <span>Что будет без превью?</span>
          </button>
        </div>

        <div
          className={`wf-sandbox-log ${
            step === 'reckless' ? 'wf-sandbox-log--danger' : ''
          }`}
        >
          <strong>{current.headline}</strong>
          <p className="wf-muted">{current.summary}</p>
        </div>
      </div>
    </div>
  )
}
