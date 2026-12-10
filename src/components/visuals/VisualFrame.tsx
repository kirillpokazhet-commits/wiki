import { ReactNode } from 'react'
import { Reveal } from '../Reveal'

interface VisualFrameProps {
  index: string
  caption: string
  children: ReactNode
}

export function VisualFrame({ index, caption, children }: VisualFrameProps) {
  return (
    <Reveal as="figure" className="vf-figure">
      <div className="vf-frame">{children}</div>
      <figcaption className="vf-caption">
        <span>
          <strong>{index}</strong>
          {caption}
        </span>
      </figcaption>
    </Reveal>
  )
}
