import { useId, useState, type ChangeEvent, type InputHTMLAttributes } from 'react'
import '../_field.css'
import './Search.css'

export type SearchProps = {
  /** Figma `valueType` preview axis */
  valueType?: 'placeholder' | 'filled'
  placeholder?: string
  onClear?: () => void
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

function ClearIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 4l8 8M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Search - Figma `2236:14989` (pill field, search / clear icons) */
export function Search({
  placeholder = 'Value',
  disabled = false,
  value,
  defaultValue,
  onChange,
  onClear,
  className,
  id,
  ...rest
}: SearchProps) {
  const uid = useId()
  const inputId = id ?? uid
  const [internalValue, setInternalValue] = useState(
    typeof defaultValue === 'string' ? defaultValue : '',
  )
  const currentValue = value !== undefined ? String(value) : internalValue
  const hasValue = currentValue.length > 0

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (value === undefined) setInternalValue(event.target.value)
    onChange?.(event)
  }

  function handleClear() {
    if (value === undefined) setInternalValue('')
    onClear?.()
  }

  const classes = ['sds-search', disabled && 'sds-search--disabled', className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      <input
        id={inputId}
        type="search"
        className="sds-field__control sds-search__control"
        disabled={disabled}
        placeholder={placeholder}
        value={value !== undefined ? value : internalValue}
        onChange={handleChange}
        aria-disabled={disabled || undefined}
        {...rest}
      />
      {hasValue && !disabled ? (
        <button
          type="button"
          className="sds-search__clear"
          aria-label="Clear search"
          onClick={handleClear}
        >
          <ClearIcon />
        </button>
      ) : (
        <span className="sds-search__icon" aria-hidden="true">
          <SearchIcon />
        </span>
      )}
    </div>
  )
}

export default Search