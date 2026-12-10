import { useState } from 'react'
import { VisualFrame } from './VisualFrame'

export function Phase3Visual({ lessonId }: { lessonId: string }) {
  switch (lessonId) {
    case 's4-l1':
      return <ContextWindowLab />
    case 's4-l2':
      return <TwoStrokePrd />
    case 's4-l3':
      return <RulesAssembly />
    case 's4-l4':
      return <SkillsAndMcp />
    case 's4-l5':
      return <DebugProtocol />
    case 's5-l1':
      return <GitCommitAndIgnore />
    case 's5-l2':
      return <GitBranchLab />
    case 's5-l3':
      return <ViteKeyLeakDiagram />
    case 's5-l4':
      return <EmergencyDecisionTree />
    default:
      return null
  }
}

/* 4.1 Симулятор контекстного окна */
function ContextWindowLab() {
  const [step, setStep] = useState<'msg1' | 'msg15' | 'msg35' | 'clean'>('msg1')

  const data = {
    msg1: { pct: 12, cost: '1× квоты', status: 'Чистый контекст · высокая точность', tone: 'ok' },
    msg15: { pct: 56, cost: '5× квоты', status: 'Накапливаются старые правки', tone: 'normal' },
    msg35: { pct: 94, cost: '12× квоты', status: 'Отравление контекста · агент путается', tone: 'danger' },
    clean: { pct: 10, cost: '1× квоты', status: 'После git commit + Новый чат / /compact', tone: 'ok' },
  }[step]

  return (
    <VisualFrame
      index="Рис. 4.1"
      caption="Как заполняется контекстное окно и почему новый чат после коммита экономит квоту в 5–10 раз"
    >
      <div className="vf-canvas">
        <div className="vf-seg" style={{ flexWrap: 'wrap' }}>
          <button type="button" className={`vf-seg__btn ${step === 'msg1' ? 'vf-seg__btn--active' : ''}`} onClick={() => setStep('msg1')}>
            Сообщение 1
          </button>
          <button type="button" className={`vf-seg__btn ${step === 'msg15' ? 'vf-seg__btn--active' : ''}`} onClick={() => setStep('msg15')}>
            Сообщение 15
          </button>
          <button type="button" className={`vf-seg__btn ${step === 'msg35' ? 'vf-seg__btn--active' : ''}`} onClick={() => setStep('msg35')}>
            Сообщение 35
          </button>
          <button type="button" className={`vf-seg__btn ${step === 'clean' ? 'vf-seg__btn--active' : ''}`} onClick={() => setStep('clean')}>
            git commit → Новый чат
          </button>
        </div>

        <div className={`vf-node ${data.tone === 'danger' ? 'vf-node--danger' : data.tone === 'ok' ? 'vf-node--ok' : ''}`}>
          <div className="vf-toolbar">
            <span className="vf-node__title">{data.status}</span>
            <span className={`vf-badge ${data.tone === 'danger' ? 'vf-badge--danger' : data.tone === 'ok' ? 'vf-badge--ok' : ''}`}>
              Расход: {data.cost}
            </span>
          </div>
          <div className="vf-meter" style={{ marginTop: 6 }}>
            <div
              className="vf-meter__fill"
              style={{
                width: `${data.pct}%`,
                background:
                  data.tone === 'danger'
                    ? 'var(--danger-text)'
                    : data.tone === 'ok'
                      ? 'var(--ok-text)'
                      : 'var(--ink-solid)',
              }}
            />
          </div>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 4.2 Двухтактный цикл Мини-PRD */
function TwoStrokePrd() {
  return (
    <VisualFrame
      index="Рис. 4.2"
      caption="Двухтактный старт: правка пункта в плане стоит 5 секунд, переделка 15 файлов — часы"
    >
      <div className="vf-flow-row">
        <div className="vf-node">
          <span className="vf-node__kicker">Такт 1 · План</span>
          <span className="vf-node__title">«Код пока не пиши»</span>
          <span className="vf-node__sub">Дерево файлов, модель данных, палитра и 4 этапа.</span>
        </div>
        <span className="vf-arrow vf-arrow--accent">→</span>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">Ревью (5 сек)</span>
          <span className="vf-node__title">Убираем лишнее</span>
          <span className="vf-node__sub">Ты утверждаешь архитектуру до первой строки кода.</span>
        </div>
        <span className="vf-arrow vf-arrow--accent">→</span>
        <div className="vf-node vf-node--ok">
          <span className="vf-node__kicker">Такт 2 · Сборка</span>
          <span className="vf-node__title">Реализация + build</span>
          <span className="vf-node__sub">Точная сборка по шагам + проверка npm run build.</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 4.3 Сборка системного контекста с .agents/rules/ */
function RulesAssembly() {
  return (
    <VisualFrame
      index="Рис. 4.3"
      caption="Что автоматически попадает в память агента при каждом новом чате в рабочей папке"
    >
      <div className="vf-flow-row">
        <div className="vf-node">
          <span className="vf-node__kicker">Слой 1</span>
          <span className="vf-node__title">Ядро IDE</span>
          <span className="vf-node__mono">Базовые инструменты</span>
        </div>
        <span className="vf-arrow">+</span>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">Слой 2 · Автозагрузка</span>
          <span className="vf-node__title">.agents/rules/*.md</span>
          <span className="vf-node__mono">Твой стиль, стек, запреты</span>
        </div>
        <span className="vf-arrow">+</span>
        <div className="vf-node">
          <span className="vf-node__kicker">Слой 3</span>
          <span className="vf-node__title">Короткий запрос</span>
          <span className="vf-node__mono">Конкретная задача сейчас</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 4.4 Skills vs MCP */
function SkillsAndMcp() {
  return (
    <VisualFrame
      index="Рис. 4.4"
      caption="Разница между Skills (подключаемая экспертиза без расхода токенов в покое) и MCP (живые руки во внешних сервисах)"
    >
      <div className="vf-grid-2">
        <div className="vf-node">
          <span className="vf-node__kicker">Skills · Ленивая загрузка</span>
          <span className="vf-node__title">SKILL.md открывается только по задаче</span>
          <span className="vf-node__sub">
            В покое агент видит лишь название и 2 строки описания (~0 токенов).
            При профильной задаче подгружает методичку и чек-лист.
          </span>
        </div>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">MCP и плагины · Живые руки</span>
          <span className="vf-node__title">Прямой доступ к внешним сервисам</span>
          <span className="vf-node__sub">
            Читает макет из Figma, тянет свежие доки Context7, создаёт таблицы
            в Supabase и проверяет сайт в Chrome DevTools.
          </span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 4.5 Разрыв петли смерти отладки */
function DebugProtocol() {
  return (
    <VisualFrame
      index="Рис. 4.5"
      caption="Выход из зацикливания: запрещаем угадывать и требуем диагноз по улике из F12"
    >
      <div className="vf-grid-2">
        <div className="vf-node vf-node--danger">
          <span className="vf-node__kicker">Петля поломок</span>
          <span className="vf-node__title">«Не работает, почини!»</span>
          <span className="vf-node__sub">
            Агент наугад правит 3 файла → чинит кнопку, ломает меню → цикл
            повторяется.
          </span>
        </div>
        <div className="vf-node vf-node--ok">
          <span className="vf-node__kicker">Хирургический протокол</span>
          <span className="vf-node__title">Улика F12 → Диагноз → 1 правка</span>
          <span className="vf-node__sub">
            Копируешь красную ошибку из Console/Network → «Код не меняй, назови
            причину» → точечный фикс.
          </span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 5.1 Git таймлайн и фильтр .gitignore */
function GitCommitAndIgnore() {
  return (
    <VisualFrame
      index="Рис. 5.1"
      caption="Линейка сохранений Git и фильтр .gitignore, не пускающий секреты и тяжёлые папки в облако"
    >
      <div className="vf-canvas">
        <div className="vf-flow-row">
          <div className="vf-node">
            <span className="vf-node__kicker">commit 1</span>
            <span className="vf-node__title">Настроил tokens.css</span>
          </div>
          <span className="vf-arrow">→</span>
          <div className="vf-node">
            <span className="vf-node__kicker">commit 2</span>
            <span className="vf-node__title">Сверстал тарифы</span>
          </div>
          <span className="vf-arrow vf-arrow--accent">→</span>
          <div className="vf-node vf-node--accent">
            <span className="vf-node__kicker">git push</span>
            <span className="vf-node__title">Облако GitHub</span>
          </div>
        </div>
        <div className="vf-node vf-node--danger">
          <span className="vf-node__kicker">Фильтр .gitignore (остаётся строго на твоём ПК)</span>
          <span className="vf-node__mono">node_modules/  ·  dist/  ·  .env  ·  .env.local</span>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 5.2 Интерактивный мини-тренажёр веток Git */
function GitBranchLab() {
  const [branchCreated, setBranchCreated] = useState(false)
  const [broken, setBroken] = useState(false)
  const [merged, setMerged] = useState(false)

  return (
    <VisualFrame
      index="Рис. 5.2"
      caption="Интерактивная модель ветвления: пока ты экспериментируешь в feat/redesign, живой сайт в main в полной безопасности"
    >
      <div className="vf-canvas">
        <div className="vf-toolbar">
          <div className="wf-chips">
            <button
              type="button"
              className={`wf-chip ${branchCreated ? 'wf-chip--active' : ''}`}
              onClick={() => {
                setBranchCreated(true)
                setMerged(false)
              }}
            >
              1. git checkout -b feat/redesign
            </button>
            <button
              type="button"
              className={`wf-chip ${broken ? 'wf-chip--active' : ''}`}
              disabled={!branchCreated}
              onClick={() => setBroken((b) => !b)}
            >
              2. {broken ? 'Починить в ветке' : 'Сломать в ветке'}
            </button>
            <button
              type="button"
              className={`wf-chip ${merged ? 'wf-chip--active' : ''}`}
              disabled={!branchCreated || broken}
              onClick={() => setMerged(true)}
            >
              3. git merge в main
            </button>
          </div>
        </div>

        <div className="vf-grid-2">
          <div className="vf-node vf-node--ok">
            <span className="vf-node__kicker">Ветка main (Боевой сайт)</span>
            <span className="vf-node__title">
              {merged ? 'Обновлён проверенным редизайном' : 'Стабильно принимает заявки клиентов'}
            </span>
            <span className="vf-badge vf-badge--ok" style={{ marginTop: 4 }}>
              Статус: 200 OK · Не затронут экспериментами
            </span>
          </div>

          <div
            className={`vf-node ${
              !branchCreated
                ? 'vf-node--muted'
                : broken
                  ? 'vf-node--danger'
                  : 'vf-node--accent'
            }`}
          >
            <span className="vf-node__kicker">Ветка feat/redesign</span>
            <span className="vf-node__title">
              {!branchCreated
                ? 'Ещё не создана'
                : broken
                  ? 'Временная поломка — клиенты её не видят!'
                  : merged
                    ? 'Успешно слита в main'
                    : 'Безопасная песочница экспериментов'}
            </span>
          </div>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 5.3 Ловушка VITE_* vs Серверный прокси */
function ViteKeyLeakDiagram() {
  return (
    <VisualFrame
      index="Рис. 5.3"
      caption="Почему префикс VITE_ делает ключ публичным для всего интернета, и как прятать секреты правильно"
    >
      <div className="vf-canvas">
        <div className="vf-flow-row">
          <div className="vf-node vf-node--danger">
            <span className="vf-node__kicker">Опасно · Утечка</span>
            <span className="vf-node__mono">VITE_OPENAI_KEY=sk-...</span>
          </div>
          <span className="vf-arrow vf-arrow--danger">→</span>
          <div className="vf-node vf-node--danger">
            <span className="vf-node__kicker">Сборка Vite</span>
            <span className="vf-node__title">Вклеен в dist/index.js</span>
          </div>
          <span className="vf-arrow vf-arrow--danger">→</span>
          <div className="vf-node vf-node--danger">
            <span className="vf-node__kicker">Браузер / Боты</span>
            <span className="vf-node__title">Кража ключа за 15 сек</span>
          </div>
        </div>

        <div className="vf-flow-row">
          <div className="vf-node">
            <span className="vf-node__kicker">Безопасно</span>
            <span className="vf-node__title">Браузер (без ключей)</span>
          </div>
          <span className="vf-arrow vf-arrow--accent">→</span>
          <div className="vf-node vf-node--ok">
            <span className="vf-node__kicker">Твой сервер /api/lead</span>
            <span className="vf-node__mono">BOT_TOKEN (скрыт в ENV)</span>
          </div>
          <span className="vf-arrow vf-arrow--accent">→</span>
          <div className="vf-node vf-node--ok">
            <span className="vf-node__kicker">Внешний API</span>
            <span className="vf-node__title">Telegram / OpenAI</span>
          </div>
        </div>
      </div>
    </VisualFrame>
  )
}

/* 5.4 Дерево решений Аварийки */
function EmergencyDecisionTree() {
  return (
    <VisualFrame
      index="Рис. 5.4"
      caption="Карта мгновенного спасения проекта: 4 типа поломок → 4 точные команды"
    >
      <div className="vf-grid-2">
        <div className="vf-node">
          <span className="vf-node__kicker">1. Сломал ДО коммита</span>
          <span className="vf-node__mono">git checkout -- .</span>
          <span className="vf-node__sub">Мгновенно откатывает все несохранённые правки.</span>
        </div>
        <div className="vf-node">
          <span className="vf-node__kicker">2. Белый экран в браузере</span>
          <span className="vf-node__mono">F12 → Console (1-я красная строка)</span>
          <span className="vf-node__sub">Показывает точный файл и номер строки сбоя.</span>
        </div>
        <div className="vf-node">
          <span className="vf-node__kicker">3. Ошибка в недавнем коммите</span>
          <span className="vf-node__mono">git revert HEAD</span>
          <span className="vf-node__sub">Чисто отменяет последний коммит без потери истории.</span>
        </div>
        <div className="vf-node vf-node--accent">
          <span className="vf-node__kicker">4. Баг попал на живой домен</span>
          <span className="vf-node__mono">Hosting → Instant Rollback</span>
          <span className="vf-node__sub">Возвращает прошлую рабочую сборку за 10 секунд.</span>
        </div>
      </div>
    </VisualFrame>
  )
}
