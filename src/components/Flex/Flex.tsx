import type { HTMLAttributes, ReactNode } from 'react'
import './Flex.css'

export type FlexGrid = 'auto' | 'quarter' | 'third' | 'half'

export type FlexProps = {
  children?: ReactNode
  grid?: 'auto' | 'quarter' | 'third' | 'half'
  className?: string
} & HTMLAttributes<HTMLDivElement>

/** Flex layout container — Composition guide (code-only). */
export function Flex({
  children,
  grid = 'auto',
  className,
  ...rest
}: FlexProps) {
  return (
    <div
      className={['sds-flex', `sds-flex--${grid}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </div>
  )
}

export default Flex