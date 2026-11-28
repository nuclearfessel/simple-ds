import type { ButtonHTMLAttributes, ReactNode } from 'react'
import {
  CatalogIcon,
  DEFAULT_BUTTON_ICON_START,
  resolveIconName,
  type IconName,
} from '../icons/CatalogIcon'
import './MenuItem.css'

export type { IconName as MenuItemIconName }
export {
  ICON_NAMES as MENU_ITEM_ICON_NAMES,
  DEFAULT_BUTTON_ICON_START as DEFAULT_MENU_ITEM_ICON,
} from '../icons/CatalogIcon'

export type MenuItemProps = {
  label?: string
  description?: string
  shortcut?: string
  /** Figma `Has Description` */
  hasDescription?: boolean
  /** Figma `Has Icon` */
  hasIcon?: boolean
  /** Figma `Has Shortcut` */
  hasShortcut?: boolean
  /** Figma `Icon` INSTANCE_SWAP */
  iconName?: IconName
  /** Escape hatch; overrides `iconName` when provided */
  icon?: ReactNode
  disabled?: boolean
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

/** Menu Item - Figma `9762:743` (Default | Hover | Disabled) */
export function MenuItem({
  label = 'Menu Label',
  description = 'Menu description.',
  shortcut = '⇧A',
  hasDescription = true,
  hasIcon = true,
  hasShortcut = true,
  iconName = DEFAULT_BUTTON_ICON_START,
  icon,
  disabled = false,
  className,
  type = 'button',
  ...rest
}: MenuItemProps) {
  const classes = ['sds-menu-item', disabled && 'sds-menu-item--disabled', className]
    .filter(Boolean)
    .join(' ')

  const glyph =
    icon ??
    (hasIcon ? (
      <CatalogIcon name={resolveIconName(iconName, DEFAULT_BUTTON_ICON_START)} size={16} />
    ) : null)

  const showShortcut = hasShortcut && Boolean(shortcut)
  const showDescription = hasDescription && Boolean(description)

  return (
    <button
      type={type}
      role="menuitem"
      className={classes}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {glyph ? <span className="sds-menu-item__icon">{glyph}</span> : null}
      <span className="sds-menu-item__body">
        <span className="sds-menu-item__row">
          <span className="sds-menu-item__label">{label}</span>
          {showShortcut ? <span className="sds-menu-item__shortcut">{shortcut}</span> : null}
        </span>
        {showDescription ? (
          <span className="sds-menu-item__description">{description}</span>
        ) : null}
      </span>
    </button>
  )
}

export default MenuItem
