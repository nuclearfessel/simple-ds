import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './MenuItem.css'

export type MenuItemProps = {
  label?: string
  description?: string
  shortcut?: string
  icon?: ReactNode
  disabled?: boolean
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

/** Menu Item - Figma `9762:743` (Default | Hover | Disabled) */
export function MenuItem({
  label = 'Menu Label',
  description = 'Menu description.',
  shortcut,
  icon,
  disabled = false,
  className,
  type = 'button',
  ...rest
}: MenuItemProps) {
  const classes = ['sds-menu-item', disabled && 'sds-menu-item--disabled', className]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type={type}
      role="menuitem"
      className={classes}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {icon ? <span className="sds-menu-item__icon">{icon}</span> : null}
      <span className="sds-menu-item__body">
        <span className="sds-menu-item__row">
          <span className="sds-menu-item__label">{label}</span>
          {shortcut ? <span className="sds-menu-item__shortcut">{shortcut}</span> : null}
        </span>
        {description ? <span className="sds-menu-item__description">{description}</span> : null}
      </span>
    </button>
  )
}

export default MenuItem