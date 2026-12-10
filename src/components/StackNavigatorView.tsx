import { useState } from 'react'
import {
  AlertTriangle,
  Code2,
  FolderTree,
  Globe,
  Layers,
  Sparkles,
} from 'lucide-react'
import {
  HOSTING_GUIDES,
  LANGUAGE_MAP,
  NICHE_BLUEPRINTS,
} from '../content/stackNavigator'
import { CopyButton } from './CopyButton'

export type NavigatorSubTab = 'niches' | 'languages' | 'hostings'

interface StackNavigatorViewProps {
  initialSubTab?: NavigatorSubTab
  initialNicheId?: string
}

export function StackNavigatorView({
  initialSubTab = 'niches',
  initialNicheId = NICHE_BLUEPRINTS[0].id,
}: StackNavigatorViewProps) {
  const [subTab, setSubTab] = useState<NavigatorSubTab>(initialSubTab)
  const [selectedNicheId, setSelectedNicheId] = useState<string>(initialNicheId)

  const activeNiche =
    NICHE_BLUEPRINTS.find((n) => n.id === selectedNicheId) ?? NICHE_BLUEPRINTS[0]

  return (
    <div className="wf-page">
      <header className="wf-page__header">
        <div className="wf-page__meta">
          <span className="wf-tag wf-tag--accent">Архитектура и выбор технологий</span>
          <span className="wf-tag">6 ниш проектов</span>
          <span className="wf-tag">Языки · Стеки · Хостинги</span>
        </div>
        <h1 className="wf-page__title">
          Как устроены топовые проекты, языки и хостинги
        </h1>
        <p className="wf-page__subtitle">
          Выбери нишу будущего проекта, чтобы увидеть, на чём строят лидеры рынка,
          какую структуру папок заложить с первого дня и куда лучше публиковать.
        </p>
      </header>

      {/* Переключатель трёх режимов навигатора */}
      <div className="hb-subtabs">
        <button
          type="button"
          className={`hb-subtab ${subTab === 'niches' ? 'hb-subtab--active' : ''}`}
          onClick={() => setSubTab('niches')}
        >
          <Layers size={15} />
          <span>Устройство 6 ниш и стеки</span>
        </button>
        <button
          type="button"
          className={`hb-subtab ${subTab === 'languages' ? 'hb-subtab--active' : ''}`}
          onClick={() => setSubTab('languages')}
        >
          <Code2 size={15} />
          <span>Языки: кто за что отвечает</span>
        </button>
        <button
          type="button"
          className={`hb-subtab ${subTab === 'hostings' ? 'hb-subtab--active' : ''}`}
          onClick={() => setSubTab('hostings')}
        >
          <Globe size={15} />
          <span>Хостинги и публикация</span>
        </button>
      </div>

      {/* 1. Разбор ниш и выбор стека */}
      {subTab === 'niches' && (
        <div className="hb-cards-stack">
          <div className="wf-chips">
            {NICHE_BLUEPRINTS.map((niche) => (
              <button
                key={niche.id}
                type="button"
                className={`wf-chip ${
                  niche.id === activeNiche.id ? 'wf-chip--active' : ''
                }`}
                onClick={() => setSelectedNicheId(niche.id)}
              >
                {niche.shortName}
              </button>
            ))}
          </div>

          <article className="wf-lesson-card">
            <div className="wf-page__meta">
              <span className="wf-tag wf-tag--accent">Чертёж ниши</span>
              <span className="wf-tag">Ориентиры: {activeNiche.marketExamples}</span>
            </div>

            <h2 className="wf-lesson-card__title">{activeNiche.name}</h2>
            <p className="hb-lesson-summary">{activeNiche.summary}</p>

            {/* Как устроены лидеры рынка */}
            <div>
              <span className="wf-label">Как устроены топовые проекты в этой нише под капотом:</span>
              <ul className="hb-bullet-list" style={{ marginTop: 8 }}>
                {activeNiche.howTopProjectsWork.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>

            {/* Рекомендуемый стек из 4 слоёв */}
            <div>
              <span className="wf-label">Рекомендуемый стек без лишнего усложнения:</span>
              <div className="hb-stack-4grid" style={{ marginTop: 8 }}>
                <div className="hb-stack-cell">
                  <span className="wf-label">Экран и сборка (Frontend)</span>
                  <strong>{activeNiche.recommendedStack.frontend}</strong>
                </div>
                <div className="hb-stack-cell">
                  <span className="wf-label">Дизайн и стили</span>
                  <strong>{activeNiche.recommendedStack.styling}</strong>
                </div>
                <div className="hb-stack-cell">
                  <span className="wf-label">Данные и серверная логика</span>
                  <strong>{activeNiche.recommendedStack.dataAndBackend}</strong>
                </div>
                <div className="hb-stack-cell">
                  <span className="wf-label">Куда публиковать</span>
                  <strong>{activeNiche.recommendedStack.hosting}</strong>
                </div>
              </div>
              <p className="wf-muted" style={{ fontSize: '13.5px', marginTop: 8 }}>
                <strong>Почему именно эта связка:</strong> {activeNiche.whyThisStack}
              </p>
            </div>

            {/* Эталонная структура папок */}
            <div>
              <span className="wf-label wf-label--icon">
                <FolderTree size={13} />
                Правильная структура папок и файлов на старте:
              </span>
              <div className="hb-folder-list" style={{ marginTop: 8 }}>
                {activeNiche.folderBlueprint.map((item, idx) => (
                  <div key={idx} className="hb-folder-row">
                    <span className="hb-folder-path">{item.path}</span>
                    <div>
                      <div style={{ color: 'var(--text-primary)' }}>{item.role}</div>
                      <div className="wf-muted" style={{ fontSize: '12px' }}>
                        {item.editableNote}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Частые грабли новичков */}
            <div className="wf-callout wf-callout--warning">
              <div className="wf-callout__head">
                <AlertTriangle size={15} />
                <strong>На чём чаще всего спотыкаются новички в этой нише</strong>
              </div>
              <ul className="hb-bullet-list">
                {activeNiche.commonMistakes.map((m, idx) => (
                  <li key={idx}>{m}</li>
                ))}
              </ul>
            </div>

            {/* Стартовый архитектурный промпт */}
            <div className="wf-prompt-box">
              <div className="wf-prompt-box__head">
                <span className="wf-label wf-label--icon">
                  <Sparkles size={13} />
                  Стартовый промпт для закладки правильной архитектуры с нуля
                </span>
                <CopyButton text={activeNiche.kickoffPrompt} compact />
              </div>
              <p className="wf-prompt-text">«{activeNiche.kickoffPrompt}»</p>
            </div>
          </article>
        </div>
      )}

      {/* 2. Карта языков программирования */}
      {subTab === 'languages' && (
        <div className="hb-cards-stack">
          {LANGUAGE_MAP.map((lang) => (
            <article key={lang.id} id={lang.id} className="hb-info-card">
              <div className="wf-lesson-card__top">
                <span className="wf-tag wf-tag--accent">{lang.zone}</span>
                <code className="wf-inline-code">{lang.fileExtensions}</code>
              </div>

              <h2 className="wf-lesson-card__title">{lang.name}</h2>
              <p style={{ fontWeight: 550 }}>{lang.oneLineRole}</p>

              <div className="hb-keypoints">
                <div className="hb-keypoint-card">
                  <strong>Где используется в проектах</strong>
                  <p>{lang.whereUsed}</p>
                </div>
                <div className="hb-keypoint-card">
                  <strong>Что нужно уметь лично тебе (а что пишет ИИ)</strong>
                  <p>{lang.howMuchToKnow}</p>
                </div>
              </div>

              <div className="hb-code-walkthrough">
                <div className="hb-code-walkthrough__head">
                  <span className="wf-label">{lang.miniExample.caption}</span>
                </div>
                <pre className="hb-code-block">{lang.miniExample.code}</pre>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* 3. Гид по хостингам */}
      {subTab === 'hostings' && (
        <div className="hb-cards-stack">
          {HOSTING_GUIDES.map((host) => (
            <article key={host.id} id={host.id} className="hb-info-card">
              <div className="wf-page__meta">
                <span className="wf-tag wf-tag--accent">Хостинг</span>
                <span className="wf-tag">{host.freeTier}</span>
              </div>

              <h2 className="wf-lesson-card__title">{host.name}</h2>
              <p className="hb-lesson-summary">{host.bestFor}</p>

              <div className="hb-stack-4grid">
                <div className="hb-stack-cell">
                  <span className="wf-label">Работа в России без VPN и оплата</span>
                  <strong>{host.worksInRussia}</strong>
                </div>
                <div className="hb-stack-cell">
                  <span className="wf-label">Автодеплой из GitHub</span>
                  <strong>{host.autoDeployFromGithub}</strong>
                </div>
              </div>

              <div>
                <span className="wf-label">Сильные стороны площадки:</span>
                <ul className="hb-bullet-list" style={{ marginTop: 6 }}>
                  {host.pros.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>

              <div className="wf-callout wf-callout--tip">
                <div className="wf-callout__head">
                  <AlertTriangle size={15} />
                  <strong>Важный нюанс</strong>
                </div>
                <p>{host.watchOut}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
