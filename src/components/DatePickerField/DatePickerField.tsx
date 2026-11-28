import { useId, useRef, type ChangeEventHandler, type InputHTMLAttributes } from 'react'
import { IconButton } from '../IconButton'
import '../_field.css'
import './DatePickerField.css'

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="5" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 3v4M16 3v4M4 10h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export type DatePickerFieldProps = {
  label?: string
  showLabel?: boolean
  description?: string
  showDescription?: boolean
  error?: string
  showError?: boolean
  placeholder?: string
  /** Figma `valueType` preview axis */
  valueType?: 'placeholder' | 'filled'
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'>

/** Date Picker Field - Figma `4300:6892` */
export function DatePickerField({
  label = 'Label',
  showLabel = true,
  description = 'Description',
  showDescription = false,
  error = 'Error',
  showError = false,
  placeholder = 'Select a date',
  disabled = false,
  value,
  defaultValue,
  onChange,
  id,
  className,
  name,
  ...rest
}: DatePickerFieldProps) {
  const uid = useId()
  const inputId = id ?? uid
  const descriptionId = `${inputId}-description`
  const errorId = `${inputId}-error`
  const pickerRef = useRef<HTMLInputElement>(null)

  const describedBy = [
    showDescription ? descriptionId : null,
    showError ? errorId : null,
  ]
    .filter(Boolean)
    .join(' ')

  const isControlled = value !== undefined
  const displayValue = isControlled
    ? value
      ? String(value)
      : ''
    : defaultValue
      ? String(defaultValue)
      : ''

  const openPicker = () => {
    if (disabled) return
    const el = pickerRef.current
    if (!el) return
    if (typeof el.showPicker === 'function') {
      el.showPicker()
    } else {
      el.focus()
    }
  }

  const handleHiddenChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    onChange?.(event)
  }

  return (
    <div
      className={[
        'sds-field',
        'sds-date-picker-field',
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
      <div className="sds-date-picker-field__row">
        <button
          type="button"
          id={inputId}
          className="sds-field__control sds-date-picker-field__trigger"
          disabled={disabled}
          aria-invalid={showError || undefined}
          aria-describedby={describedBy || undefined}
          onClick={openPicker}
        >
          <span className={displayValue ? undefined : 'sds-date-picker-field__placeholder'}>
            {displayValue || placeholder}
          </span>
        </button>
        <IconButton
          variant="subtle"
          icon={<CalendarIcon />}
          aria-label={`Choose ${label}`}
          disabled={disabled}
          onClick={openPicker}
        />
        <input
          ref={pickerRef}
          type="date"
          name={name}
          className="sds-date-picker-field__native"
          disabled={disabled}
          {...(isControlled
            ? { value: (value as string) ?? '' }
            : { defaultValue: defaultValue as string | undefined })}
          onChange={handleHiddenChange}
          tabIndex={-1}
          aria-hidden="true"
          {...rest}
        />
      </div>
      {showError ? (
        <p className="sds-field__error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default DatePickerField