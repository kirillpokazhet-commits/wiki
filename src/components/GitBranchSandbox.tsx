import { useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  CloudUpload,
  GitBranch,
  GitCommitHorizontal,
  GitMerge,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { CopyButton } from './CopyButton'

interface CommitNode {
  id: string
  label: string
  status: 'ok' | 'broken'
}

interface SandboxState {
  hasBranch: boolean
  activeBranch: 'main' | 'experiment/redesign'
  mainCommits: CommitNode[]
  branchCommits: CommitNode[]
  isPushed: boolean
  lastActionTitle: string
  lastActionExplain: string
  lastPrompt: string
}

const INITIAL_STATE: SandboxState = {
  hasBranch: false,
  activeBranch: 'main',
  mainCommits: [
    { id: 'c1', label: 'Запуск сайта', status: 'ok' },
    { id: 'c2', label: 'Рабочая форма заявок', status: 'ok' },
  ],
  branchCommits: [],
  isPushed: true,
  lastActionTitle: 'Исходное состояние: живой сайт стабилен',
  lastActionExplain:
    'Ветка main совпадает с тем, что лежит на GitHub. Прежде чем менять дизайн, создай отдельную ветку для экспериментов.',
  lastPrompt:
    'Проверь статус Git и создай новую ветку experiment/redesign, чтобы не трогать основной сайт.',
}

export function GitBranchSandbox() {
  const [state, setState] = useState<SandboxState>(INITIAL_STATE)

  const branchLast = state.branchCommits[state.branchCommits.length - 1]
  const isBranchBroken = branchLast?.status === 'broken'
  const canMerge =
    state.hasBranch &&
    state.branchCommits.length > 0 &&
    !isBranchBroken &&
    state.activeBranch === 'experiment/redesign'

  const createBranch = () => {
    setState((prev) => ({
      ...prev,
      hasBranch: true,
      activeBranch: 'experiment/redesign',
      branchCommits: [{ id: 'b1', label: 'Старт копии от main', status: 'ok' }],
      lastActionTitle: 'Создана ветка experiment/redesign',
      lastActionExplain:
        'Ты перешёл в изолированную копию проекта. Ветка main заморожена в рабочем виде — её можно не бояться сломать.',
      lastPrompt: 'Создай новую ветку experiment/redesign и переключись на неё.',
    }))
  }

  const makeGoodCommit = () => {
    setState((prev) => ({
      ...prev,
      branchCommits: [
        ...prev.branchCommits,
        {
          id: `b-${prev.branchCommits.length + 1}`,
          label: 'Новый первый экран',
          status: 'ok',
        },
      ],
      isPushed: false,
      lastActionTitle: 'Сделан коммит в ветке experiment/redesign',
      lastActionExplain:
        'Точка сохранения зафиксирована. Если следующий эксперимент пойдёт не так, ты вернёшься ровно в этот момент.',
      lastPrompt:
        'Сделай коммит текущих изменений с сообщением «Обновил первый экран в ветке редизайна».',
    }))
  }

  const breakHeader = () => {
    setState((prev) => ({
      ...prev,
      branchCommits: [
        ...prev.branchCommits,
        {
          id: `b-err-${prev.branchCommits.length + 1}`,
          label: 'Правка сломала шапку',
          status: 'broken',
        },
      ],
      isPushed: false,
      lastActionTitle: 'В ветке сломалась шапка — но живой сайт цел',
      lastActionExplain:
        'Посмотри на верхнюю линию main: она зелёная и нетронутая. Посетители живого сайта ничего не заметили. Теперь сделай откат (rollback).',
      lastPrompt:
        'Последняя правка сломала шапку. Откати ветку experiment/redesign к предыдущему рабочему коммиту.',
    }))
  }

  const rollbackBranch = () => {
    setState((prev) => ({
      ...prev,
      branchCommits: prev.branchCommits.filter((c) => c.status !== 'broken'),
      lastActionTitle: 'Откат выполнен за 5 секунд',
      lastActionExplain:
        'Сломанная правка удалена. Ветка снова в чистом рабочем состоянии на последнем хорошем коммите.',
      lastPrompt:
        'Верни рабочие файлы к предыдущему стабильному коммиту и проверь, что шапка на месте.',
    }))
  }

  const mergeToMain = () => {
    setState((prev) => ({
      ...prev,
      activeBranch: 'main',
      hasBranch: false,
      mainCommits: [
        ...prev.mainCommits,
        {
          id: `m-${prev.mainCommits.length + 1}`,
          label: 'Редизайн (из ветки)',
          status: 'ok',
        },
      ],
      branchCommits: [],
      isPushed: false,
      lastActionTitle: 'Ветка слита в main (merge)',
      lastActionExplain:
        'Проверенный дизайн перенесён в основную ветку. Осталось отправить коммиты на GitHub (push), чтобы обновился сайт.',
      lastPrompt:
        'Слей проверенную ветку experiment/redesign в main и проверь сборку командой npm run build.',
    }))
  }

  const pushToGithub = () => {
    setState((prev) => ({
      ...prev,
      isPushed: true,
      lastActionTitle: 'Изменения отправлены на GitHub (push)',
      lastActionExplain:
        'Облачный репозиторий и локальная папка синхронизированы. Если подключён автодеплой, сайт обновится автоматически.',
      lastPrompt: 'Сделай push ветки main на GitHub и покажи ссылку на последний коммит.',
    }))
  }

  return (
    <div className="wf-widget">
      <div className="wf-widget__header">
        <div>
          <span className="wf-tag wf-tag--accent">Интерактивный тренажёр</span>
          <h4 className="wf-widget__title">Песочница Git: ветка, ошибка и откат</h4>
        </div>
        <button
          type="button"
          className="wf-link-btn"
          onClick={() => setState(INITIAL_STATE)}
        >
          <RotateCcw size={13} />
          <span>Начать заново</span>
        </button>
      </div>

      <div className="wf-sandbox-body">
        {/* Live status pills */}
        <div className="wf-sandbox-status-grid">
          <div className="wf-status-card wf-status-card--ok">
            <span className="wf-label">Живой сайт (main)</span>
            <strong>
              <CheckCircle2 size={14} /> Работает стабильно
            </strong>
          </div>
          <div
            className={`wf-status-card ${
              isBranchBroken ? 'wf-status-card--danger' : 'wf-status-card--neutral'
            }`}
          >
            <span className="wf-label">Текущая ветка</span>
            <strong>
              <GitBranch size={14} /> {state.activeBranch}
            </strong>
          </div>
          <div className="wf-status-card wf-status-card--neutral">
            <span className="wf-label">Облако GitHub</span>
            <strong>
              <CloudUpload size={14} />{' '}
              {state.isPushed ? 'Синхронизировано' : 'Ждёт push'}
            </strong>
          </div>
        </div>

        {/* Visual Branch Tracks */}
        <div className="wf-git-tracks">
          <div className="wf-git-track">
            <div className="wf-git-track__name">
              <code>main</code>
              <span className="wf-muted">основная</span>
            </div>
            <div className="wf-git-nodes">
              {state.mainCommits.map((c) => (
                <div key={c.id} className="wf-git-node wf-git-node--ok">
                  <GitCommitHorizontal size={14} />
                  <span>{c.label}</span>
                </div>
              ))}
            </div>
          </div>

          {state.hasBranch ? (
            <div className="wf-git-track wf-git-track--branch">
              <div className="wf-git-track__name">
                <code>experiment/redesign</code>
                <span className="wf-muted">копия</span>
              </div>
              <div className="wf-git-nodes">
                {state.branchCommits.map((c) => (
                  <div
                    key={c.id}
                    className={`wf-git-node ${
                      c.status === 'broken' ? 'wf-git-node--broken' : 'wf-git-node--branch'
                    }`}
                  >
                    {c.status === 'broken' ? (
                      <AlertTriangle size={14} />
                    ) : (
                      <GitCommitHorizontal size={14} />
                    )}
                    <span>{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Interactive Action Buttons */}
        <div className="wf-action-bar">
          <button
            type="button"
            className={`wf-btn wf-btn--sm ${!state.hasBranch ? 'wf-btn--active' : ''}`}
            disabled={state.hasBranch}
            onClick={createBranch}
          >
            <GitBranch size={14} />
            <span>1. Создать ветку</span>
          </button>

          <button
            type="button"
            className="wf-btn wf-btn--sm"
            disabled={!state.hasBranch || isBranchBroken}
            onClick={makeGoodCommit}
          >
            <GitCommitHorizontal size={14} />
            <span>2. Сделать коммит</span>
          </button>

          <button
            type="button"
            className="wf-btn wf-btn--sm"
            disabled={!state.hasBranch || isBranchBroken}
            onClick={breakHeader}
          >
            <AlertTriangle size={14} />
            <span>3. Сломать шапку</span>
          </button>

          <button
            type="button"
            className={`wf-btn wf-btn--sm ${isBranchBroken ? 'wf-btn--active' : ''}`}
            disabled={!isBranchBroken}
            onClick={rollbackBranch}
          >
            <RotateCcw size={14} />
            <span>4. Откатить (rollback)</span>
          </button>

          <button
            type="button"
            className="wf-btn wf-btn--sm"
            disabled={!canMerge}
            onClick={mergeToMain}
          >
            <GitMerge size={14} />
            <span>5. Слить в main</span>
          </button>

          <button
            type="button"
            className={`wf-btn wf-btn--sm ${!state.isPushed && !state.hasBranch ? 'wf-btn--active' : ''}`}
            disabled={state.isPushed}
            onClick={pushToGithub}
          >
            <CloudUpload size={14} />
            <span>6. Push на GitHub</span>
          </button>
        </div>

        {/* Explanation + Prompt */}
        <div className="wf-sandbox-log">
          <strong>{state.lastActionTitle}</strong>
          <p className="wf-muted">{state.lastActionExplain}</p>
          <div className="wf-prompt-box">
            <div className="wf-sheet__prompt-head">
              <span className="wf-label wf-label--icon">
                <Sparkles size={13} />
                <span>Как попросить это у Antigravity</span>
              </span>
              <CopyButton text={state.lastPrompt} label="Копировать" compact />
            </div>
            <p className="wf-prompt-text">«{state.lastPrompt}»</p>
          </div>
        </div>
      </div>
    </div>
  )
}
