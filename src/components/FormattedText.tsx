import { Fragment } from 'react'

interface FormattedTextProps {
  text: string
}

const FORMAT_REGEX = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g

export function FormattedText({ text }: FormattedTextProps) {
  const parts = text.split(FORMAT_REGEX)

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code key={idx} className="wf-inline-code">
              {part.slice(1, -1)}
            </code>
          )
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return <em key={idx}>{part.slice(1, -1)}</em>
        }
        return <Fragment key={idx}>{part}</Fragment>
      })}
    </>
  )
}
