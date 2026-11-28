import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './IconButton.css'

export type IconButtonVariant = 'primary' | 'neutral' | 'subtle'
export type IconButtonSize = 'medium' | 'small'

export type IconButtonProps = {
  /** Accessible name — required because there is no visible label */
  'aria-label': string
  icon: ReactNode
  variant?: IconButtonVariant
  size?: IconButtonSize
  disabled?: boolean
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'>

/** Icon Button — Figma `11:11508` (Primary|Neutral|Subtle × Medium|Small) */
export function IconButton({
  icon,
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

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      <span className="sds-icon-button__icon">{icon}</span>
    </button>
  )
}

export default IconButton
