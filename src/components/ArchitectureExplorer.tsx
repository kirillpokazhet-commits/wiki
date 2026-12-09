import { useState } from 'react'
import { ArrowRight, Database, FileEdit, Globe, Plug, Server } from 'lucide-react'

type ArchScenarioId = 'static' | 'lead-form' | 'cms-update' | 'auth'

interface ArchNode {
  id: string
  title: string
  subtitle: string
  role: 'designer' | 'bridge' | 'server'
  active: boolean
  detail: string
}

interface ArchScenario {
  id: ArchScenarioId
  label: string
  summary: string
  whenToChoose: string
  nodes: ArchNode[]
}

const SCENARIOS: ArchScenario[] = [
  {
    id: 'static',
    label: 'Лендинг или книга (как эта)',
    summary:
      'Весь сайт состоит только из фронтенда. Данных пользователей на сервере нет — прогресс и закладки хранятся прямо в браузере (localStorage).',
    whenToChoose: 'Портфолио, лендинг, документация, личный справочник. Хостится бесплатно и открывается мгновенно.',
    nodes: [
      {
        id: 'fe',
        title: 'Фронтенд (браузер)',
        subtitle: 'React + CSS + тексты',
        role: 'designer',
        active: true,
        detail: 'Рисует экраны, хранит тексты в src/content/ и закладки в памяти телефона/ПК.',
      },
      {
        id: 'api',
        title: 'API',
        subtitle: 'Не требуется',
        role: 'bridge',
        active: false,
        detail: 'Запросы на сервер не нужны — всё уже загружено в браузер.',
      },
      {
        id: 'be',
        title: 'Бэкенд',
        subtitle: 'Не требуется',
        role: 'server',
        active: false,
        detail: 'Отдельный сервер не нужен: сайт раздаётся статикой с GitHub Pages или Vercel.',
      },
      {
        id: 'db',
        title: 'База / CMS',
        subtitle: 'Не требуется',
        role: 'server',
        active: false,
        detail: 'Тексты правишь прямо в проекте.',
      },
    ],
  },
  {
    id: 'lead-form',
    label: 'Заявка улетает в Telegram / CRM',
    summary:
      'Посетитель заполняет форму во фронтенде → данные идут через API на бэкенд → сервер берёт секретный ключ из .env и пересылает заявку в Telegram.',
    whenToChoose: 'Коммерческий лендинг или сайт услуг, где важны заявки и защита токена.',
    nodes: [
      {
        id: 'fe',
        title: 'Фронтенд (браузер)',
        subtitle: 'Форма и кнопка отправки',
        role: 'designer',
        active: true,
        detail: 'Проверяет, что телефон заполнен, показывает спиннер и сообщение «Заявка отправлена».',
      },
      {
        id: 'api',
        title: 'API-запрос',
        subtitle: 'POST /api/lead',
        role: 'bridge',
        active: true,
        detail: 'Передаёт имя и телефон на сервер в формате JSON.',
      },
      {
        id: 'be',
        title: 'Бэкенд (функция)',
        subtitle: 'Секретный ключ из .env',
        role: 'server',
        active: true,
        detail: 'Безопасно подставляет токен Telegram-бота (его не видно в браузере) и шлёт сообщение.',
      },
      {
        id: 'db',
        title: 'Telegram / CRM',
        subtitle: 'Внешний сервис',
        role: 'server',
        active: true,
        detail: 'Клиент мгновенно получает заявку в мессенджер.',
      },
    ],
  },
  {
    id: 'cms-update',
    label: 'Клиент сам меняет статьи в CMS',
    summary:
      'Маркетолог меняет текст или цену в удобной админке (CMS). Сайт забирает свежий контент по API и раскладывает его по твоим компонентам и дизайн-токенам.',
    whenToChoose: 'Блоги, портфолио с частыми кейсами, каталоги и корпоративные сайты.',
    nodes: [
      {
        id: 'fe',
        title: 'Фронтенд (браузер)',
        subtitle: 'Твой дизайн и компоненты',
        role: 'designer',
        active: true,
        detail: 'Показывает статьи строго по твоей сетке и типографике — клиент не может сломать макет.',
      },
      {
        id: 'api',
        title: 'API CMS',
        subtitle: 'GET /articles',
        role: 'bridge',
        active: true,
        detail: 'Отдаёт заголовки, тексты и ссылки на картинки.',
      },
      {
        id: 'be',
        title: 'Сервер CMS',
        subtitle: 'Sanity / Strapi / Notion',
        role: 'server',
        active: true,
        detail: 'Обрабатывает картинки и хранит черновики и опубликованные версии.',
      },
      {
        id: 'db',
        title: 'Админка CMS',
        subtitle: 'Редактор для клиента',
        role: 'server',
        active: true,
        detail: 'Клиент правит цены и статьи без кода и без твоего участия.',
      },
    ],
  },
  {
    id: 'auth',
    label: 'Личный кабинет и синхронизация',
    summary:
      'Пользователь входит по email, открывает сайт на ПК и iPhone — его данные хранятся в базе данных (например, Supabase), а не только в одном браузере.',
    whenToChoose: 'SaaS-сервисы, личные кабинеты, подписки, синхронизация прогресса между устройствами.',
    nodes: [
      {
        id: 'fe',
        title: 'Фронтенд (браузер)',
        subtitle: 'Экран входа и кабинет',
        role: 'designer',
        active: true,
        detail: 'Показывает личные данные и состояния загрузки/ошибок.',
      },
      {
        id: 'api',
        title: 'API + токен входа',
        subtitle: 'Защищённый обмен',
        role: 'bridge',
        active: true,
        detail: 'Подтверждает, что запрашивает именно владелец аккаунта.',
      },
      {
        id: 'be',
        title: 'Бэкенд / Supabase',
        subtitle: 'Правила доступа (Auth)',
        role: 'server',
        active: true,
        detail: 'Проверяет пароль и отдаёт пользователю только его записи.',
      },
      {
        id: 'db',
        title: 'База данных',
        subtitle: 'Таблицы пользователей',
        role: 'server',
        active: true,
        detail: 'Хранит аккаунты, заказы и закладки, доступные с любого устройства.',
      },
    ],
  },
]

