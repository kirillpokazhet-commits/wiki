import { Fragment } from 'react'
import { GLOSSARY_MAP } from '../content/glossary'

interface RichTextProps {
  text: string
  onOpenTerm: (termId: string) => void
}

const TOKEN_REGEX = /(\[\[[^\]|]+\|[^\]]+\]\]|`[^`]+`)/g

export function RichText({ text, onOpenTerm }: RichTextProps) {
  const parts = text.split(TOKEN_REGEX)

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          const inner = part.slice(2, -2)
          const [termId, simpleLabel] = inner.split('|')
          const termObj = GLOSSARY_MAP[termId]
          if (!termObj) {
            return <Fragment key={idx}>{simpleLabel}</Fragment>
          }
          return (
            <button
              key={idx}
              type="button"
              className="wf-term-inline"
              onClick={() => onOpenTerm(termId)}
              title={`Открыть карточку термина: ${termObj.term}`}
            >
              <span className="wf-term-inline__simple">{simpleLabel}</span>
              <span className="wf-term-inline__exact">«{termObj.term}»</span>
            </button>
          )
        }

        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code key={idx} className="wf-inline-code">
              {part.slice(1, -1)}
            </code>
          )
        }

        return <Fragment key={idx}>{part}</Fragment>
      })}
    </>
  )
}
