import { useId, type InputHTMLAttributes } from 'react'
import '../CheckboxField/CheckboxField.css'
import './RadioField.css'

export type RadioFieldProps = {
  label?: string
  description?: string
  showDescription?: boolean
  /** Figma `valueType` axis */
  valueType?: 'checked' | 'unchecked'
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

/** Radio Field - Figma `9762:1412` */
export function RadioField({
  label = 'Label',
  description = 'Description',
  showDescription = true,
  valueType,
  disabled = false,
  id,
  className,
  checked,
  ...rest
}: RadioFieldProps) {
  const uid = useId()
  const fieldId = id ?? uid
  const descriptionId = `${fieldId}-description`
  const resolvedChecked =
    valueType !== undefined ? valueType === 'checked' : checked

  return (
    <label
      className={['sds-choice', 'sds-radio-field', disabled && 'sds-choice--disabled', className]
        .filter(Boolean)
        .join(' ')}
      htmlFor={fieldId}
    >
      <span className="sds-choice__row">
        <span className="sds-choice__control">
          <input
            id={fieldId}
            type="radio"
            className="sds-choice__input"
            disabled={disabled}
            checked={resolvedChecked}
            aria-describedby={showDescription ? descriptionId : undefined}
            {...rest}
          />
          <span className="sds-radio-field__box" aria-hidden="true">
            <span className="sds-radio-field__dot" />
          </span>
        </span>
        <span className="sds-choice__label">{label}</span>
      </span>
      {showDescription ? (
        <span className="sds-choice__row">
          <span className="sds-choice__spacer" aria-hidden="true" />
          <span className="sds-choice__description" id={descriptionId}>
            {description}
          </span>
        </span>
      ) : null}
    </label>
  )
}

export default RadioField
