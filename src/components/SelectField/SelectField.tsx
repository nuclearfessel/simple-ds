import { useId, type SelectHTMLAttributes, type ReactNode } from 'react'
import '../_field.css'
import './SelectField.css'

export type SelectFieldProps = {
  label?: string
  showLabel?: boolean
  description?: string
  showDescription?: boolean
  error?: string
  showError?: boolean
  children?: ReactNode
  /** Figma `valueType` preview axis */
  valueType?: 'placeholder' | 'filled'
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'>

/** Select Field - Figma `2136:2336` */
export function SelectField({
  label = 'Label',
  showLabel = true,
  description = 'Description',
  showDescription = false,
  error = 'Error',
  showError = false,
  disabled = false,
  id,
  className,
  children,
  ...rest
}: SelectFieldProps) {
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
      className={['sds-field', 'sds-select-field', showError && 'sds-field--error', className]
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
      <div className="sds-select-field__control-wrap">
        <select
          id={fieldId}
          className="sds-field__control sds-select-field__control"
          disabled={disabled}
          aria-invalid={showError || undefined}
          aria-describedby={describedBy || undefined}
          {...rest}
        >
          {children}
        </select>
      </div>
      {showError ? (
        <p className="sds-field__error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default SelectField
