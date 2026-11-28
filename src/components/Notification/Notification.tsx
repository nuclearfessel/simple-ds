import type { HTMLAttributes } from 'react'
import { Button } from '../Button'
import { ButtonDanger } from '../ButtonDanger'
import './Notification.css'

export type NotificationVariant = 'message' | 'alert'

export type NotificationProps = {
  variant?: NotificationVariant
  dismissible?: boolean
  hasIcon?: boolean
  hasButton?: boolean
  title?: string
  body?: string
  buttonLabel?: string
  onDismiss?: () => void
  onButtonClick?: () => void
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>

function InfoIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 9v5M10 7h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 4l8 8M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Notification - Figma `124:8256` (Message | Alert) */
export function Notification({
  variant = 'message',
  dismissible = true,
  hasIcon = true,
  hasButton = true,
  title = 'Title',
  body = 'Body text.',
  buttonLabel = 'Button',
  onDismiss,
  onButtonClick,
  className,
  ...rest
}: NotificationProps) {
  const classes = [
    'sds-notification',
    `sds-notification--${variant}`,
    dismissible && 'sds-notification--dismissible',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} role={variant === 'alert' ? 'alert' : 'status'} {...rest}>
      <div className="sds-notification__main">
        {hasIcon ? (
          <span className="sds-notification__icon" aria-hidden="true">
            <InfoIcon />
          </span>
        ) : null}
        <div className="sds-notification__stack">
          <div className="sds-notification__text">
            <p className="sds-notification__title">{title}</p>
            <p className="sds-notification__body">{body}</p>
          </div>
          {hasButton ? (
            variant === 'alert' ? (
              <ButtonDanger
                size="small"
                variant="primary"
                label={buttonLabel}
                onClick={onButtonClick}
                className="sds-notification__button"
              />
            ) : (
              <Button
                size="small"
                variant="neutral"
                label={buttonLabel}
                onClick={onButtonClick}
                className="sds-notification__button"
              />
            )
          ) : null}
        </div>
      </div>
      {dismissible ? (
        <button
          type="button"
          className="sds-notification__dismiss"
          aria-label="Dismiss notification"
          onClick={onDismiss}
        >
          <CloseIcon />
        </button>
      ) : null}
    </div>
  )
}

export default Notification