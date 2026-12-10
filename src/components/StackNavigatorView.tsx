import { useState } from 'react'
import { Code2, Globe, Layers } from 'lucide-react'
import {
  HOSTING_GUIDES,
  LANGUAGE_MAP,
  NICHE_BLUEPRINTS,
} from '../content/stackNavigator'
import { CodeBlock } from './CodeBlock'
import { CopyButton } from './CopyButton'
import { VisualFrame } from './visuals/VisualFrame'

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
        <div className="wf-eyebrow">
          <span>Архитектура и технологии</span>
          <span className="wf-eyebrow__sep">/</span>
          <span>6 ниш · Языки · Хостинги</span>
        </div>
        <h1 className="wf-page__title">
          Устройство топовых проектов,{' '}
          <span
            className="ed-inline-sticker"
            style={{ background: 'var(--pastel-1)' }}
          >
            <span>◈</span>
            <span>6 ниш</span>
          </span>{' '}
          языки и хостинги
        </h1>
        <p className="wf-page__subtitle">
          Выбери нишу будущего проекта, чтобы увидеть рабочую связку технологий,
          эталонную структуру папок и куда лучше публиковать.
        </p>
      </header>

      <div className="hb-subtabs">
        <button
          type="button"
          className={`hb-subtab ${subTab === 'niches' ? 'hb-subtab--active' : ''}`}
          onClick={() => setSubTab('niches')}
        >
          <Layers size={14} />
          <span>6 ниш и стеки</span>
        </button>
        <button
          type="button"
          className={`hb-subtab ${subTab === 'languages' ? 'hb-subtab--active' : ''}`}
          onClick={() => setSubTab('languages')}
        >
          <Code2 size={14} />
          <span>Карта языков</span>
        </button>
        <button
          type="button"
          className={`hb-subtab ${subTab === 'hostings' ? 'hb-subtab--active' : ''}`}
          onClick={() => setSubTab('hostings')}
        >
          <Globe size={14} />
          <span>Хостинги</span>
        </button>
      </div>

      {/* 1. Ниши и стеки */}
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

          <article className="hb-section-card" style={{ paddingTop: 0 }}>
            <div className="wf-eyebrow">
              <span>Чертёж ниши</span>
              <span className="wf-eyebrow__sep">·</span>
              <span>Ориентиры: {activeNiche.marketExamples}</span>
            </div>

            <h2 className="hb-lesson__title">{activeNiche.name}</h2>
            <p className="hb-lesson__summary">{activeNiche.summary}</p>

            {/* 4-слойная Bento-схема стека ниши */}
            <VisualFrame
              index="Стек ниши"
              caption={activeNiche.whyThisStack}
            >
              <div className="vf-flow-row">
                <div className="vf-node">
                  <span className="vf-node__kicker">01 · Экран</span>
                  <span className="vf-node__title">
                    {activeNiche.recommendedStack.frontend}
                  </span>
                </div>
                <span className="vf-arrow">→</span>
                <div className="vf-node">
                  <span className="vf-node__kicker">02 · Стили</span>
                  <span className="vf-node__title">
                    {activeNiche.recommendedStack.styling}
                  </span>
                </div>
                <span className="vf-arrow">→</span>
                <div className="vf-node vf-node--accent">
                  <span className="vf-node__kicker">03 · Данные / API</span>
                  <span className="vf-node__title">
                    {activeNiche.recommendedStack.dataAndBackend}
                  </span>
                </div>
                <span className="vf-arrow">→</span>
                <div className="vf-node">
                  <span className="vf-node__kicker">04 · Хостинг</span>
                  <span className="vf-node__title">
                    {activeNiche.recommendedStack.hosting}
                  </span>
                </div>
              </div>
            </VisualFrame>

            <div>
              <span className="wf-label">Как устроены лидеры рынка</span>
              <ul className="hb-bullet-list" style={{ marginTop: 10 }}>
                {activeNiche.howTopProjectsWork.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>

            <div>
              <span className="wf-label">Эталонное дерево папок на старте</span>
              <div className="hb-folder-tree" style={{ marginTop: 10 }}>
                {activeNiche.folderBlueprint.map((item, idx) => (
                  <div key={idx} className="hb-folder-row">
                    <span className="hb-folder-path">
                      {idx === activeNiche.folderBlueprint.length - 1 ? '└─ ' : '├─ '}
                      {item.path}
                    </span>
                    <div>
                      <div style={{ color: 'var(--text-primary)' }}>{item.role}</div>
                      <div className="wf-muted" style={{ fontSize: 12 }}>
                        {item.editableNote}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hb-note hb-note--warning">
              <strong className="hb-note__title">Частые ошибки в этой нише</strong>
              <ul className="hb-bullet-list" style={{ marginTop: 4 }}>
                {activeNiche.commonMistakes.map((m, idx) => (
                  <li key={idx}>{m}</li>
                ))}
              </ul>
            </div>

            <div className="wf-prompt-box">
              <div className="wf-prompt-box__head">
                <span className="wf-label">
                  Стартовый промпт закладки архитектуры
                </span>
                <CopyButton text={activeNiche.kickoffPrompt} compact />
              </div>
              <p className="wf-prompt-text">«{activeNiche.kickoffPrompt}»</p>
            </div>
          </article>
        </div>
      )}

      {/* 2. Карта языков */}
      {subTab === 'languages' && (
        <div className="hb-lesson-stream">
          {LANGUAGE_MAP.map((lang) => (
            <article key={lang.id} id={lang.id} className="hb-section-card">
              <div className="wf-eyebrow">
                <span>{lang.zone}</span>
                <span className="wf-eyebrow__sep">·</span>
                <span>{lang.fileExtensions}</span>
              </div>

              <h2 className="hb-lesson__title">{lang.name}</h2>
              <p className="hb-lesson__summary">{lang.oneLineRole}</p>

              <div className="hb-goal-strip" style={{ marginTop: 0 }}>
                <div className="hb-goal-col">
                  <span className="wf-label">Где используется</span>
                  <p>{lang.whereUsed}</p>
                </div>
                <div className="hb-goal-col">
                  <span className="wf-label">Что знать тебе (а что пишет ИИ)</span>
                  <p>{lang.howMuchToKnow}</p>
                </div>
              </div>

              <CodeBlock
                filePath={lang.miniExample.caption}
                code={lang.miniExample.code}
                showLineNumbers={false}
              />
            </article>
          ))}
        </div>
      )}

      {/* 3. Гид по хостингам */}
      {subTab === 'hostings' && (
        <div className="hb-lesson-stream">
          {HOSTING_GUIDES.map((host) => (
            <article key={host.id} id={host.id} className="hb-section-card">
              <div className="wf-eyebrow">
                <span>Хостинг</span>
                <span className="wf-eyebrow__sep">·</span>
                <span>{host.freeTier}</span>
              </div>

              <h2 className="hb-lesson__title">{host.name}</h2>
              <p className="hb-lesson__summary">{host.bestFor}</p>

              <div className="hb-goal-strip" style={{ marginTop: 0 }}>
                <div className="hb-goal-col">
                  <span className="wf-label">Работа в РФ без VPN и оплата</span>
                  <p>{host.worksInRussia}</p>
                </div>
                <div className="hb-goal-col">
                  <span className="wf-label">Автодеплой из GitHub</span>
                  <p>{host.autoDeployFromGithub}</p>
                </div>
              </div>

              <ul className="hb-bullet-list">
                {host.pros.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>

              <div className="hb-note">
                <strong className="hb-note__title">Важный нюанс</strong>
                <p>{host.watchOut}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