function NodeIcon({ id }: { id: string }) {
  if (id === 'fe') return <Globe size={15} />
  if (id === 'api') return <Plug size={15} />
  if (id === 'be') return <Server size={15} />
  return id === 'db' ? <Database size={15} /> : <FileEdit size={15} />
}

export function ArchitectureExplorer() {
  const [scenarioId, setScenarioId] = useState<ArchScenarioId>('lead-form')
  const [selectedNodeId, setSelectedNodeId] = useState<string>('fe')

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0]
  const selectedNode =
    scenario.nodes.find((n) => n.id === selectedNodeId) ?? scenario.nodes[0]

  return (
    <div className="wf-widget">
      <div className="wf-widget__header">
        <div>
          <span className="wf-tag wf-tag--accent">Интерактивная схема</span>
          <h4 className="wf-widget__title">
            Как общаются Фронтенд, API, Бэкенд и База данных
          </h4>
        </div>
        <span className="wf-muted wf-widget__hint">Выбери сценарий и кликни узел</span>
      </div>

      <div className="wf-sandbox-body">
        <div className="wf-chips">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`wf-chip ${scenarioId === s.id ? 'wf-chip--active' : ''}`}
              onClick={() => {
                setScenarioId(s.id)
                setSelectedNodeId('fe')
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="wf-arch-grid">
          {scenario.nodes.map((node, index) => (
            <div key={node.id} className="wf-arch-step">
              <button
                type="button"
                className={`wf-arch-node ${
                  node.active ? 'wf-arch-node--active' : 'wf-arch-node--inactive'
                } ${selectedNode.id === node.id ? 'wf-arch-node--selected' : ''}`}
                onClick={() => setSelectedNodeId(node.id)}
              >
                <span className="wf-arch-node__head">
                  <NodeIcon id={node.id} />
                  <strong>{node.title}</strong>
                </span>
                <span className="wf-arch-node__sub">{node.subtitle}</span>
                <span className="wf-arch-node__role">
                  {node.role === 'designer'
                    ? 'Зона дизайнера'
                    : node.role === 'bridge'
                    ? 'Мост обмена'
                    : 'Серверная часть'}
                </span>
              </button>
              {index < scenario.nodes.length - 1 ? (
                <ArrowRight size={15} className="wf-arch-arrow wf-desktop-only" />
              ) : null}
            </div>
          ))}
        </div>

        <div className="wf-sandbox-log">
          <div className="wf-label">Что происходит в выбранном узле: {selectedNode.title}</div>
          <strong>{selectedNode.detail}</strong>
          <p className="wf-muted">{scenario.summary}</p>
          <div className="wf-arch-when">
            <span className="wf-label">Когда выбирать эту схему:</span>{' '}
            <span>{scenario.whenToChoose}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
