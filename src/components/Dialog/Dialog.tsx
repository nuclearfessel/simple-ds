import { useEffect, useId, type HTMLAttributes, type ReactNode } from 'react'
import { IconButton } from '../IconButton'
import './Dialog.css'

export type DialogType = 'card' | 'bottomSheet'

export type DialogProps = {
  open?: boolean
  type?: DialogType
  title?: string
  dismissible?: boolean
  /**
   * Anchor the scrim to a positioned ancestor instead of the viewport.
   * Use in Storybook / embedded previews so bottom sheets dock to the demo frame.
   */
  contained?: boolean
  children?: ReactNode
  onClose?: () => void
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'open' | 'title'>

function CloseIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5 5l10 10M15 5L5 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Dialog (card) or Bottom sheet (mobile).
 * Card centers in the viewport; bottom sheet slides up from the bottom edge.
 * Figma `192:31534` / Dialog Body Type Sheet `9762:696`.
 */
export function Dialog({
  open = true,
  type = 'card',
  title = 'Text Heading',
  dismissible = true,
  contained = false,
  children,
  onClose,
  className,
  ...rest
}: DialogProps) {
  const titleId = useId()
  const isBottomSheet = type === 'bottomSheet'

  useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose?.()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const classes = [
    'sds-dialog',
    isBottomSheet ? 'sds-dialog--bottom-sheet' : 'sds-dialog--card',
    dismissible && 'sds-dialog--dismissible',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={[
        'sds-dialog__scrim',
        isBottomSheet ? 'sds-dialog__scrim--bottom-sheet' : 'sds-dialog__scrim--card',
        contained && 'sds-dialog__scrim--contained',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={dismissible ? onClose : undefined}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        className={classes}
        onClick={(event) => event.stopPropagation()}
        {...rest}
      >
        {dismissible ? (
          <IconButton
            type="button"
            variant="subtle"
            size="small"
            className="sds-dialog__close"
            aria-label={isBottomSheet ? 'Close bottom sheet' : 'Close dialog'}
            icon={<CloseIcon />}
            onClick={onClose}
          />
        ) : null}
        {title ? (
          <h2 id={titleId} className="sds-dialog__title">
            {title}
          </h2>
        ) : null}
        <div className="sds-dialog__body">{children}</div>
      </div>
    </div>
  )
}

export default Dialog
