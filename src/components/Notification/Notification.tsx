import type { HTMLAttributes, ReactNode } from 'react'
import { Button } from '../Button'
import { ButtonDanger } from '../ButtonDanger'
import {
  CatalogIcon,
  DEFAULT_CARD_ICON,
  resolveIconName,
  type IconName,
} from '../icons/CatalogIcon'
import './Notification.css'

export type NotificationVariant = 'message' | 'alert'
export type { IconName as NotificationIconName }
export {
  ICON_NAMES as NOTIFICATION_ICON_NAMES,
  DEFAULT_CARD_ICON as DEFAULT_NOTIFICATION_ICON,
} from '../icons/CatalogIcon'

export type NotificationProps = {
  variant?: 'message' | 'alert'
  dismissible?: boolean
  hasIcon?: boolean
  hasButton?: boolean
  /** Figma `Icon` INSTANCE_SWAP */
  iconName?: IconName
  /** Escape hatch; overrides `iconName` when provided */
  icon?: ReactNode
  title?: string
  body?: string
  buttonLabel?: string
  onDismiss?: () => void
  onButtonClick?: () => void
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>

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

/** Notification - Figma `3222:7329` (Message | Alert) */
export function Notification({
  variant = 'message',
  dismissible = true,
  hasIcon = true,
  hasButton = true,
  iconName = DEFAULT_CARD_ICON,
  icon,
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

  const glyph =
    icon ??
    (hasIcon ? (
      <CatalogIcon name={resolveIconName(iconName, DEFAULT_CARD_ICON)} size={20} />
    ) : null)

  return (
    <div className={classes} role={variant === 'alert' ? 'alert' : 'status'} {...rest}>
      <div className="sds-notification__main">
        {glyph ? (
          <span className="sds-notification__icon" aria-hidden="true">
            {glyph}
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