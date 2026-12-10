import { Fragment } from 'react'

interface FormattedTextProps {
  text: string
}

const FORMAT_REGEX = /(\*\*[^*]+\*\*|`[^`]+`)/g

export function FormattedText({ text }: FormattedTextProps) {
  const parts = text.split(FORMAT_REGEX)

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>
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
