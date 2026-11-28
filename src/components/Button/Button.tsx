import type { ButtonHTMLAttributes, ReactNode } from 'react'
import {
  CatalogIcon,
  DEFAULT_BUTTON_ICON_END,
  DEFAULT_BUTTON_ICON_START,
  resolveIconName,
  type IconName,
} from '../icons/CatalogIcon'
import './Button.css'

export type ButtonVariant = 'primary' | 'neutral' | 'subtle'
export type ButtonSize = 'medium' | 'small'
export type { IconName as ButtonIconName }
export {
  ICON_NAMES as BUTTON_ICON_NAMES,
  DEFAULT_BUTTON_ICON_START,
  DEFAULT_BUTTON_ICON_END,
} from '../icons/CatalogIcon'

export type ButtonProps = {
  children?: ReactNode
  /** Figma `Label` text property - used when `children` is omitted */
  label?: string
  variant?: 'primary' | 'neutral' | 'subtle'
  size?: 'medium' | 'small'
  /** Figma `Has Icon Start` — show/hide leading icon */
  hasIconStart?: boolean
  /** Figma `Has Icon End` — show/hide trailing icon */
  hasIconEnd?: boolean
  /** Figma `Icon Start` INSTANCE_SWAP — Icons catalog */
  iconStartName?: IconName
  /** Figma `Icon End` INSTANCE_SWAP — Icons catalog */
  iconEndName?: IconName
  /** Escape hatch; overrides `iconStartName` when provided */
  iconStart?: ReactNode
  /** Escape hatch; overrides `iconEndName` when provided */
  iconEnd?: ReactNode
  disabled?: boolean
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

/**
 * Simple DS Button - mapped from Figma component set `4185:3778`
 * Axes: Variant (Primary|Neutral|Subtle) × Size (Medium|Small)
 * States: Default / Hover / Disabled via CSS
 * Props: Has Icon Start/End, Icon Start/End (catalog swap)
 */
export function Button({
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
}: ButtonProps) {
  const content = children ?? label
  const classes = [
    'sds-button',
    `sds-button--${variant}`,
    `sds-button--${size}`,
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
      {start ? <span className="sds-button__icon">{start}</span> : null}
      <span className="sds-button__label">{content}</span>
      {end ? <span className="sds-button__icon">{end}</span> : null}
    </button>
  )
}

export default Button
