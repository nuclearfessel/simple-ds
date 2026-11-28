import { useId, type InputHTMLAttributes } from 'react'
import './SwitchField.css'

export type SwitchFieldProps = {
  label?: string
  showLabel?: boolean
  description?: string
  showDescription?: boolean
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

/** Switch Field - Figma `9762:1902` */
export function SwitchField({
  label = 'Label',
  showLabel = true,
  description = 'Description',
  showDescription = true,
  disabled = false,
  id,
  className,
  checked,
  ...rest
}: SwitchFieldProps) {
  const uid = useId()
  const fieldId = id ?? uid
  const descriptionId = `${fieldId}-description`

  return (
    <label
      className={['sds-switch-field', disabled && 'sds-switch-field--disabled', className]
        .filter(Boolean)
        .join(' ')}
      htmlFor={fieldId}
    >
      <span className="sds-switch-field__control">
        <input
          id={fieldId}
          type="checkbox"
          role="switch"
          className="sds-switch-field__input"
          disabled={disabled}
          checked={checked}
          aria-describedby={showDescription ? descriptionId : undefined}
          {...rest}
        />
        <span className="sds-switch-field__track" aria-hidden="true">
          <span className="sds-switch-field__thumb" />
        </span>
      </span>
      {showLabel || showDescription ? (
        <span className="sds-switch-field__copy">
          {showLabel ? <span className="sds-switch-field__label">{label}</span> : null}
          {showDescription ? (
            <span className="sds-switch-field__description" id={descriptionId}>
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </label>
  )
}

export default SwitchField
