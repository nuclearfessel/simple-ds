import { useId, type InputHTMLAttributes } from 'react'
import '../_field.css'
import './DateInputField.css'

export type DateInputFieldProps = {
  label?: string
  showLabel?: boolean
  description?: string
  showDescription?: boolean
  error?: string
  showError?: boolean
  /** Figma `valueType` preview axis */
  valueType?: 'placeholder' | 'filled'
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'>

/** Date Input Field - Figma `4302:7505` */
export function DateInputField({
  label = 'Label',
  showLabel = true,
  description = 'Description',
  showDescription = false,
  error = 'Error',
  showError = false,
  disabled = false,
  id,
  className,
  ...rest
}: DateInputFieldProps) {
  const uid = useId()
  const inputId = id ?? uid
  const descriptionId = `${inputId}-description`
  const errorId = `${inputId}-error`

  const describedBy = [
    showDescription ? descriptionId : null,
    showError ? errorId : null,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={[
        'sds-field',
        'sds-date-input-field',
        showError && 'sds-field--error',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {showLabel ? (
        <label className="sds-field__label" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      {showDescription ? (
        <p className="sds-field__description" id={descriptionId}>
          {description}
        </p>
      ) : null}
      <input
        id={inputId}
        type="date"
        className="sds-field__control sds-date-input-field__control"
        disabled={disabled}
        aria-invalid={showError || undefined}
        aria-describedby={describedBy || undefined}
        {...rest}
      />
      {showError ? (
        <p className="sds-field__error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default DateInputField