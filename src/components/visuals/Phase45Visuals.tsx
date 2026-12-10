import { useState } from 'react'
import { VisualFrame } from './VisualFrame'

export function Phase45Visual({ lessonId }: { lessonId: string }) {
  switch (lessonId) {
    case 's6-l1':
      return <LandingBlueprint />
    case 's6-l2':
      return <LeadFormHoneypot />
    case 's6-l3':
      return <OpenGraphAnatomy />
    case 's6-l4':
      return <MultipageGenerator />
    case 's7-l1':
      return <ReactStateLoop />
    case 's7-l2':
      return <LocalFirstStorage />
    case 's7-l3':
      return <BrowserVsPwa />
    case 's7-l4':
      return <ServiceWorkerLab />
    case 's8-l1':
      return <RestVsWebhook />
    case 's8-l2':
      return <SupabaseRlsLab />
    case 's8-l3':
      return <SafePaymentGateway />
    case 's8-l4':
      return <TelegramArchitecture />
    case 's9-l1':
      return <HostingQuadrant />
    case 's9-l2':
      return <CiCdPipeline />
    case 's9-l3':
      return <DnsAndUptime />
    case 's10-l1':
      return <FeaturesRefactorTree />
    case 's10-l2':
      return <ClientCmsScale />
    case 's10-l3':
      return <CommercialHandover />
    case 's10-l4':
      return <FiveProjectsLadder />
    default:
      return null
  }
}

/* 6.1 Каркас 6 секций лендинга */
function LandingBlueprint() {
  const sections = [
    ['01', 'HeroSection.tsx', 'Оффер + CTA'],
    ['02', 'ProcessSection.tsx', 'Как работаем'],
    ['03', 'CasesSection.tsx', 'Доказательства'],
    ['04', 'PricingSection.tsx', 'Тарифы'],
    ['05', 'FaqSection.tsx', 'Снятие сомнений'],
    ['06', 'LeadFormSection.tsx', 'Заявка в TG'],
  ]
  return (
    <VisualFrame
      index="Рис. 6.1"
      caption="Модульный лендинг: каждый смысловой экран живёт в отдельном файле до 120 строк, а все тексты — в content/landing.ts"
    >
      <div className="vf-grid-3">
        {sections.map(([num, file, desc]) => (
          <div key={num} className="vf-node">
            <span className="vf-node__kicker">Секция {num}</span>
            <span className="vf-node__mono" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
              {file}
            </span>
            <span className="vf-node__sub">{desc}</span>
          </div>
        ))}
      </div>
    </VisualFrame>
  )
}

