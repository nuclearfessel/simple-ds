import type { HTMLAttributes, ReactNode } from 'react'
import './ButtonGroup.css'

export type ButtonGroupAlign = 'justify' | 'start' | 'end' | 'center' | 'stack'

export type ButtonGroupProps = {
  children?: ReactNode
  align?: 'justify' | 'start' | 'end' | 'center' | 'stack'
} & HTMLAttributes<HTMLDivElement>

/** Button Group - Figma `2072:9432` */
export function ButtonGroup({
  children,
  align = 'justify',
  className,
  ...rest
}: ButtonGroupProps) {
  return (
    <div
      className={['sds-button-group', `sds-button-group--${align}`, className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </div>
  )
}

export default ButtonGroup
