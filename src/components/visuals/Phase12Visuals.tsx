import { useState } from 'react'
import { VisualFrame } from './VisualFrame'

export function Phase12Visual({ lessonId }: { lessonId: string }) {
  switch (lessonId) {
    case 's1-l1':
      return <ArchitectVsChaos />
    case 's1-l2':
      return <WebRequestTrace />
    case 's1-l3':
      return <LanguagesJsonStack />
    case 's1-l4':
      return <StackDecisionLab />
    case 's2-l1':
      return <TerminalPipeline />
    case 's2-l2':
      return <MountChainExplorer />
    case 's2-l3':
      return <JsxAnatomy />
    case 's2-l4':
      return <DevToolsSchematic />
    case 's3-l1':
      return <AiSlopVsStudioLab />
    case 's3-l2':
      return <TokensSurfaceDepth />
    case 's3-l3':
      return <TypographyRuler />
    case 's3-l4':
      return <GridFlexPlayground />
    case 's3-l5':
      return <MobileFiveStatesLab />
    default:
      return null
  }
}

/* 1.1 Архитектор + ИИ vs Промпт наугад */
function ArchitectVsChaos() {
  return (
    <VisualFrame
      index="Рис. 1.1"
      caption="Почему проекты без архитектуры рассыпаются на пятом запросе, а с рамками растут предсказуемо"
    >
      <div className="vf-grid-2">
        <div className="vf-node vf-node--danger">
          <span className="vf-node__kicker">Без рамок</span>
          <span className="vf-node__title">«Сделай крутой маркетплейс»</span>
          <span className="vf-node__sub">
            Один файл на 1 200 строк → правка шапки ломает форму → бесконечные
            заплатки.
          </span>
          <span className="vf-badge vf-badge--danger" style={{ marginTop: 6 }}>
            ИИ угадывает структуру
          </span>
        </div>

        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">Архитектор + ИИ</span>
          <span className="vf-node__title">Чертёж → Токены → Изолированные файлы</span>
          <span className="vf-node__sub">
            Ты задаёшь папки, палитру и приёмку через Git; ИИ быстро собирает
            узкие модули.
          </span>
          <span className="vf-badge vf-badge--accent" style={{ marginTop: 6 }}>
            Контроль на каждом шаге
          </span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 1.2 Трасса клика за 0.5 сек (интерактивный переключатель) */
function WebRequestTrace() {
  const [mode, setMode] = useState<'static' | 'fullstack'>('static')

  return (
    <VisualFrame
      index="Рис. 1.2"
      caption="Путь запроса за 0.5 сек и граница видимости F12 (переключи тип проекта)"
    >
      <div className="vf-canvas">
        <div className="vf-toolbar">
          <div className="vf-seg">
            <button
              type="button"
              className={`vf-seg__btn ${mode === 'static' ? 'vf-seg__btn--active' : ''}`}
              onClick={() => setMode('static')}
            >
              Лендинг / PWA (0 ₽ сервер)
            </button>
            <button
              type="button"
              className={`vf-seg__btn ${mode === 'fullstack' ? 'vf-seg__btn--active' : ''}`}
              onClick={() => setMode('fullstack')}
            >
              SaaS / Форма / Оплата
            </button>
          </div>
          <span className="vf-badge">
            {mode === 'static'
              ? 'Бэкенд не нужен — всё в браузере'
              : 'Секреты живут строго на сервере'}
          </span>
        </div>

        <div className="vf-flow-row">
          <div className="vf-node">
            <span className="vf-node__kicker">1. DNS</span>
            <span className="vf-node__title">mystudio.ru</span>
            <span className="vf-node__mono">A / CNAME → IP</span>
          </div>
          <span className="vf-arrow">→</span>
          <div className="vf-node">
            <span className="vf-node__kicker">2. CDN / Хостинг</span>
            <span className="vf-node__title">Папка dist/</span>
            <span className="vf-node__mono">HTML · CSS · JS</span>
          </div>
          <span className="vf-arrow vf-arrow--accent">→</span>
          <div className="vf-node vf-node--accent">
            <span className="vf-node__kicker">3. Браузер (F12)</span>
            <span className="vf-node__title">Весь фронтенд</span>
            <span className="vf-node__mono">Публичная зона</span>
          </div>
          <span className="vf-arrow">⇄</span>
          <div
            className={`vf-node ${
              mode === 'fullstack' ? 'vf-node--ok' : 'vf-node--muted'
            }`}
          >
            <span className="vf-node__kicker">4. Сервер + БД</span>
            <span className="vf-node__title">API · Supabase</span>
            <span className="vf-node__mono">Секреты · Оплаты</span>
          </div>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 1.3 Слоёный разрез языков и JSON */
function LanguagesJsonStack() {
  return (
    <VisualFrame
      index="Рис. 1.3"
      caption="Разделение языков по зонам и универсальный транспорт JSON между ними"
    >
      <div className="vf-flow-row">
        <div className="vf-node">
          <span className="vf-node__kicker">Браузер (Frontend)</span>
          <span className="vf-node__title">HTML · CSS · TypeScript</span>
          <span className="vf-node__sub">
            Каркас разметки, визуальный слой и интерактивная логика экрана.
          </span>
        </div>
        <span className="vf-arrow vf-arrow--accent">⇄</span>
        <div className="vf-node vf-node--accent" style={{ flex: '0.75' }}>
          <span className="vf-node__kicker">Клей сети</span>
          <span className="vf-node__title">JSON</span>
          <span className="vf-node__mono">{'{ "price": 4900 }'}</span>
        </div>
        <span className="vf-arrow vf-arrow--accent">⇄</span>
        <div className="vf-node">
          <span className="vf-node__kicker">Сервер и данные</span>
          <span className="vf-node__title">Node.js · Python · SQL</span>
          <span className="vf-node__sub">
            API-маршруты, Telegram-боты, ИИ-шлюзы и таблицы базы данных.
          </span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 1.4 Интерактивный подборщик стека */
function StackDecisionLab() {
  const [seo, setSeo] = useState(false)
  const [backend, setBackend] = useState(false)
  const [telegram, setTelegram] = useState(false)

  const active = telegram
    ? 'tg'
    : backend
      ? 'saas'
      : seo
        ? 'astro'
        : 'vite'

  return (
    <VisualFrame
      index="Рис. 1.4"
      caption="Отметь реальные требования проекта — схема подсветит минимальный достаточный стек"
    >
      <div className="vf-canvas">
        <div className="vf-toolbar">
          <div className="wf-chips">
            <button
              type="button"
              className={`wf-chip ${seo ? 'wf-chip--active' : ''}`}
              onClick={() => setSeo((v) => !v)}
            >
              20+ SEO-страниц
            </button>
            <button
              type="button"
              className={`wf-chip ${backend ? 'wf-chip--active' : ''}`}
              onClick={() => setBackend((v) => !v)}
            >
              Аккаунты / Оплата / ИИ-ключи
            </button>
            <button
              type="button"
              className={`wf-chip ${telegram ? 'wf-chip--active' : ''}`}
              onClick={() => setTelegram((v) => !v)}
            >
              Внутри Telegram
            </button>
          </div>
        </div>

        <div className="vf-grid-4">
          <div className={`vf-node ${active === 'vite' ? 'vf-node--accent' : 'vf-node--muted'}`}>
            <span className="vf-node__kicker">Статика / PWA</span>
            <span className="vf-node__title">Vite + React + TS</span>
            <span className="vf-node__mono">localStorage · SW</span>
          </div>
          <div className={`vf-node ${active === 'astro' ? 'vf-node--accent' : 'vf-node--muted'}`}>
            <span className="vf-node__kicker">Контент / SEO</span>
            <span className="vf-node__title">Astro + Markdown</span>
            <span className="vf-node__mono">100/100 PageSpeed</span>
          </div>
          <div className={`vf-node ${active === 'saas' ? 'vf-node--accent' : 'vf-node--muted'}`}>
            <span className="vf-node__kicker">Облачный SaaS</span>
            <span className="vf-node__title">Next.js + Supabase</span>
            <span className="vf-node__mono">API Routes · RLS</span>
          </div>
          <div className={`vf-node ${active === 'tg' ? 'vf-node--accent' : 'vf-node--muted'}`}>
            <span className="vf-node__kicker">Telegram</span>
            <span className="vf-node__title">React + aiogram</span>
            <span className="vf-node__mono">Mini App + Bot</span>
          </div>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 2.1 Терминальный конвейер */
function TerminalPipeline() {
  return (
    <VisualFrame
      index="Рис. 2.1"
      caption="Как package.json и 3 команды терминала управляют сборкой проекта"
    >
      <div className="vf-flow-row">
        <div className="vf-node">
          <span className="vf-node__kicker">Список пакетов</span>
          <span className="vf-node__title">package.json</span>
          <span className="vf-node__mono">npm install → node_modules/</span>
        </div>
        <span className="vf-arrow">→</span>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">Разработка</span>
          <span className="vf-node__title">npm run dev</span>
          <span className="vf-node__mono">localhost:5173 · HMR 0.1s</span>
        </div>
        <span className="vf-arrow">→</span>
        <div className="vf-node vf-node--ok">
          <span className="vf-node__kicker">Проверка и релиз</span>
          <span className="vf-node__title">npm run build</span>
          <span className="vf-node__mono">tsc проверка → dist/</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 2.2 Кликабельная цепочка запуска */
const MOUNT_NODES = [
  {
    id: 'html',
    file: 'index.html',
    role: 'Паспорт и точка входа',
    safety: 'safe',
    detail: 'Содержит <title>, шрифты, Open Graph, пустой <div id="root"> и запуск main.tsx.',
  },
  {
    id: 'main',
    file: 'src/main.tsx',
    role: 'Монтирование React',
    safety: 'caution',
    detail: 'Подключает глобальные CSS-файлы и вставляет компонент <App /> внутрь #root.',
  },
  {
    id: 'app',
    file: 'src/App.tsx',
    role: 'Каркас и навигация',
    safety: 'caution',
    detail: 'Держит верхнюю панель, сайдбар, переключение разделов и общий прогресс.',
  },
  {
    id: 'content',
    file: 'src/content/*.ts',
    role: 'Чистые данные и тексты',
    safety: 'safe',
    detail: 'Самая безопасная зона: заголовки, уроки, цены и списки отделены от вёрстки.',
  },
] as const

function MountChainExplorer() {
  const [selected, setSelected] = useState<string>('html')
  const active = MOUNT_NODES.find((n) => n.id === selected) ?? MOUNT_NODES[0]

  return (
    <VisualFrame
      index="Рис. 2.2"
      caption="Кликни на любой файл в цепочке запуска, чтобы увидеть его роль"
    >
      <div className="vf-canvas">
        <div className="vf-flow-row">
          {MOUNT_NODES.map((node, idx) => (
            <div key={node.id} style={{ display: 'contents' }}>
              <button
                type="button"
                className={`vf-node ${selected === node.id ? 'vf-node--accent' : ''}`}
                style={{ textAlign: 'left', flex: 1 }}
                onClick={() => setSelected(node.id)}
              >
                <span className="vf-node__kicker">Шаг 0{idx + 1}</span>
                <span className="vf-node__title" style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                  {node.file}
                </span>
                <span className="vf-node__sub">{node.role}</span>
              </button>
              {idx < MOUNT_NODES.length - 1 && <span className="vf-arrow">→</span>}
            </div>
          ))}
        </div>

        <div className="vf-node">
          <div className="vf-toolbar">
            <span className="vf-node__title">{active.file} — {active.role}</span>
            <span className={`vf-badge ${active.safety === 'safe' ? 'vf-badge--ok' : ''}`}>
              {active.safety === 'safe' ? 'Свободно править руками' : 'Править точечно'}
            </span>
          </div>
          <span className="vf-node__sub">{active.detail}</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 2.3 Анатомия JSX и TS */
function JsxAnatomy() {
  return (
    <VisualFrame
      index="Рис. 2.3"
      caption="Безопасная анатомия строки данных: системные ключи слева не трогаем, меняем только текст справа"
    >
      <div className="vf-grid-3">
        <div className="vf-node">
          <span className="vf-node__kicker">Не переименовывать</span>
          <span className="vf-node__mono" style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
            title:
          </span>
          <span className="vf-node__sub">Системный ключ, по которому компонент читает поле.</span>
        </div>
        <div className="vf-node vf-node--ok">
          <span className="vf-node__kicker">Безопасная зона</span>
          <span className="vf-node__mono" style={{ fontSize: 13, fontWeight: 600, color: 'var(--ok-text)' }}>
            'Сайты и «умные» PWA'
          </span>
          <span className="vf-node__sub">Меняй слова внутри парных кавычек; внутри используй «ёлочки».</span>
        </div>
        <div className="vf-node">
          <span className="vf-node__kicker">Граница элемента</span>
          <span className="vf-node__mono" style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
            ,  {'{...}'}  {'</tag>'}
          </span>
          <span className="vf-node__sub">Запятая в конце и закрывающий тег обязательны.</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 2.4 Схема Chrome DevTools F12 */
const DEVTOOLS_TABS = [
  {
    id: 'elements',
    label: 'Elements',
    clue: 'Инспектор вёрстки и CSS',
    action: 'Кликни стрелкой по элементу на экране → справа крути padding, font-size и color в реальном времени.',
    sample: '<button class="wf-btn"> → padding: 7px 13px; border-radius: 6px;',
  },
  {
    id: 'console',
    label: 'Console',
    clue: 'Причина белого экрана',
    action: 'Первая красная строка даёт имя файла и номер строки сбоя — копируй её агенту целиком.',
    sample: 'Uncaught TypeError: Cannot read properties of undefined (PriceCard.tsx:42)',
  },
  {
    id: 'network',
    label: 'Network',
    clue: 'Запросы форм и вес медиа',
    action: 'Смотри статус запроса (200 OK / 404 / 500), отправленный JSON и размер .webp картинок.',
    sample: 'POST /api/lead   Status: 200 OK   Time: 184 ms   Payload: { "name": "Иван" }',
  },
  {
    id: 'application',
    label: 'Application',
    clue: 'localStorage и PWA',
    action: 'Проверяй manifest.webmanifest, статус Service Worker и ключи сохранённых данных в Local Storage.',
    sample: 'Local Storage → personal-dev-handbook-progress-v2 → { "completedLessons": [...] }',
  },
] as const

function DevToolsSchematic() {
  const [tab, setTab] = useState<string>('elements')
  const active = DEVTOOLS_TABS.find((t) => t.id === tab) ?? DEVTOOLS_TABS[0]

  return (
    <VisualFrame
      index="Рис. 2.4"
      caption="4 главные вкладки Chrome DevTools (F12) — выбери вкладку, чтобы увидеть главную улику"
    >
      <div className="vf-canvas">
        <div className="vf-seg">
          {DEVTOOLS_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`vf-seg__btn ${tab === t.id ? 'vf-seg__btn--active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="vf-node">
          <span className="vf-node__kicker">{active.clue}</span>
          <span className="vf-node__sub">{active.action}</span>
          <div
            style={{
              marginTop: 8,
              padding: '8px 10px',
              borderRadius: 6,
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              fontFamily: 'var(--font-mono)',
              fontSize: 11.5,
              color: tab === 'console' ? 'var(--danger-text)' : 'var(--text-primary)',
            }}
          >
            {active.sample}
          </div>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 3.1 Живой стенд: Нейрослоп vs Чистая система */
function AiSlopVsStudioLab() {
  const [mode, setMode] = useState<'slop' | 'studio'>('slop')

  return (
    <VisualFrame
      index="Рис. 3.1"
      caption="Переключатель наглядно показывает, как отказ от градиентов, центровки и теней меняет восприятие продукта"
    >
      <div className="vf-canvas">
        <div className="vf-toolbar">
          <div className="vf-seg">
            <button
              type="button"
              className={`vf-seg__btn ${mode === 'slop' ? 'vf-seg__btn--active' : ''}`}
              onClick={() => setMode('slop')}
            >
              ИИ-шаблон (Нейрослоп)
            </button>
            <button
              type="button"
              className={`vf-seg__btn ${mode === 'studio' ? 'vf-seg__btn--active' : ''}`}
              onClick={() => setMode('studio')}
            >
              Чистая система (Framer)
            </button>
          </div>
          <span className={`vf-badge ${mode === 'studio' ? 'vf-badge--ok' : 'vf-badge--danger'}`}>
            {mode === 'slop'
              ? 'Градиент + центровка + грязная тень'
              : 'Левая силовая линия + 1px рамка + контраст'}
          </span>
        </div>

        {mode === 'slop' ? (
          <div
            style={{
              padding: 24,
              borderRadius: 18,
              background: 'var(--bg-page)',
              boxShadow: '0 14px 36px rgba(99, 102, 241, 0.28)',
              border: '2px solid rgba(139, 92, 246, 0.4)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span
              style={{
                padding: '3px 10px',
                borderRadius: 999,
                fontSize: 11,
                background: 'linear-gradient(90deg, #6366f1, #ec4899)',
                color: '#fff',
                fontWeight: 600,
              }}
            >
              🚀 Инновационное решение
            </span>
            <div
              style={{
                fontSize: 20,
                fontWeight: 700,
                background: 'linear-gradient(90deg, #4f46e5, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Умный дизайн нового поколения
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', maxWidth: 360 }}>
              Выровненный по центру текст с кислотным градиентом, эмодзи и тяжёлой цветной тенью.
            </p>
          </div>
        ) : (
          <div
            style={{
              padding: 22,
              borderRadius: 12,
              background: 'var(--bg-page)',
              border: '1px solid var(--border-default)',
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <span className="vf-node__kicker">Design System · 01</span>
            <div
              style={{
                fontSize: 20,
                fontWeight: 650,
                letterSpacing: '-0.03em',
                color: 'var(--text-primary)',
              }}
            >
              Чистая иерархия и воздух
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', maxWidth: 440, lineHeight: 1.55 }}>
              Строгая левая линия, один нейтральный фон, тонкая граница 1px и акцент только на действии.
            </p>
            <div style={{ marginTop: 4 }}>
              <span className="wf-btn wf-btn--sm wf-btn--active">Начать проект →</span>
            </div>
          </div>
        )}
      </div>
    </VisualFrame>
  )
}

/* 3.2 Слои поверхностей tokens.css */
function TokensSurfaceDepth() {
  return (
    <VisualFrame
      index="Рис. 3.2"
      caption="Три уровня поверхностей и три уровня контраста текста работают синхронно в обеих темах"
    >
      <div className="vf-grid-3">
        <div className="vf-node" style={{ background: 'var(--bg-page)' }}>
          <span className="vf-node__kicker">Уровень 1</span>
          <span className="vf-node__title">--bg-page</span>
          <span className="vf-node__sub">Чистый холст страницы без лишнего шума.</span>
        </div>
        <div className="vf-node" style={{ background: 'var(--bg-subtle)' }}>
          <span className="vf-node__kicker">Уровень 2</span>
          <span className="vf-node__title">--bg-subtle</span>
          <span className="vf-node__sub">Фон Bento-схем, окон кода и мягких состояний.</span>
        </div>
        <div className="vf-node" style={{ background: 'var(--bg-hover)' }}>
          <span className="vf-node__kicker">Уровень 3</span>
          <span className="vf-node__title">--border-subtle</span>
          <span className="vf-node__sub">Полупрозрачная граница 1px адаптируется к фону.</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 3.3 Визуальная линейка типографики */
function TypographyRuler() {
  return (
    <VisualFrame
      index="Рис. 3.3"
      caption="Плотность заголовка (-0.03em), длина строки (65ch) и табличные цифры (tabular-nums)"
    >
      <div className="vf-grid-2">
        <div className="vf-node">
          <span className="vf-node__kicker">Рыхлая типографика</span>
          <div style={{ fontSize: 19, fontWeight: 600, letterSpacing: '0.02em', lineHeight: 1.45 }}>
            Заголовок без трекинга
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
            1 110 ₽<br />8 880 ₽ (цифры пляшут)
          </div>
        </div>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">Собранная типографика</span>
          <div style={{ fontSize: 19, fontWeight: 650, letterSpacing: '-0.03em', lineHeight: 1.15 }}>
            Плотный упругий заголовок
          </div>
          <div
            style={{
              fontSize: 12.5,
              color: 'var(--text-primary)',
              fontVariantNumeric: 'tabular-nums',
              fontFamily: 'var(--font-mono)',
              marginTop: 4,
            }}
          >
            1 110 ₽<br />8 880 ₽ (ровный столбик)
          </div>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 3.4 Интерактивная песочница Flexbox / Grid */
function GridFlexPlayground() {
  const [cols, setCols] = useState<3 | 2 | 1>(3)

  return (
    <VisualFrame
      index="Рис. 3.4"
      caption="Резиновая сетка CSS Grid auto-fit сама перестраивается под ширину окна без горизонтального скролла"
    >
      <div className="vf-canvas">
        <div className="vf-toolbar">
          <div className="vf-seg">
            <button
              type="button"
              className={`vf-seg__btn ${cols === 3 ? 'vf-seg__btn--active' : ''}`}
              onClick={() => setCols(3)}
            >
              Desktop (1280px · 3 кол.)
            </button>
            <button
              type="button"
              className={`vf-seg__btn ${cols === 2 ? 'vf-seg__btn--active' : ''}`}
              onClick={() => setCols(2)}
            >
              Tablet (768px · 2 кол.)
            </button>
            <button
              type="button"
              className={`vf-seg__btn ${cols === 1 ? 'vf-seg__btn--active' : ''}`}
              onClick={() => setCols(1)}
            >
              Mobile (390px · 1 кол.)
            </button>
          </div>
          <span className="vf-badge">gap: 12px · padding &lt; внешний отступ</span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            gap: 10,
            maxWidth: cols === 1 ? 260 : cols === 2 ? 460 : '100%',
            transition: 'max-width 0.2s ease',
          }}
        >
          {[1, 2, 3].map((n) => (
            <div key={n} className="vf-node">
              <span className="vf-node__kicker">Карточка 0{n}</span>
              <span className="vf-node__mono">minmax(min(100%, 270px), 1fr)</span>
            </div>
          ))}
        </div>
      </div>
    </VisualFrame>
  )
}

/* 3.5 5 состояний экрана и физика 390px */
type UiState = 'default' | 'loading' | 'empty' | 'error' | 'success'

function MobileFiveStatesLab() {
  const [state, setState] = useState<UiState>('default')

  return (
    <VisualFrame
      index="Рис. 3.5"
      caption="Переключай 5 обязательных состояний живого интерфейса на мобильной ширине 390px"
    >
      <div className="vf-canvas">
        <div className="vf-seg" style={{ flexWrap: 'wrap' }}>
          {(
            [
              ['default', '1. Default'],
              ['loading', '2. Loading'],
              ['empty', '3. Empty'],
              ['error', '4. Error'],
              ['success', '5. Success'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`vf-seg__btn ${state === id ? 'vf-seg__btn--active' : ''}`}
              onClick={() => setState(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="vf-grid-2">
          <div className="vf-node">
            <span className="vf-node__kicker">Живой экран (390px)</span>
            {state === 'default' && (
              <>
                <span className="vf-node__title">Найдено 3 тарифа</span>
                <span className="vf-node__sub">Кнопка ≥ 44px · Инпут ≥ 16px (без зума iOS)</span>
              </>
            )}
            {state === 'loading' && (
              <>
                <span className="vf-node__title">Отправляем заявку…</span>
                <div className="vf-meter" style={{ marginTop: 6 }}>
                  <div className="vf-meter__fill" style={{ width: '58%' }} />
                </div>
                <span className="vf-node__sub">Кнопка заблокирована от двойного нажатия</span>
              </>
            )}
            {state === 'empty' && (
              <>
                <span className="vf-node__title">Пока 0 записей</span>
                <span className="vf-node__sub">Понятная подсказка вместо пустого белого поля</span>
              </>
            )}
            {state === 'error' && (
              <>
                <span className="vf-node__title" style={{ color: 'var(--danger-text)' }}>
                  Не удалось отправить форму
                </span>
                <span className="vf-node__sub">Проверь сеть и нажми «Повторить» — текст не стёрся</span>
              </>
            )}
            {state === 'success' && (
              <>
                <span className="vf-node__title" style={{ color: 'var(--ok-text)' }}>
                  Заявка принята
                </span>
                <span className="vf-node__sub">Мгновенный тактильный отклик подтверждает действие</span>
              </>
            )}
          </div>

          <div className="vf-node">
            <span className="vf-node__kicker">Физика смартфона</span>
            <span className="vf-node__mono">min-height: 44px (тап-зона)</span>
            <span className="vf-node__mono">font-size: 16px (input без зума)</span>
            <span className="vf-node__mono">env(safe-area-inset-bottom)</span>
          </div>
        </div>
      </div>
    </VisualFrame>
  )
}
