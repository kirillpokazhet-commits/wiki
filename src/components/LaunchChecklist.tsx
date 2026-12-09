import { useEffect, useState } from 'react'
import { Check, RotateCcw, Sparkles } from 'lucide-react'
import { CopyButton } from './CopyButton'

interface CheckItem {
  id: string
  group: 'Дизайн и iPhone' | 'Техника и сборка' | 'Соцсети и SEO' | 'Безопасность и формы'
  label: string
  hint: string
}

const CHECKLIST_ITEMS: CheckItem[] = [
  {
    id: 'chk-390',
    group: 'Дизайн и iPhone',
    label: 'Проверен экран 390px: нет горизонтального скролла',
    hint: 'Открой превью на реальном iPhone и потяни страницу влево-вправо.',
  },
  {
    id: 'chk-themes',
    group: 'Дизайн и iPhone',
    label: 'Проверен контраст текста в светлой и тёмной темах',
    hint: 'Кнопки, ссылки, плейсхолдеры и подписи читаются без напряжения.',
  },
  {
    id: 'chk-states',
    group: 'Дизайн и iPhone',
    label: 'Оформлены пустые состояния и сообщения об ошибках',
    hint: 'Что видит человек, если поиск ничего не нашёл или форма не ушла.',
  },
  {
    id: 'chk-build',
    group: 'Техника и сборка',
    label: 'Команда npm run build проходит без единой ошибки',
    hint: 'Гарантия, что хостинг соберёт сайт без сбоя.',
  },
  {
    id: 'chk-console',
    group: 'Техника и сборка',
    label: 'В консоли браузера (F12 → Console) нет красных ошибок',
    hint: 'Проверь переходы по всем вкладкам, модалкам и кнопкам.',
  },
  {
    id: 'chk-images',
    group: 'Техника и сборка',
    label: 'Картинки сжаты (WebP / оптимизированный PNG/SVG)',
    hint: 'Фото по 5 МБ с фотоаппарата тормозят загрузку на мобильном интернете.',
  },
  {
    id: 'chk-title',
    group: 'Соцсети и SEO',
    label: 'Заполнены title и description в index.html',
    hint: 'Понятное название во вкладке браузера вместо «Vite + React».',
  },
  {
    id: 'chk-og',
    group: 'Соцсети и SEO',
    label: 'Добавлены фавикон и Open Graph (превью для Telegram)',
    hint: 'Скинь ссылку себе в Избранное в Telegram и проверь карточку.',
  },
  {
    id: 'chk-pwa',
    group: 'Соцсети и SEO',
    label: 'Проверена иконка на экране «Домой» в iPhone (если нужен PWA)',
    hint: 'apple-touch-icon 180×180 PNG и корректный manifest.webmanifest.',
  },
  {
    id: 'chk-env',
    group: 'Безопасность и формы',
    label: 'В коде нет секретных ключей, .env добавлен в .gitignore',
    hint: 'Проверь через git status, что секреты не попадут в репозиторий.',
  },
  {
    id: 'chk-forms',
    group: 'Безопасность и формы',
    label: 'Отправлена тестовая заявка — уведомление реально пришло',
    hint: 'Проверяй именно с живой или превью-ссылки, а не только локально.',
  },
  {
    id: 'chk-rollback',
    group: 'Безопасность и формы',
    label: 'Последняя рабочая версия зафиксирована чистым коммитом',
    hint: 'Всегда есть точка, к которой можно откатиться за 10 секунд.',
  },
]

const STORAGE_KEY = 'wiki-vibecode-launch-checklist-v1'
const GROUPS: CheckItem['group'][] = [
  'Дизайн и iPhone',
  'Техника и сборка',
  'Соцсети и SEO',
  'Безопасность и формы',
]

const AUDIT_PROMPT =
  'Проведи предрелизный аудит проекта: 1) запусти npm run build, 2) проверь index.html на title, фавикон и Open Graph, 3) убедись, что .env и node_modules есть в .gitignore и в src/ нет секретных ключей, 4) проверь CSS на возможный горизонтальный скролл на 390px.'

export function LaunchChecklist() {
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as string[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
    } catch {
      // ignore
    }
  }, [checked])

  const toggle = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const percent = Math.round((checked.length / CHECKLIST_ITEMS.length) * 100)

  return (
    <div className="wf-widget">
      <div className="wf-widget__header">
        <div>
          <span className="wf-tag wf-tag--accent">Интерактивный чек-лист</span>
          <h4 className="wf-widget__title">
            12 проверок перед запуском сайта клиенту
          </h4>
        </div>
        <button
          type="button"
          className="wf-link-btn"
          onClick={() => setChecked([])}
        >
          <RotateCcw size={13} />
          <span>Сбросить для нового проекта</span>
        </button>
      </div>

      <div className="wf-sandbox-body">
        <div className="wf-meter-box">
          <div className="wf-meter-head">
            <span className="wf-label">Готовность к публикации</span>
            <strong
              className={`wf-meter-val ${
                percent === 100 ? 'wf-meter-val--ok' : ''
              }`}
            >
              {checked.length} из {CHECKLIST_ITEMS.length} ({percent}%)
            </strong>
          </div>
          <div className="wf-meter-track">
            <div
              className={`wf-meter-fill ${
                percent === 100
                  ? 'wf-meter-fill--ok'
                  : percent >= 50
                  ? 'wf-meter-fill--warn'
                  : 'wf-meter-fill--ok'
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <div className="wf-checklist-groups">
          {GROUPS.map((group) => (
            <div key={group} className="wf-checklist-group">
              <div className="wf-label">{group}</div>
              <div className="wf-check-grid">
                {CHECKLIST_ITEMS.filter((i) => i.group === group).map((item) => {
                  const isDone = checked.includes(item.id)
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`wf-check-pill wf-check-pill--detailed ${
                        isDone ? 'wf-check-pill--checked' : ''
                      }`}
                      onClick={() => toggle(item.id)}
                    >
                      <span className="wf-check-pill__box">
                        {isDone ? <Check size={12} /> : null}
                      </span>
                      <span className="wf-check-pill__text">
                        <strong>{item.label}</strong>
                        <span className="wf-muted">{item.hint}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="wf-prompt-box">
          <div className="wf-sheet__prompt-head">
            <span className="wf-label wf-label--icon">
              <Sparkles size={13} />
              <span>Промпт для автоматического предрелизного аудита</span>
            </span>
            <CopyButton text={AUDIT_PROMPT} label="Копировать" compact />
          </div>
          <p className="wf-prompt-text">«{AUDIT_PROMPT}»</p>
        </div>
      </div>
    </div>
  )
}
