import type { HTMLAttributes, ReactNode } from 'react'
import './Menu.css'

export type MenuProps = {
  children?: ReactNode
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>

/** Menu - Figma composed menu `9762:720` */
export function Menu({ children, className, ...rest }: MenuProps) {
  const classes = ['sds-menu', className].filter(Boolean).join(' ')

  return (
    <div role="menu" className={classes} {...rest}>
      {children}
    </div>
  )
}

export default Menu