import type { ButtonHTMLAttributes, ReactNode } from 'react'
import {
  CatalogIcon,
  DEFAULT_BUTTON_ICON_START,
  resolveIconName,
  type IconName,
} from '../icons/CatalogIcon'
import './IconButton.css'

export type IconButtonVariant = 'primary' | 'neutral' | 'subtle'
export type IconButtonSize = 'medium' | 'small'
export type { IconName as IconButtonIconName }
export {
  ICON_NAMES as ICON_BUTTON_ICON_NAMES,
  DEFAULT_BUTTON_ICON_START as DEFAULT_ICON_BUTTON_ICON,
} from '../icons/CatalogIcon'

export type IconButtonProps = {
  /** Accessible name - required because there is no visible label */
  'aria-label': string
  /** Figma `Icon` INSTANCE_SWAP — Icons catalog */
  iconName?: IconName
  /** Escape hatch; overrides `iconName` when provided */
  icon?: ReactNode
  variant?: 'primary' | 'neutral' | 'subtle'
  size?: 'medium' | 'small'
  disabled?: boolean
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'>

/** Icon Button - Figma `11:11508` (Primary|Neutral|Subtle × Medium|Small) */
export function IconButton({
  icon,
  iconName = DEFAULT_BUTTON_ICON_START,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  const classes = [
    'sds-icon-button',
    `sds-icon-button--${variant}`,
    `sds-icon-button--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const glyph =
    icon ?? (
      <CatalogIcon name={resolveIconName(iconName, DEFAULT_BUTTON_ICON_START)} size={16} />
    )

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      <span className="sds-icon-button__icon">{glyph}</span>
    </button>
  )
}

export default IconButton
