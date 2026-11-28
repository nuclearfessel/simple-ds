import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './ButtonDanger.css'

export type ButtonDangerVariant = 'primary' | 'subtle'
export type ButtonDangerSize = 'medium' | 'small'

export type ButtonDangerProps = {
  children?: ReactNode
  label?: string
  variant?: ButtonDangerVariant
  size?: ButtonDangerSize
  iconStart?: ReactNode
  iconEnd?: ReactNode
  disabled?: boolean
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

/** Button Danger - Figma `185:852` (Primary|Subtle × Medium|Small) */
export function ButtonDanger({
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

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {iconStart ? <span className="sds-button-danger__icon">{iconStart}</span> : null}
      <span className="sds-button-danger__label">{content}</span>
      {iconEnd ? <span className="sds-button-danger__icon">{iconEnd}</span> : null}
    </button>
  )
}

export default ButtonDanger
