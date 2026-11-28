import type { HTMLAttributes, ReactNode } from 'react'
import './FlexItem.css'

export type FlexItemSpan = 'minor' | 'major' | 'half' | 'full'

export type FlexItemProps = {
  children?: ReactNode
  span?: 'minor' | 'major' | 'half' | 'full'
  className?: string
} & HTMLAttributes<HTMLDivElement>

/** Explicit flex child span — Composition guide (code-only). */
export function FlexItem({ children, span, className, ...rest }: FlexItemProps) {
  return (
    <div
      className={[
        'sds-flex-item',
        span ? `sds-flex-item--${span}` : null,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </div>
  )
}

export default FlexItem