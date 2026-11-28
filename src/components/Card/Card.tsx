import type { HTMLAttributes, ReactNode } from 'react'
import './Card.css'

export type CardProps = {
  heading?: string
  body?: string
  children?: ReactNode
} & Omit<HTMLAttributes<HTMLElement>, 'children'>

/**
 * Product card — Composition guide (code-only).
 * Parent layout owns width; Figma fixed widths are authoring aids only.
 */
export function Card({
  heading = 'Heading',
  body = 'Body',
  children,
  className,
  ...rest
}: CardProps) {
  return (
    <article
      className={['sds-card', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {heading ? <h3 className="sds-card__heading">{heading}</h3> : null}
      {body ? <p className="sds-card__body">{body}</p> : null}
      {children ? <div className="sds-card__slot">{children}</div> : null}
    </article>
  )
}

export default Card