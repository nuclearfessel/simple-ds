import type { HTMLAttributes, ReactNode } from 'react'
import './Tag.css'

export type TagScheme = 'brand' | 'neutral' | 'positive' | 'danger' | 'warning'
export type TagVariant = 'primary' | 'secondary'

export type TagProps = {
  children?: ReactNode
  label?: string
  scheme?: 'brand' | 'neutral' | 'positive' | 'danger' | 'warning'
  variant?: 'primary' | 'secondary'
  removable?: boolean
  onRemove?: () => void
} & Omit<HTMLAttributes<HTMLSpanElement>, 'children'>

/** Tag - Figma `56:8830` (Scheme × Primary|Secondary; Hover via CSS) */
export function Tag({
  children,
  label = 'Tag',
  scheme = 'brand',
  variant = 'primary',
  removable = false,
  onRemove,
  className,
  ...rest
}: TagProps) {
  const content = children ?? label
  const classes = [
    'sds-tag',
    `sds-tag--${scheme}`,
    `sds-tag--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classes} {...rest}>
      <span className="sds-tag__label">{content}</span>
      {removable ? (
        <button
          type="button"
          className="sds-tag__remove"
          aria-label={`Remove ${typeof content === 'string' ? content : 'tag'}`}
          onClick={onRemove}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      ) : null}
    </span>
  )
}

export default Tag