/* 6.2 Форма заявки с Honeypot */
function LeadFormHoneypot() {
  return (
    <VisualFrame
      index="Рис. 6.2"
      caption="Защита формы без раздражающей капчи: невидимое поле отсекает спам-ботов, реальная заявка идёт через сервер"
    >
      <div className="vf-flow-row">
        <div className="vf-node">
          <span className="vf-node__kicker">Форма</span>
          <span className="vf-node__title">Имя + Телефон</span>
          <span className="vf-node__mono">disabled при отправке</span>
        </div>
        <span className="vf-arrow">→</span>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">Ловушка Honeypot</span>
          <span className="vf-node__title">company_website</span>
          <span className="vf-node__sub">Заполнено ботом → тихий сброс</span>
        </div>
        <span className="vf-arrow vf-arrow--accent">→</span>
        <div className="vf-node vf-node--ok">
          <span className="vf-node__kicker">Сервер /api/lead</span>
          <span className="vf-node__title">Чат Telegram</span>
          <span className="vf-node__mono">BOT_TOKEN скрыт</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 6.3 Анатомия Open Graph превью */
function OpenGraphAnatomy() {
  return (
    <VisualFrame
      index="Рис. 6.3"
      caption="Как мета-теги из <head> в index.html собираются в карточку ссылки в Telegram"
    >
      <div className="vf-grid-2">
        <div className="vf-node">
          <span className="vf-node__kicker">Превью в Telegram</span>
          <div
            style={{
              marginTop: 6,
              padding: 12,
              borderLeft: '2px solid var(--accent)',
              background: 'var(--bg-subtle)',
              borderRadius: '0 8px 8px 0',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <span className="vf-node__mono" style={{ color: 'var(--accent)' }}>mystudio.ru</span>
            <strong style={{ fontSize: 13 }}>Студия Контур — Сайты и PWA</strong>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              Проектируем быстрые лендинги и приложения за 14 дней.
            </span>
            <div
              style={{
                marginTop: 6,
                height: 54,
                borderRadius: 6,
                border: '1px dashed var(--border-default)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--text-muted)',
              }}
            >
              og-cover.png · 1200 × 630 px
            </div>
          </div>
        </div>
        <div className="vf-node">
          <span className="vf-node__kicker">Теги в index.html</span>
          <span className="vf-node__mono">favicon.svg → иконка вкладки</span>
          <span className="vf-node__mono">og:title → жирный заголовок</span>
          <span className="vf-node__mono">og:description → 2 строки сути</span>
          <span className="vf-node__mono">og:image → обложка 1200×630</span>
          <span className="vf-node__sub" style={{ marginTop: 4 }}>
            После замены обложки сбрось кэш через @WebpageBot.
          </span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 6.4 Генератор многостраничника */
function MultipageGenerator() {
  return (
    <VisualFrame
      index="Рис. 6.4"
      caption="Как Astro / Next.js превращает один шаблон и папку текстов в десятки быстрых SEO-страниц"
    >
      <div className="vf-flow-row">
        <div className="vf-node">
          <span className="vf-node__kicker">1 каркас</span>
          <span className="vf-node__mono">BaseLayout.astro</span>
          <span className="vf-node__sub">Общая шапка, подвал, SEO</span>
        </div>
        <span className="vf-arrow">+</span>
        <div className="vf-node">
          <span className="vf-node__kicker">Коллекция</span>
          <span className="vf-node__mono">content/cases/*.md</span>
          <span className="vf-node__sub">30 файлов кейсов</span>
        </div>
        <span className="vf-arrow vf-arrow--accent">→</span>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">Сборка build</span>
          <span className="vf-node__mono">/cases/[slug]</span>
          <span className="vf-node__sub">30 HTML + sitemap.xml</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 7.1 Цикл реактивности React */
function ReactStateLoop() {
  return (
    <VisualFrame
      index="Рис. 7.1"
      caption="Формула UI = f(State): производные списки вычисляются на лету без дублирования в отдельном useState"
    >
      <div className="vf-flow-row">
        <div className="vf-node">
          <span className="vf-node__kicker">1. Событие</span>
          <span className="vf-node__title">Клик / ввод текста</span>
        </div>
        <span className="vf-arrow">→</span>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">2. State</span>
          <span className="vf-node__mono">setQuery / setCategory</span>
        </div>
        <span className="vf-arrow vf-arrow--accent">→</span>
        <div className="vf-node">
          <span className="vf-node__kicker">3. Вычисление</span>
          <span className="vf-node__mono">ITEMS.filter(...)</span>
        </div>
        <span className="vf-arrow">→</span>
        <div className="vf-node vf-node--ok">
          <span className="vf-node__kicker">4. Экран</span>
          <span className="vf-node__title">Точечный рендер</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 7.2 Local-First память */
function LocalFirstStorage() {
  return (
    <VisualFrame
      index="Рис. 7.2"
      caption="Архитектура Local-First: версионированный ключ, обязательный try/catch и клапан резервного бэкапа в JSON"
    >
      <div className="vf-flow-row">
        <div className="vf-node">
          <span className="vf-node__kicker">Интерфейс</span>
          <span className="vf-node__title">React useState</span>
        </div>
        <span className="vf-arrow vf-arrow--accent">⇄</span>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">Защитная обёртка</span>
          <span className="vf-node__mono">try / catch + JSON</span>
        </div>
        <span className="vf-arrow vf-arrow--accent">⇄</span>
        <div className="vf-node vf-node--ok">
          <span className="vf-node__kicker">Память устройства</span>
          <span className="vf-node__mono">localStorage (key-v1)</span>
          <span className="vf-node__sub">+ экспорт backup.json</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 7.3 Браузер vs Standalone PWA */
function BrowserVsPwa() {
  return (
    <VisualFrame
      index="Рис. 7.3"
      caption="Режим display: standalone в manifest.webmanifest убирает адресную строку браузера и ставит иконку на домашний экран"
    >
      <div className="vf-grid-2">
        <div className="vf-node">
          <span className="vf-node__kicker">Обычная вкладка Safari</span>
          <div style={{ padding: '5px 8px', borderRadius: 4, background: 'var(--bg-subtle)', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
            🔒 site.ru — адресная строка + тулбар
          </div>
          <span className="vf-node__sub">Съедает ~110px полезной высоты экрана смартфона.</span>
        </div>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">Установленное PWA (standalone)</span>
          <div style={{ padding: '5px 8px', borderRadius: 4, background: 'var(--accent-soft)', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
            100% экрана · Иконка 180 / 192 / 512 px
          </div>
          <span className="vf-node__sub">Запускается с рабочего стола как нативное приложение.</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 7.4 Интерактивный переключатель Service Worker Network-First */
function ServiceWorkerLab() {
  const [online, setOnline] = useState(true)

  return (
    <VisualFrame
      index="Рис. 7.4"
      caption="Стратегия Network-First для HTML: переключи наличие сети, чтобы увидеть маршрут sw.js"
    >
      <div className="vf-canvas">
        <div className="vf-seg">
          <button
            type="button"
            className={`vf-seg__btn ${online ? 'vf-seg__btn--active' : ''}`}
            onClick={() => setOnline(true)}
          >
            Есть интернет (Онлайн)
          </button>
          <button
            type="button"
            className={`vf-seg__btn ${!online ? 'vf-seg__btn--active' : ''}`}
            onClick={() => setOnline(false)}
          >
            В самолёте / Метро (Офлайн)
          </button>
        </div>

        <div className="vf-flow-row">
          <div className="vf-node">
            <span className="vf-node__kicker">Открытие PWA</span>
            <span className="vf-node__title">Service Worker (sw.js)</span>
          </div>
          <span className="vf-arrow vf-arrow--accent">→</span>
          <div className={`vf-node ${online ? 'vf-node--accent' : 'vf-node--muted'}`}>
            <span className="vf-node__kicker">1. Запрос в сеть</span>
            <span className="vf-node__title">Свежий index.html</span>
            <span className="vf-node__sub">
              {online ? 'Загружен свежий релиз и сохранён в кэш' : 'Сеть недоступна → переход к кэшу'}
            </span>
          </div>
          <span className="vf-arrow">→</span>
          <div className={`vf-node ${!online ? 'vf-node--ok' : ''}`}>
            <span className="vf-node__kicker">2. Кэш устройства</span>
            <span className="vf-node__title">CACHE_NAME v1</span>
            <span className="vf-node__sub">
              {online ? 'Обновлён в фоне для следующего офлайна' : 'Мгновенный запуск интерфейса без сети!'}
            </span>
          </div>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 8.1 REST Request vs Webhook */
function RestVsWebhook() {
  return (
    <VisualFrame
      index="Рис. 8.1"
      caption="Два направления связи: прямой запрос клиента (Request) и обратный звонок сервиса (Webhook)"
    >
      <div className="vf-grid-2">
        <div className="vf-node">
          <span className="vf-node__kicker">1. HTTP Request (Ты звонишь)</span>
          <span className="vf-node__mono">POST /api/orders → 201 Created</span>
          <span className="vf-node__sub">Твой код отправляет JSON и сразу получает ответ со статусом 2xx / 4xx / 5xx.</span>
        </div>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">2. Webhook (Сервис звонит тебе)</span>
          <span className="vf-node__mono">Банк → POST /api/webhooks/pay</span>
          <span className="vf-node__sub">Как только клиент оплатил, банк сам стучится на твой сервер и подтверждает оплату.</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 8.2 Интерактивный щит Supabase RLS */
function SupabaseRlsLab() {
  const [rlsOn, setRlsOn] = useState(true)

  return (
    <VisualFrame
      index="Рис. 8.2"
      caption="Попробуй выключить RLS: с публичным anon-ключом таблица без RLS открыта на чтение чужих записей"
    >
      <div className="vf-canvas">
        <div className="vf-toolbar">
          <div className="vf-seg">
            <button
              type="button"
              className={`vf-seg__btn ${rlsOn ? 'vf-seg__btn--active' : ''}`}
              onClick={() => setRlsOn(true)}
            >
              RLS Включён (auth.uid() = user_id)
            </button>
            <button
              type="button"
              className={`vf-seg__btn ${!rlsOn ? 'vf-seg__btn--active' : ''}`}
              onClick={() => setRlsOn(false)}
            >
              RLS Выключен (Опасно!)
            </button>
          </div>
          <span className={`vf-badge ${rlsOn ? 'vf-badge--ok' : 'vf-badge--danger'}`}>
            Вошёл пользователь: Иван (id_ivan)
          </span>
        </div>

        <div className="vf-grid-2">
          <div className="vf-node vf-node--ok">
            <span className="vf-node__kicker">Строка #1 · user_id: id_ivan</span>
            <span className="vf-node__title">«Личный план Ивана»</span>
            <span className="vf-node__sub">Видно Ивану: Да (своя запись)</span>
          </div>
          <div className={`vf-node ${rlsOn ? 'vf-node--muted' : 'vf-node--danger'}`}>
            <span className="vf-node__kicker">Строка #2 · user_id: id_anna</span>
            <span className="vf-node__title">«Приватные заметки Анны»</span>
            <span className="vf-node__sub">
              {rlsOn
                ? 'Скрыто на уровне PostgreSQL — доступ заблокирован'
                : 'УТЕЧКА! Иван видит и может удалить чужую строку'}
            </span>
          </div>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 8.3 Безопасный шлюз оплат и ИИ */
function SafePaymentGateway() {
  return (
    <VisualFrame
      index="Рис. 8.3"
      caption="Никогда не верь цене из браузера: клиент передаёт только planId, а доступ открывается строго по вебхуку банка"
    >
      <div className="vf-flow-row">
        <div className="vf-node">
          <span className="vf-node__kicker">Браузер</span>
          <span className="vf-node__mono">{'{ planId: "pro" }'}</span>
          <span className="vf-node__sub">Без суммы и ключей</span>
        </div>
        <span className="vf-arrow">→</span>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">Твой сервер</span>
          <span className="vf-node__title">Берёт цену из БД</span>
          <span className="vf-node__sub">Проверяет сессию и лимиты</span>
        </div>
        <span className="vf-arrow vf-arrow--accent">→</span>
        <div className="vf-node vf-node--ok">
          <span className="vf-node__kicker">Банк → Webhook</span>
          <span className="vf-node__title">Открывает тариф</span>
          <span className="vf-node__sub">По криптоподписи</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 8.4 Архитектура Telegram Бот + Mini App */
function TelegramArchitecture() {
  return (
    <VisualFrame
      index="Рис. 8.4"
      caption="Две независимые половинки Telegram-продукта в одном репозитории: webapp/ и bot/"
    >
      <div className="vf-grid-2">
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">webapp/ · Хостинг статики</span>
          <span className="vf-node__title">Mini App (Vite + React)</span>
          <span className="vf-node__sub">
            Открывается в шторке поверх чата: тема Telegram, HapticFeedback,
            MainButton и подписанная строка initData.
          </span>
        </div>
        <div className="vf-node">
          <span className="vf-node__kicker">bot/ · VPS 24/7</span>
          <span className="vf-node__title">Бот (Python aiogram / Node)</span>
          <span className="vf-node__sub">
            Встречает по /start, проверяет подпись initData через BOT_TOKEN и
            шлёт пуш-уведомления о записях в личку.
          </span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 9.1 Квадрант выбора хостинга 2×2 */
function HostingQuadrant() {
  return (
    <VisualFrame
      index="Рис. 9.1"
      caption="Матрица выбора хостинга по двум осям: география аудитории и потребность в серверном процессе 24/7"
    >
      <div className="vf-grid-2">
        <div className="vf-node">
          <span className="vf-node__kicker">Статика / PWA · Аудитория РФ</span>
          <span className="vf-node__title">Timeweb Cloud Apps · GitHub Pages</span>
          <span className="vf-node__sub">Открывается без VPN, оплата картой РФ.</span>
        </div>
        <div className="vf-node">
          <span className="vf-node__kicker">Статика / PWA · Глобально</span>
          <span className="vf-node__title">Vercel · Cloudflare Pages</span>
          <span className="vf-node__sub">Мгновенный глобальный CDN и бесплатный тариф.</span>
        </div>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">Сервер / Бот 24/7 · РФ</span>
          <span className="vf-node__title">Облачный VPS Timeweb / Selectel</span>
          <span className="vf-node__sub">Ubuntu + Docker/systemd (~250 ₽/мес).</span>
        </div>
        <div className="vf-node">
          <span className="vf-node__kicker">Сервер / SaaS · Глобально</span>
          <span className="vf-node__title">Vercel + Supabase · Railway / Fly.io</span>
          <span className="vf-node__sub">Автомасштабирование и серверные API Routes.</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 9.2 Конвейер CI/CD */
function CiCdPipeline() {
  return (
    <VisualFrame
      index="Рис. 9.2"
      caption="Две ветки автодеплоя: main обновляет боевой сайт после проверки сборки, feat/* выдаёт превью-ссылку клиенту"
    >
      <div className="vf-canvas">
        <div className="vf-flow-row">
          <div className="vf-node">
            <span className="vf-node__kicker">git push main</span>
            <span className="vf-node__title">GitHub</span>
          </div>
          <span className="vf-arrow">→</span>
          <div className="vf-node">
            <span className="vf-node__kicker">Облачная проверка</span>
            <span className="vf-node__mono">npm run build + ENV</span>
          </div>
          <span className="vf-arrow vf-arrow--accent">→</span>
          <div className="vf-node vf-node--ok">
            <span className="vf-node__kicker">Продакшен</span>
            <span className="vf-node__title">mystudio.ru</span>
          </div>
        </div>
        <div className="vf-flow-row">
          <div className="vf-node">
            <span className="vf-node__kicker">git push feat/*</span>
            <span className="vf-node__title">Ветка доработки</span>
          </div>
          <span className="vf-arrow">→</span>
          <div className="vf-node vf-node--accent">
            <span className="vf-node__kicker">Preview Deploy</span>
            <span className="vf-node__mono">feat-demo.vercel.app</span>
            <span className="vf-node__sub">Скидываешь клиенту в Telegram на утверждение</span>
          </div>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 9.3 DNS, HTTPS и Uptime-радар */
function DnsAndUptime() {
  return (
    <VisualFrame
      index="Рис. 9.3"
      caption="Привязка домена за 2 записи DNS и внешний пинг-робот, который предупредит о сбое раньше клиента"
    >
      <div className="vf-flow-row">
        <div className="vf-node">
          <span className="vf-node__kicker">DNS у регистратора</span>
          <span className="vf-node__mono">A: @ → IP</span>
          <span className="vf-node__mono">CNAME: www → host</span>
        </div>
        <span className="vf-arrow">→</span>
        <div className="vf-node vf-node--ok">
          <span className="vf-node__kicker">Хостинг</span>
          <span className="vf-node__title">Авто-HTTPS (SSL)</span>
          <span className="vf-node__sub">Let’s Encrypt обновляется сам</span>
        </div>
        <span className="vf-arrow vf-arrow--accent">←</span>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">UptimeRobot · 3 мин</span>
          <span className="vf-node__title">Алерт в Telegram</span>
          <span className="vf-node__sub">Если сайт или бот не ответил</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 10.1 Рефакторинг в features/ */
function FeaturesRefactorTree() {
  return (
    <VisualFrame
      index="Рис. 10.1"
      caption="Переход от плоской папки компонентов к модульной архитектуре по фичам при росте проекта"
    >
      <div className="vf-grid-2">
        <div className="vf-node vf-node--muted">
          <span className="vf-node__kicker">До · Плоская свалка</span>
          <span className="vf-node__mono">src/components/ (48 файлов вперемешку)</span>
          <span className="vf-node__sub">Агент тратит контекст на поиск связанных файлов.</span>
        </div>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">После · Feature-based</span>
          <span className="vf-node__mono">src/components/ui/ (Button, Modal)</span>
          <span className="vf-node__mono">src/features/auth · catalog · billing</span>
          <span className="vf-node__sub">Каждая фича изолирована — агент видит весь узел разом.</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 10.2 Три уровня админки для клиента */
function ClientCmsScale() {
  return (
    <VisualFrame
      index="Рис. 10.2"
      caption="Выбор способа обновления контента зависит от частоты правок у заказчика"
    >
      <div className="vf-grid-3">
        <div className="vf-node">
          <span className="vf-node__kicker">1–2 раза в квартал</span>
          <span className="vf-node__title">src/content/*.ts</span>
          <span className="vf-node__sub">0 ₽, максимальная скорость, правка за 2 минуты.</span>
        </div>
        <div className="vf-node">
          <span className="vf-node__kicker">Прайс в таблице</span>
          <span className="vf-node__title">Google Sheets API</span>
          <span className="vf-node__sub">Бухгалтер правит цифры — сайт тянет их сам.</span>
        </div>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">Еженедельные статьи</span>
          <span className="vf-node__title">Headless CMS / /admin</span>
          <span className="vf-node__sub">Чистая форма на Supabase — дизайн не сломать.</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 10.3 Гигиена коммерческой сдачи */
function CommercialHandover() {
  return (
    <VisualFrame
      index="Рис. 10.3"
      caption="Четыре обязательных элемента взрослой коммерческой сдачи проекта"
    >
      <div className="vf-grid-4">
        <div className="vf-node">
          <span className="vf-node__kicker">01 · Закон</span>
          <span className="vf-node__title">152-ФЗ и /privacy</span>
          <span className="vf-node__sub">Чекбокс согласия под формой.</span>
        </div>
        <div className="vf-node">
          <span className="vf-node__kicker">02 · UX</span>
          <span className="vf-node__title">Страница 404</span>
          <span className="vf-node__sub">Возврат на главную в стиле бренда.</span>
        </div>
        <div className="vf-node">
          <span className="vf-node__kicker">03 · Доступы</span>
          <span className="vf-node__title">Домен на клиента</span>
          <span className="vf-node__sub">Себе — гостевой доступ разработчика.</span>
        </div>
        <div className="vf-node">
          <span className="vf-node__kicker">04 · Паспорт</span>
          <span className="vf-node__title">README.md</span>
          <span className="vf-node__sub">Запуск, .env и карта папок.</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 10.4 Лестница 5 боевых проектов */
function FiveProjectsLadder() {
  const steps = [
    ['01', 'Лендинг', 'Секции · Токены · Форма TG'],
    ['02', 'SEO-сайт', '+ Astro / Next · [slug]'],
    ['03', 'PWA-утилита', '+ State · localStorage · SW'],
    ['04', 'TG Mini App', '+ Бот Python · initData'],
    ['05', 'Микро-SaaS', '+ Supabase RLS · Оплата/ИИ'],
  ]
  return (
    <VisualFrame
      index="Рис. 10.4"
      caption="Лестница 5 проектов: на каждой следующей ступени 80% базы уже знакомо и добавляется ровно 20% нового слоя"
    >
      <div className="vf-flow-row">
        {steps.map(([num, title, layer], idx) => (
          <div key={num} style={{ display: 'contents' }}>
            <div className={`vf-node ${idx === 4 ? 'vf-node--accent' : ''}`}>
              <span className="vf-node__kicker">Проект {num}</span>
              <span className="vf-node__title">{title}</span>
              <span className="vf-node__sub">{layer}</span>
            </div>
            {idx < steps.length - 1 && <span className="vf-arrow">→</span>}
          </div>
        ))}
      </div>
    </VisualFrame>
  )
}
