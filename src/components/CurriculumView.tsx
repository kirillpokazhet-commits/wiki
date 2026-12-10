import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  ExternalLink,
  FileText,
  GitMerge,
  Hammer,
  Link2,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { CURRICULUM_STAGES } from '../content/curriculum'
import { CurriculumStage, LessonCrossLink } from '../content/types'
import { CopyButton } from './CopyButton'
import { FormattedText } from './FormattedText'

interface CurriculumViewProps {
  stage: CurriculumStage
  completedLessons: string[]
  onToggleLesson: (lessonId: string) => void
  isBookmarked: (key: string) => boolean
  onToggleBookmark: (key: string) => void
  stageNote: string
  onChangeStageNote: (text: string) => void
  onSelectStage: (stageId: string, lessonId?: string) => void
  onFollowCrossLink: (link: LessonCrossLink) => void
}

export function CurriculumView({
  stage,
  completedLessons,
  onToggleLesson,
  isBookmarked,
  onToggleBookmark,
  stageNote,
  onChangeStageNote,
  onSelectStage,
  onFollowCrossLink,
}: CurriculumViewProps) {
  const doneInStage = stage.lessons.filter((l) => completedLessons.includes(l.id)).length
  const currentIdx = CURRICULUM_STAGES.findIndex((s) => s.id === stage.id)
  const prevStage = currentIdx > 0 ? CURRICULUM_STAGES[currentIdx - 1] : null
  const nextStage =
    currentIdx < CURRICULUM_STAGES.length - 1 ? CURRICULUM_STAGES[currentIdx + 1] : null

  return (
    <div className="wf-page">
      {/* Мобильная лента переключения всех 10 модулей */}
      <div className="wf-mobile-modules wf-mobile-only">
        {CURRICULUM_STAGES.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`wf-chip ${s.id === stage.id ? 'wf-chip--active' : ''}`}
            onClick={() => onSelectStage(s.id)}
          >
            {s.number}. {s.shortTitle}
          </button>
        ))}
      </div>

      {/* Шапка модуля */}
      <header className="wf-page__header">
        <div className="wf-page__meta">
          <span className="wf-tag wf-tag--accent">{stage.phaseTitle}</span>
          <span className="wf-tag">
            Модуль {stage.number} из {CURRICULUM_STAGES.length}
          </span>
          <span className="wf-tag wf-tag--muted">
            Пройдено {doneInStage} из {stage.lessons.length} уроков
          </span>
        </div>

        <h1 className="wf-page__title">{stage.title}</h1>

        {/* Почему этот модуль стоит именно на этом месте маршрута */}
        <div className="hb-why-order">
          <GitMerge size={16} />
          <div>
            <strong>Место модуля в единой системе:</strong> {stage.whyThisOrder}
          </div>
        </div>

        <div className="hb-goal-grid">
          <div className="hb-goal-box">
            <span className="wf-label wf-label--icon">
              <Compass size={13} />
              Цель этого модуля
            </span>
            <p>{stage.goal}</p>
          </div>
          <div className="hb-goal-box hb-goal-box--outcome">
            <span className="wf-label wf-label--icon">
              <CheckCircle2 size={13} />
              Навык на выходе
            </span>
            <p>{stage.projectOutcome}</p>
          </div>
        </div>
      </header>

      {/* Взаимосвязанные уроки модуля */}
      <div className="wf-lesson-stack">
        {stage.lessons.map((lesson) => {
          const isDone = completedLessons.includes(lesson.id)
          const saved = isBookmarked(`lesson:${lesson.id}`)

          return (
            <article key={lesson.id} id={lesson.id} className="wf-lesson-card">
              <div className="wf-lesson-card__top">
                <span className="wf-reading-time">
                  <Clock size={13} />
                  {lesson.readingMinutes} мин глубокого разбора
                </span>

                <div className="wf-lesson-card__actions">
                  <button
                    type="button"
                    className={`wf-icon-btn ${saved ? 'wf-icon-btn--active' : ''}`}
                    onClick={() => onToggleBookmark(`lesson:${lesson.id}`)}
                    title={saved ? 'Убрать из закладок' : 'Сохранить урок в закладки'}
                    aria-label="Закладка"
                  >
                    <Bookmark size={15} />
                  </button>

                  <button
                    type="button"
                    className={`wf-btn wf-btn--sm ${isDone ? 'wf-btn--active' : ''}`}
                    onClick={() => onToggleLesson(lesson.id)}
                  >
                    {isDone ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                    <span>{isDone ? 'Изучено' : 'Отметить изученным'}</span>
                  </button>
                </div>
              </div>

              <h2 className="wf-lesson-card__title">{lesson.title}</h2>
              <p className="hb-lesson-summary">{lesson.summary}</p>

              {/* Мостик связей: На что опирается -> Куда ведёт дальше */}
              <div className="hb-chain-grid">
                {lesson.buildsOn && (
                  <div className="hb-chain-cell">
                    <span className="hb-chain-cell__tag">
                      <Link2 size={12} />
                      Опирается на прошлые шаги
                    </span>
                    <span>{lesson.buildsOn}</span>
                  </div>
                )}
                <div className="hb-chain-cell hb-chain-cell--next">
                  <span className="hb-chain-cell__tag">
                    <ArrowRight size={12} />
                    Что даёт для следующего шага
                  </span>
                  <span>{lesson.unlocksNext}</span>
                </div>
              </div>

              <div className="wf-prose">
                {lesson.paragraphs.map((p, idx) => (
                  <p key={idx}>
                    <FormattedText text={p} />
                  </p>
                ))}
              </div>

              {/* Структурированные тезисы */}
              {lesson.keyPoints && lesson.keyPoints.length > 0 && (
                <div className="hb-keypoints">
                  {lesson.keyPoints.map((kp, idx) => (
                    <div key={idx} className="hb-keypoint-card">
                      <strong>{kp.title}</strong>
                      <p>
                        <FormattedText text={kp.detail} />
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Разбор реального кода с пояснением каждой детали */}
              {lesson.codeWalkthrough && (
                <div className="hb-code-walkthrough">
                  <div className="hb-code-walkthrough__head">
                    <span className="hb-code-walkthrough__path">
                      {lesson.codeWalkthrough.filePath}
                    </span>
                    <CopyButton
                      text={lesson.codeWalkthrough.code}
                      label="Копировать код"
                      compact
                    />
                  </div>
                  <p className="hb-code-walkthrough__caption">
                    {lesson.codeWalkthrough.caption}
                  </p>
                  <pre className="hb-code-block">{lesson.codeWalkthrough.code}</pre>
                  {lesson.codeWalkthrough.annotations.length > 0 && (
                    <div className="hb-annotations">
                      <span className="wf-label">Разбор по строкам и элементам:</span>
                      {lesson.codeWalkthrough.annotations.map((ann, idx) => (
                        <div key={idx} className="hb-annotation-row">
                          <code>{ann.target}</code>
                          <span>{ann.meaning}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Таблица сравнения */}
              {lesson.comparisonTable && (
                <div className="hb-table-wrap">
                  <table className="hb-table">
                    <thead>
                      <tr>
                        {lesson.comparisonTable.headers
                          .filter(Boolean)
                          .map((head, idx) => (
                            <th key={idx}>{head}</th>
                          ))}
                      </tr>
                    </thead>
                    <tbody>
                      {lesson.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Важное правило / предупреждение */}
              {lesson.callout && (
                <div className={`wf-callout wf-callout--${lesson.callout.type}`}>
                  <div className="wf-callout__head">
                    <AlertCircle size={15} />
                    <strong>{lesson.callout.title}</strong>
                  </div>
                  <p>{lesson.callout.text}</p>
                </div>
              )}

              {/* Практическое задание руками */}
              <div className="hb-hands-on">
                <div className="hb-hands-on__title">
                  <Hammer size={15} />
                  <span>{lesson.handsOnTask.title}</span>
                </div>
                <ol className="hb-hands-on__list">
                  {lesson.handsOnTask.steps.map((step, sIdx) => (
                    <li key={sIdx}>
                      <FormattedText text={step} />
                    </li>
                  ))}
                </ol>
              </div>

              {/* Готовый промпт */}
              {lesson.aiPrompt && (
                <div className="wf-prompt-box">
                  <div className="wf-prompt-box__head">
                    <span className="wf-label wf-label--icon">
                      <Sparkles size={13} />
                      {lesson.aiPrompt.label}
                    </span>
                    <CopyButton text={lesson.aiPrompt.prompt} compact />
                  </div>
                  <p className="wf-prompt-text">«{lesson.aiPrompt.prompt}»</p>
                </div>
              )}

              {/* Связанные инструменты в других разделах руководства */}
              {lesson.relatedLinks && lesson.relatedLinks.length > 0 && (
                <div className="hb-crosslinks">
                  <span className="wf-label">
                    Связанные практические инструменты в этом руководстве:
                  </span>
                  <div className="hb-crosslinks__row">
                    {lesson.relatedLinks.map((lnk, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className="hb-crosslink-btn"
                        onClick={() => onFollowCrossLink(lnk)}
                      >
                        <ExternalLink size={13} />
                        <span>{lnk.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>

      {/* Боевая веха / Практический зачёт модуля */}
      <section className="hb-milestone-card">
        <span className="wf-label wf-label--icon" style={{ color: 'var(--ok-text)' }}>
          <Trophy size={14} />
          Практическое закрепление Модуля {stage.number}
        </span>
        <h3 className="hb-milestone-card__title">{stage.milestoneProject.title}</h3>
        <p className="hb-milestone-card__desc">{stage.milestoneProject.description}</p>
        <ul className="hb-milestone-list">
          {stage.milestoneProject.deliverables.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </section>

      {/* Личные заметки к модулю */}
      <section className="hb-notes-card">
        <span className="wf-label wf-label--icon">
          <FileText size={13} />
          Твои личные заметки по модулю {stage.number} (автосохранение в браузере)
        </span>
        <textarea
          className="hb-notes-textarea"
          placeholder="Запиши идею своего проекта, выводы или вопросы по этому модулю..."
          value={stageNote}
          onChange={(e) => onChangeStageNote(e.target.value)}
        />
      </section>

      {/* Переход между соседними модулями */}
      <footer className="wf-module-footer">
        {prevStage ? (
          <button
            type="button"
            className="wf-btn"
            onClick={() => onSelectStage(prevStage.id)}
          >
            ← Модуль {prevStage.number}: {prevStage.shortTitle}
          </button>
        ) : (
          <span />
        )}

        {nextStage && (
          <button
            type="button"
            className="wf-btn wf-btn--active"
            onClick={() => onSelectStage(nextStage.id)}
          >
            Модуль {nextStage.number}: {nextStage.shortTitle} →
          </button>
        )}
      </footer>
    </div>
  )
}
