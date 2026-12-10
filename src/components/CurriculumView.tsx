import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Bookmark,
  Check,
  Circle,
  ExternalLink,
} from 'lucide-react'
import { CURRICULUM_STAGES } from '../content/curriculum'
import { CurriculumStage, LessonCrossLink } from '../content/types'
import { CodeBlock } from './CodeBlock'
import { CopyButton } from './CopyButton'
import { FormattedText } from './FormattedText'
import { Reveal } from './Reveal'
import { LessonVisual } from './visuals/LessonVisual'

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

const PHASE_STICKERS: Record<number, { glyph: string; tag: string }> = {
  1: { glyph: '◈', tag: 'Фундамент' },
  2: { glyph: '✦', tag: 'Вкус и UI' },
  3: { glyph: '⌘', tag: 'ИИ и Git' },
  4: { glyph: '⬡', tag: 'Продукты' },
  5: { glyph: '↗', tag: 'Релиз' },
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
  const [activeAnchor, setActiveAnchor] = useState<string>(
    stage.lessons[0]?.id ?? ''
  )

  useEffect(() => {
    setActiveAnchor(stage.lessons[0]?.id ?? '')
    const ids = [...stage.lessons.map((l) => l.id), `milestone-${stage.id}`]
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) {
          setActiveAnchor(visible[0].target.id)
        }
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [stage])

  const doneInStage = stage.lessons.filter((l) =>
    completedLessons.includes(l.id)
  ).length
  const totalMinutes = stage.lessons.reduce((acc, l) => acc + l.readingMinutes, 0)
  const currentIdx = CURRICULUM_STAGES.findIndex((s) => s.id === stage.id)
  const prevStage = currentIdx > 0 ? CURRICULUM_STAGES[currentIdx - 1] : null
  const nextStage =
    currentIdx < CURRICULUM_STAGES.length - 1
      ? CURRICULUM_STAGES[currentIdx + 1]
      : null

  const sticker = PHASE_STICKERS[stage.phaseNumber] ?? PHASE_STICKERS[1]
  const titleParts = stage.title.split(':')

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="wf-doc-layout">
      <div className="wf-page">
        {/* Мобильная лента переключения модулей */}
        <div className="wf-mobile-modules wf-mobile-only">
          {CURRICULUM_STAGES.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`wf-chip ${s.id === stage.id ? 'wf-chip--active' : ''}`}
              onClick={() => onSelectStage(s.id)}
            >
              {String(s.number).padStart(2, '0')}. {s.shortTitle}
            </button>
          ))}
        </div>

        {/* Редакционный Hero: Oversized-типографика + Inline-стикер + Асимметричный спред */}
        <header className="wf-page__header">
          <div className="wf-eyebrow">
            <span>{stage.phaseTitle}</span>
            <span className="wf-eyebrow__sep">/</span>
            <span>
              Модуль {String(stage.number).padStart(2, '0')} из{' '}
              {CURRICULUM_STAGES.length}
            </span>
            <span className="wf-eyebrow__sep">·</span>
            <span>~{totalMinutes} мин</span>
          </div>

          <h1 className="wf-page__title">
            {titleParts.length > 1 ? (
              <>
                {titleParts[0]}
                <span className="ed-inline-sticker">
                  <span>{sticker.glyph}</span>
                  <span>
                    {String(stage.number).padStart(2, '0')} · {sticker.tag}
                  </span>
                </span>
                {titleParts.slice(1).join(':')}
              </>
            ) : (
              <>
                {stage.title}
                <span className="ed-inline-sticker">
                  <span>{sticker.glyph}</span>
                  <span>{sticker.tag}</span>
                </span>
              </>
            )}
          </h1>

          <p className="wf-page__subtitle">{stage.whyThisOrder}</p>

          {/* Асимметричный Editorial-спред (1.32fr / 0.68fr) */}
          <div className="ed-spread">
            <div className="ed-tile ed-tile--primary">
              <span className="ed-tile__label">Цель модуля</span>
              <p className="ed-tile__text">{stage.goal}</p>
            </div>
            <div className="ed-tile ed-tile--secondary">
              <span className="ed-tile__label">Результат на выходе</span>
              <p className="ed-tile__text">{stage.projectOutcome}</p>
              <span className="ed-tile__stat">
                {doneInStage}/{stage.lessons.length}
              </span>
            </div>
          </div>
        </header>

        {/* Поток уроков с плавным scroll-reveal и переменным ритмом */}
        <div className="hb-lesson-stream">
          {stage.lessons.map((lesson, lessonIdx) => {
            const isDone = completedLessons.includes(lesson.id)
            const saved = isBookmarked(`lesson:${lesson.id}`)

            return (
              <Reveal
                key={lesson.id}
                as="article"
                id={lesson.id}
                className="hb-lesson"
              >
                <div className="hb-lesson__top">
                  <div className="hb-lesson__meta">
                    <span className="hb-lesson__pill">
                      {String(stage.number).padStart(2, '0')}.
                      {String(lessonIdx + 1).padStart(2, '0')}
                    </span>
                    <span>{lesson.readingMinutes} мин чтения</span>
                  </div>

                  <div className="hb-lesson__actions">
                    <button
                      type="button"
                      className={`wf-icon-btn ${saved ? 'wf-icon-btn--active' : ''}`}
                      onClick={() => onToggleBookmark(`lesson:${lesson.id}`)}
                      title={saved ? 'Убрать из закладок' : 'Сохранить в закладки'}
                      aria-label="Закладка"
                    >
                      <Bookmark size={14} />
                    </button>

                    <button
                      type="button"
                      className={`wf-btn wf-btn--sm ${isDone ? 'wf-btn--active' : ''}`}
                      onClick={() => onToggleLesson(lesson.id)}
                    >
                      {isDone ? <Check size={13} /> : <Circle size={13} />}
                      <span>{isDone ? 'Изучено' : 'Отметить'}</span>
                    </button>
                  </div>
                </div>

                <h2 className="hb-lesson__title">
                  {lesson.title.replace(/^\d+\.\d+\.\s*/, '')}
                </h2>
                <p className="hb-lesson__summary">{lesson.summary}</p>

                <div className="wf-prose">
                  {lesson.paragraphs.map((p, idx) => (
                    <p key={idx}>
                      <FormattedText text={p} />
                    </p>
                  ))}
                </div>

                {/* Наглядная Bento-схема или интерактивный стенд урока */}
                <LessonVisual lessonId={lesson.id} />

                {/* Нумерованные тезисы в журнальной сетке */}
                {lesson.keyPoints && lesson.keyPoints.length > 0 && (
                  <div className="hb-keypoints">
                    {lesson.keyPoints.map((kp, idx) => (
                      <div key={idx} className="hb-keypoint-row">
                        <span className="hb-keypoint-num">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="hb-keypoint-body">
                          <strong>{kp.title}</strong>
                          <p>
                            <FormattedText text={kp.detail} />
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Единое окно кода с подсветкой и разбором */}
                {lesson.codeWalkthrough && (
                  <CodeBlock
                    filePath={lesson.codeWalkthrough.filePath}
                    caption={lesson.codeWalkthrough.caption}
                    code={lesson.codeWalkthrough.code}
                    copyLabel="Копировать"
                  >
                    {lesson.codeWalkthrough.annotations.length > 0 && (
                      <div className="hb-annotations">
                        <span className="wf-label">Разбор ключевых деталей</span>
                        {lesson.codeWalkthrough.annotations.map((ann, idx) => (
                          <div key={idx} className="hb-annotation-row">
                            <code>{ann.target}</code>
                            <span>{ann.meaning}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </CodeBlock>
                )}

                {/* Чистая таблица сравнения */}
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

                {/* Тонкая выноска без фоновой коробки */}
                {lesson.callout && (
                  <div
                    className={`hb-note ${
                      lesson.callout.type === 'warning' ? 'hb-note--warning' : ''
                    }`}
                  >
                    <strong className="hb-note__title">{lesson.callout.title}</strong>
                    <p>{lesson.callout.text}</p>
                  </div>
                )}

                {/* Практическое задание */}
                <div className="hb-practice">
                  <div className="hb-practice__title">
                    Практика: {lesson.handsOnTask.title}
                  </div>
                  <ol className="hb-practice__list">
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
                      <span className="wf-label">{lesson.aiPrompt.label}</span>
                      <CopyButton text={lesson.aiPrompt.prompt} compact />
                    </div>
                    <p className="wf-prompt-text">«{lesson.aiPrompt.prompt}»</p>
                  </div>
                )}

                {/* Перекрёстные ссылки */}
                {lesson.relatedLinks && lesson.relatedLinks.length > 0 && (
                  <div className="hb-crosslinks">
                    {lesson.relatedLinks.map((lnk, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className="hb-crosslink-btn"
                        onClick={() => onFollowCrossLink(lnk)}
                      >
                        <ExternalLink size={12} />
                        <span>{lnk.label}</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Лаконичный переход к следующему шагу */}
                <div className="hb-next-hint">
                  <ArrowRight size={13} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Дальше:</strong> {lesson.unlocksNext}
                  </span>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Практическая веха модуля (в пастельном акценте фазы) */}
        <Reveal
          as="section"
          id={`milestone-${stage.id}`}
          className="hb-milestone-card"
        >
          <span className="wf-label">
            Практическое закрепление · Модуль {stage.number}
          </span>
          <h3 className="hb-milestone-card__title">
            {stage.milestoneProject.title}
          </h3>
          <p className="hb-milestone-card__desc">
            {stage.milestoneProject.description}
          </p>
          <ul className="hb-milestone-list">
            {stage.milestoneProject.deliverables.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </Reveal>

        {/* Личные заметки */}
        <section className="hb-notes-card">
          <span className="wf-label">
            Личные заметки · Модуль {stage.number} (сохраняются автоматически)
          </span>
          <textarea
            className="hb-notes-textarea"
            placeholder="Запиши идею проекта, выводы или вопросы по этому модулю..."
            value={stageNote}
            onChange={(e) => onChangeStageNote(e.target.value)}
          />
        </section>

        {/* Навигация между модулями */}
        <footer className="wf-module-footer">
          {prevStage ? (
            <button
              type="button"
              className="wf-btn"
              onClick={() => onSelectStage(prevStage.id)}
            >
              ← {String(prevStage.number).padStart(2, '0')}. {prevStage.shortTitle}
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
              {String(nextStage.number).padStart(2, '0')}. {nextStage.shortTitle} →
            </button>
          )}
        </footer>
      </div>

      {/* Правая липкая колонка «На странице» */}
      <aside className="wf-toc" aria-label="Оглавление модуля">
        <span className="wf-label">На странице</span>
        <nav className="wf-toc__list">
          {stage.lessons.map((l) => {
            const isDone = completedLessons.includes(l.id)
            const shortTitle = l.title.replace(/^\d+\.\d+\.\s*/, '')
            return (
              <button
                key={l.id}
                type="button"
                className={`wf-toc__item ${
                  activeAnchor === l.id ? 'wf-toc__item--active' : ''
                }`}
                onClick={() => scrollToId(l.id)}
              >
                {isDone && <span className="wf-toc__done-dot" />}
                <span>{shortTitle}</span>
              </button>
            )
          })}
          <button
            type="button"
            className={`wf-toc__item ${
              activeAnchor === `milestone-${stage.id}` ? 'wf-toc__item--active' : ''
            }`}
            onClick={() => scrollToId(`milestone-${stage.id}`)}
          >
            <span>Практическая веха</span>
          </button>
        </nav>
      </aside>
    </div>
  )
}
