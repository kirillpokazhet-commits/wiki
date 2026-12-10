import { Fragment, ReactNode } from 'react'
import { CopyButton } from './CopyButton'

interface CodeBlockProps {
  code: string
  filePath?: string
  caption?: string
  copyLabel?: string
  showLineNumbers?: boolean
  children?: ReactNode
}

const TOKEN_RE =
  /(\/\/.*$|#.*$|--.*$|\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|<\/?[A-Za-z][A-Za-z0-9.-]*|\b(?:export|const|let|var|function|return|import|from|if|else|for|create|table|alter|enable|row|level|security|policy|on|using|with|check|not|null|primary|key|default|references|delete|cascade|true|false|npm|git|npx|node)\b|\b\d+(?:\.\d+)?(?:px|em|rem|%|s|ms)?\b)/gm

function highlightLine(line: string) {
  const parts: Array<{ text: string; cls?: string }> = []
  let lastIndex = 0
  TOKEN_RE.lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = TOKEN_RE.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: line.slice(lastIndex, match.index) })
    }
    const token = match[0]
    let cls: string | undefined
    if (
      token.startsWith('//') ||
      token.startsWith('#') ||
      token.startsWith('--') ||
      token.startsWith('/*')
    ) {
      cls = 'cb-tok--comment'
    } else if (
      token.startsWith("'") ||
      token.startsWith('"') ||
      token.startsWith('`')
    ) {
      cls = 'cb-tok--str'
    } else if (token.startsWith('<')) {
      cls = 'cb-tok--tag'
    } else if (/^\d/.test(token)) {
      cls = 'cb-tok--num'
    } else {
      cls = 'cb-tok--kw'
    }
    parts.push({ text: token, cls })
    lastIndex = match.index + token.length
  }

  if (lastIndex < line.length) {
    parts.push({ text: line.slice(lastIndex) })
  }

  return parts.map((p, i) =>
    p.cls ? (
      <span key={i} className={p.cls}>
        {p.text}
      </span>
    ) : (
      <Fragment key={i}>{p.text}</Fragment>
    )
  )
}

export function CodeBlock({
  code,
  filePath,
  caption,
  copyLabel = 'Копировать',
  showLineNumbers = true,
  children,
}: CodeBlockProps) {
  const lines = code.split('\n')

  return (
    <div className="cb-frame">
      {filePath && (
        <div className="cb-frame__head">
          <span className="cb-frame__path">{filePath}</span>
          <CopyButton text={code} label={copyLabel} compact />
        </div>
      )}
      {caption && <p className="cb-frame__caption">{caption}</p>}
      <div className="cb-frame__scroll">
        <pre className="cb-frame__pre">
          {lines.map((line, idx) => (
            <div key={idx} className="cb-line">
              {showLineNumbers && (
                <span className="cb-line__num" aria-hidden="true">
                  {idx + 1}
                </span>
              )}
              <span className="cb-line__code">
                {line.length > 0 ? highlightLine(line) : ' '}
              </span>
            </div>
          ))}
        </pre>
      </div>
      {children}
    </div>
  )
}

interface DiffBlockProps {
  file: string
  before: string
  after: string
  note?: string
}

export function DiffBlock({ file, before, after, note }: DiffBlockProps) {
  const beforeLines = before.split('\n')
  const afterLines = after.split('\n')

  return (
    <div className="cb-frame">
      <div className="cb-frame__head">
        <span className="cb-frame__path">{file}</span>
        <span className="cb-diff-legend">
          <span className="cb-diff-legend--del">− Было</span>
          <span className="cb-diff-legend--add">+ Стало</span>
        </span>
      </div>
      <div className="cb-diff-split">
        <pre className="cb-frame__pre cb-diff-col">
          {beforeLines.map((line, i) => {
            const changed = afterLines[i] !== line
            return (
              <div
                key={i}
                className={`cb-line ${changed ? 'cb-line--del' : ''}`}
              >
                <span className="cb-line__num">{changed ? '−' : ' '}</span>
                <span className="cb-line__code">{line || ' '}</span>
              </div>
            )
          })}
        </pre>
        <pre className="cb-frame__pre cb-diff-col">
          {afterLines.map((line, i) => {
            const changed = beforeLines[i] !== line
            return (
              <div
                key={i}
                className={`cb-line ${changed ? 'cb-line--add' : ''}`}
              >
                <span className="cb-line__num">{changed ? '+' : ' '}</span>
                <span className="cb-line__code">{line || ' '}</span>
              </div>
            )
          })}
        </pre>
      </div>
      {note && <p className="cb-frame__foot">{note}</p>}
    </div>
  )
}
