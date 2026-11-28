import { useId, type InputHTMLAttributes } from 'react'
import './SwitchField.css'

export type SwitchFieldProps = {
  label?: string
  showLabel?: boolean
  description?: string
  showDescription?: boolean
  /** Figma `valueType` axis */
  valueType?: 'checked' | 'unchecked'
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

/** Switch Field - Figma `9762:1902` */
export function SwitchField({
  label = 'Label',
  showLabel = true,
  description = 'Description',
  showDescription = true,
  valueType,
  disabled = false,
  id,
  className,
  checked,
  ...rest
}: SwitchFieldProps) {
  const uid = useId()
  const fieldId = id ?? uid
  const descriptionId = `${fieldId}-description`
  const resolvedChecked =
    valueType !== undefined ? valueType === 'checked' : checked

  return (
    <label
      className={['sds-switch-field', disabled && 'sds-switch-field--disabled', className]
        .filter(Boolean)
        .join(' ')}
      htmlFor={fieldId}
    >
      <span className="sds-switch-field__row">
        {showLabel ? <span className="sds-switch-field__label">{label}</span> : null}
        <span className="sds-switch-field__control">
          <input
            id={fieldId}
            type="checkbox"
            role="switch"
            className="sds-switch-field__input"
            disabled={disabled}
            checked={resolvedChecked}
            aria-describedby={showDescription ? descriptionId : undefined}
            {...rest}
          />
          <span className="sds-switch-field__track" aria-hidden="true">
            <span className="sds-switch-field__thumb" />
          </span>
        </span>
      </span>
      {showDescription ? (
        <span className="sds-switch-field__description" id={descriptionId}>
          {description}
        </span>
      ) : null}
    </label>
  )
}

export default SwitchField
