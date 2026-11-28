import type { HTMLAttributes, ReactNode } from 'react'
import './Tooltip.css'

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right'

export type TooltipProps = {
  placement?: 'top' | 'bottom' | 'left' | 'right'
  title?: string
  body?: string
  hasBody?: boolean
  children?: ReactNode
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>

/**
 * Figma beak (`315:32700`): 8×8 square rotated 45°.
 * Absolute paint box is 8√2 ≈ 11.31px; tip protrudes ~5.36px past the bubble.
 */
function TooltipBeak() {
  return (
    <span className="sds-tooltip__beak" aria-hidden="true">
      <span className="sds-tooltip__beak-stroke" />
      <span className="sds-tooltip__beak-fill" />
    </span>
  )
}

/** Tooltip bubble - Figma `315:32700` (Placement top | bottom | left | right) */
export function Tooltip({
  placement = 'top',
  title = 'Title',
  body = 'Body text',
  hasBody = true,
  children,
  className,
  ...rest
}: TooltipProps) {
  const classes = [
    'sds-tooltip',
    `sds-tooltip--${placement}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} role="tooltip" {...rest}>
      <TooltipBeak />
      <div className="sds-tooltip__content">
        {children ?? (
          <>
            <p className="sds-tooltip__title">{title}</p>
            {hasBody ? <p className="sds-tooltip__body">{body}</p> : null}
          </>
        )}
      </div>
    </div>
  )
}

export default Tooltip
