import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

export type ButtonVariant = 'primary' | 'neutral' | 'subtle'
export type ButtonSize = 'medium' | 'small'

export type ButtonProps = {
  children?: ReactNode
  /** Figma `Label` text property - used when `children` is omitted */
  label?: string
  variant?: ButtonVariant
  size?: ButtonSize
  iconStart?: ReactNode
  iconEnd?: ReactNode
  disabled?: boolean
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

/**
 * Simple DS Button - mapped from Figma component set `4185:3778`
 * Axes: Variant (Primary|Neutral|Subtle) × Size (Medium|Small)
 * States: Default / Hover / Disabled via CSS
 */
export function Button({
  children,
  label = 'Button',
  variant = 'primary',
  size = 'medium',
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

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {iconStart ? <span className="sds-button__icon">{iconStart}</span> : null}
      <span className="sds-button__label">{content}</span>
      {iconEnd ? <span className="sds-button__icon">{iconEnd}</span> : null}
    </button>
  )
}

export default Button
