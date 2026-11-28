import { useId, type InputHTMLAttributes } from 'react'
import '../_field.css'
import './InputField.css'

export type InputFieldProps = {
  label?: string
  showLabel?: boolean
  description?: string
  showDescription?: boolean
  error?: string
  showError?: boolean
  placeholder?: string
  /** Figma `valueType` preview axis */
  valueType?: 'placeholder' | 'filled'
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>

/** Input Field - Figma `2136:2263` */
export function InputField({
  label = 'Label',
  showLabel = true,
  description = 'Description',
  showDescription = false,
  error = 'Error',
  showError = false,
  placeholder,
  disabled = false,
  id,
  className,
  ...rest
}: InputFieldProps) {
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
      className={['sds-field', 'sds-input-field', showError && 'sds-field--error', className]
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
        className="sds-field__control sds-input-field__control"
        disabled={disabled}
        placeholder={placeholder}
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

export default InputField
