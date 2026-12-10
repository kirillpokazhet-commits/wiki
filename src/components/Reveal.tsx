import { ReactNode, useEffect, useRef, useState } from 'react'

interface RevealProps {
  children: ReactNode
  delayMs?: number
  className?: string
  as?: 'div' | 'section' | 'article' | 'figure'
  id?: string
}

/**
 * Scroll-driven reveal с мягкой режиссурой движения (Editorial Motion).
 * Элемент плавно раскрывается при входе во вьюпорт и остаётся видимым.
 */
export function Reveal({
  children,
  delayMs = 0,
  className = '',
  as = 'div',
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -48px 0px', threshold: 0.04 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const Tag = as
  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`ed-reveal ${visible ? 'ed-reveal--in' : ''} ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
