import type { ButtonHTMLAttributes, ReactNode } from 'react'
import {
  CatalogIcon,
  DEFAULT_BUTTON_ICON_END,
  DEFAULT_BUTTON_ICON_START,
  resolveIconName,
  type IconName,
} from '../icons/CatalogIcon'
import './ButtonDanger.css'

export type ButtonDangerVariant = 'primary' | 'subtle'
export type ButtonDangerSize = 'medium' | 'small'
export type { IconName as ButtonDangerIconName }
export {
  ICON_NAMES as BUTTON_DANGER_ICON_NAMES,
  DEFAULT_BUTTON_ICON_START,
  DEFAULT_BUTTON_ICON_END,
} from '../icons/CatalogIcon'

export type ButtonDangerProps = {
  children?: ReactNode
  label?: string
  variant?: 'primary' | 'subtle'
  size?: 'medium' | 'small'
  /** Figma `Has Icon Start` */
  hasIconStart?: boolean
  /** Figma `Has Icon End` */
  hasIconEnd?: boolean
  /** Figma `Icon Start` INSTANCE_SWAP */
  iconStartName?: IconName
  /** Figma `Icon End` INSTANCE_SWAP */
  iconEndName?: IconName
  /** Escape hatch; overrides `iconStartName` when provided */
  iconStart?: ReactNode
  /** Escape hatch; overrides `iconEndName` when provided */
  iconEnd?: ReactNode
  disabled?: boolean
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

/** Button Danger - Figma `185:852` (Primary|Subtle × Medium|Small) */
export function ButtonDanger({
  children,
  label = 'Button',
  variant = 'primary',
  size = 'medium',
  hasIconStart = false,
  hasIconEnd = false,
  iconStartName = DEFAULT_BUTTON_ICON_START,
  iconEndName = DEFAULT_BUTTON_ICON_END,
  iconStart,
  iconEnd,
  disabled = false,
  className,
  type = 'button',
  ...rest
}: ButtonDangerProps) {
  const content = children ?? label
  const classes = [
    'sds-button-danger',
    `sds-button-danger--${variant}`,
    `sds-button-danger--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const start =
    iconStart ??
    (hasIconStart ? (
      <CatalogIcon name={resolveIconName(iconStartName, DEFAULT_BUTTON_ICON_START)} size={16} />
    ) : null)
  const end =
    iconEnd ??
    (hasIconEnd ? (
      <CatalogIcon name={resolveIconName(iconEndName, DEFAULT_BUTTON_ICON_END)} size={16} />
    ) : null)

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {start ? <span className="sds-button-danger__icon">{start}</span> : null}
      <span className="sds-button-danger__label">{content}</span>
      {end ? <span className="sds-button-danger__icon">{end}</span> : null}
    </button>
  )
}

export default ButtonDanger
