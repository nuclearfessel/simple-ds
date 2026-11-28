import { useId, type TextareaHTMLAttributes } from 'react'
import '../_field.css'
import './TextareaField.css'

export type TextareaFieldProps = {
  label?: string
  showLabel?: boolean
  description?: string
  showDescription?: boolean
  error?: string
  showError?: boolean
  placeholder?: string
  /** Figma `valueType` preview axis */
  valueType?: 'placeholder' | 'filled'
} & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'placeholder'>

/** Textarea Field - Figma `9762:3088` */
export function TextareaField({
  label = 'Label',
  showLabel = true,
  description = 'Description',
  showDescription = false,
  error = 'Hint',
  showError = false,
  placeholder,
  disabled = false,
  id,
  className,
  rows = 4,
  ...rest
}: TextareaFieldProps) {
  const uid = useId()
  const fieldId = id ?? uid
  const descriptionId = `${fieldId}-description`
  const errorId = `${fieldId}-error`
  const describedBy = [
    showDescription ? descriptionId : null,
    showError ? errorId : null,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={['sds-field', 'sds-textarea-field', showError && 'sds-field--error', className]
        .filter(Boolean)
        .join(' ')}
    >
      {showLabel ? (
        <label className="sds-field__label" htmlFor={fieldId}>
          {label}
        </label>
      ) : null}
      {showDescription ? (
        <p className="sds-field__description" id={descriptionId}>
          {description}
        </p>
      ) : null}
      <textarea
        id={fieldId}
        className="sds-field__control sds-textarea-field__control"
        disabled={disabled}
        rows={rows}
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

export default TextareaField
